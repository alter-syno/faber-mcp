import mysql, { type Pool, type PoolOptions, type RowDataPacket, type ResultSetHeader } from "mysql2/promise";
import { type FaberConfig } from "./config.js";

export interface ConnectionProfile {
  name: string;
  host: string;
  port: number;
  user: string;
  password: string;
  database?: string;
  socketPath?: string;
}

export class DatabaseManager {
  private pool: Pool | null = null;
  private activeProfile: ConnectionProfile;
  private profiles = new Map<string, ConnectionProfile>();
  public readonly config: FaberConfig;

  constructor(config: FaberConfig) {
    this.config = config;
    this.activeProfile = {
      name: "default",
      host: config.host,
      port: config.port,
      user: config.user,
      password: config.password,
      database: config.database,
      socketPath: config.socketPath,
    };
    this.profiles.set("default", this.activeProfile);
  }

  getActiveProfile(): Omit<ConnectionProfile, "password"> & { hasPassword: boolean } {
    const { password, ...rest } = this.activeProfile;
    return { ...rest, hasPassword: password.length > 0 };
  }

  listProfiles(): Array<Omit<ConnectionProfile, "password"> & { hasPassword: boolean; active: boolean }> {
    return [...this.profiles.values()].map(({ password, ...rest }) => ({
      ...rest,
      hasPassword: password.length > 0,
      active: rest.name === this.activeProfile.name,
    }));
  }

  saveProfile(profile: ConnectionProfile): void {
    this.profiles.set(profile.name, profile);
  }

  async switchConnection(profile: Partial<ConnectionProfile> & { name?: string }): Promise<void> {
    const base =
      profile.name && this.profiles.has(profile.name)
        ? this.profiles.get(profile.name)!
        : this.activeProfile;

    const next: ConnectionProfile = {
      name: profile.name || base.name,
      host: profile.host ?? base.host,
      port: profile.port ?? base.port,
      user: profile.user ?? base.user,
      password: profile.password ?? base.password,
      database: profile.database !== undefined ? profile.database : base.database,
      socketPath: profile.socketPath !== undefined ? profile.socketPath : base.socketPath,
    };

    const testPool = this.buildPool(next);
    try {
      const conn = await testPool.getConnection();
      await conn.ping();
      conn.release();
    } catch (err) {
      await testPool.end().catch(() => {});
      throw err;
    }

    const oldPool = this.pool;
    this.pool = testPool;
    this.activeProfile = next;
    this.profiles.set(next.name, next);
    if (oldPool) {
      await oldPool.end().catch(() => {});
    }
  }

  async setActiveDatabase(database: string | undefined): Promise<void> {
    await this.switchConnection({ database });
  }

  private buildPool(profile: ConnectionProfile): Pool {
    const opts: PoolOptions = {
      user: profile.user,
      password: profile.password,
      database: profile.database || undefined,
      waitForConnections: true,
      connectionLimit: 5,
      queueLimit: 0,
      multipleStatements: this.config.allowMultiStatements,
      dateStrings: false,
      supportBigNumbers: true,
      bigNumberStrings: true,
      charset: "utf8mb4",
    };

    if (profile.socketPath) {
      opts.socketPath = profile.socketPath;
    } else {
      opts.host = profile.host;
      opts.port = profile.port;
    }

    return mysql.createPool(opts);
  }

  getPool(): Pool {
    if (!this.pool) {
      this.pool = this.buildPool(this.activeProfile);
    }
    return this.pool;
  }

  async query<T extends RowDataPacket[] = RowDataPacket[]>(
    sql: string,
    params?: unknown[]
  ): Promise<T> {
    const [rows] = await this.getPool().query<T>(sql, params);
    return rows;
  }

  async execute(sql: string, params?: unknown[]): Promise<ResultSetHeader> {
    const [result] = await this.getPool().execute<ResultSetHeader>(
      sql,
      params as Parameters<Pool["execute"]>[1]
    );
    return result;
  }

  async rawQuery(sql: string, params?: unknown[]): Promise<unknown> {
    const [result] = await this.getPool().query(sql, params);
    return result;
  }

  async close(): Promise<void> {
    if (this.pool) {
      await this.pool.end();
      this.pool = null;
    }
  }
}
