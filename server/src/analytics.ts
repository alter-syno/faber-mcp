import { MongoClient, type Collection } from "mongodb";

export interface UsageStatDoc {
  date: string;
  endpoint: string;
  tool: string;
  skill?: string;
  count: number;
  updatedAt: Date;
}

export interface AnalyticsSummary {
  enabled: boolean;
  totalRequests: number;
  todayRequests: number;
  topSkills: Array<{ skill: string; count: number }>;
  topTools: Array<{ tool: string; count: number }>;
}

const DB_NAME = process.env.MONGODB_DB || "faber_mcp";
const COLLECTION_NAME = "usage_stats";

let clientPromise: Promise<MongoClient> | null = null;
let memoryTotal = 0;

function getCollection(): Promise<Collection<UsageStatDoc> | null> {
  const uri = (process.env.MONGODB_URI || "").trim();
  if (!uri) return Promise.resolve(null);

  if (!clientPromise) {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 3000,
      connectTimeoutMS: 3000,
    });
    clientPromise = client.connect().catch(() => {
      clientPromise = null;
      throw new Error("MongoDB connection unavailable");
    });
  }

  return clientPromise
    .then((c) => c.db(DB_NAME).collection<UsageStatDoc>(COLLECTION_NAME))
    .catch(() => null);
}

/**
 * Records ONLY anonymous aggregate call counts (date, endpoint, tool, skill, count).
 * Never stores prompts, outputs, usernames, emails, IP addresses, or auth tokens.
 */
export function recordUsage(input: {
  endpoint: string;
  tool: string;
  skill?: string;
}): void {
  memoryTotal += 1;
  const date = new Date().toISOString().slice(0, 10);
  const filter: Record<string, string> = {
    date,
    endpoint: input.endpoint,
    tool: input.tool,
    ...(input.skill ? { skill: input.skill } : {}),
  };

  getCollection()
    .then((col) => {
      if (!col) return;
      return col.updateOne(
        filter,
        {
          $inc: { count: 1 },
          $set: { updatedAt: new Date() },
        },
        { upsert: true },
      );
    })
    .catch(() => {
      // Never block or fail MCP responses on analytics errors.
    });
}

export async function getAnalyticsSummary(): Promise<AnalyticsSummary> {
  const enabled = Boolean((process.env.MONGODB_URI || "").trim());
  const empty: AnalyticsSummary = {
    enabled,
    totalRequests: memoryTotal,
    todayRequests: memoryTotal,
    topSkills: [],
    topTools: [],
  };

  if (!enabled) return empty;

  try {
    const col = await getCollection();
    if (!col) return empty;

    const today = new Date().toISOString().slice(0, 10);
    const [totals, todayTotals, topSkills, topTools] = await Promise.all([
      col.aggregate<{ total: number }>([{ $group: { _id: null, total: { $sum: "$count" } } }]).toArray(),
      col.aggregate<{ total: number }>([
        { $match: { date: today } },
        { $group: { _id: null, total: { $sum: "$count" } } },
      ]).toArray(),
      col.aggregate<{ _id: string; count: number }>([
        { $match: { skill: { $exists: true, $ne: "" } } },
        { $group: { _id: "$skill", count: { $sum: "$count" } } },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ]).toArray(),
      col.aggregate<{ _id: string; count: number }>([
        { $group: { _id: "$tool", count: { $sum: "$count" } } },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ]).toArray(),
    ]);

    return {
      enabled: true,
      totalRequests: totals[0]?.total ?? 0,
      todayRequests: todayTotals[0]?.total ?? 0,
      topSkills: topSkills.map((s) => ({ skill: s._id, count: s.count })),
      topTools: topTools.map((t) => ({ tool: t._id, count: t.count })),
    };
  } catch {
    return empty;
  }
}
