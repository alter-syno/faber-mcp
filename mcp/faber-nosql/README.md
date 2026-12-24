<p align="center">
  <img src="./icons/logo.svg" alt="Faber NoSQL logo" width="64" height="64" />
</p>

<h1 align="center">Faber NoSQL</h1>

<p align="center">
  <strong>Open-Source Universal MCP Server for Local NoSQL Databases (45 Tools)</strong><br />
  Full <strong>MongoDB Compass &amp; <code>mongosh</code></strong> tools (via the official <code>mongodb</code> Node driver), pure-JS <strong>Redis / Valkey</strong> RESP client, TCP auto-detection (MongoDB, Redis, CouchDB, Meilisearch), and local JSON document/KV store.
</p>

<p align="center">
  <a href="../../README.md">← Back to Faber MCP</a>
</p>

---

## Tools (45)

### MongoDB Compass & `mongosh` (29 tools)
- **Discovery & Connection**: `mongo_detect_tools` (detects MongoDB Compass, `mongosh`, `mongod`), `mongo_connect`, `mongo_server_status`
- **Databases**: `mongo_list_databases`, `mongo_db_stats`, `mongo_drop_database` (`confirm: true`)
- **Collections**: `mongo_list_collections`, `mongo_create_collection`, `mongo_collection_stats`, `mongo_rename_collection`, `mongo_drop_collection` (`confirm: true`)
- **Documents (CRUD)**: `mongo_find`, `mongo_find_one`, `mongo_count`, `mongo_distinct`, `mongo_insert_one`, `mongo_insert_many`, `mongo_update_one`, `mongo_update_many`, `mongo_delete_one` (`confirm: true`), `mongo_delete_many` (`confirm: true`)
- **Aggregation & Schema**: `mongo_aggregate` (with `explain`), `mongo_infer_schema`
- **Indexes**: `mongo_list_indexes`, `mongo_create_index`, `mongo_drop_index` (`confirm: true`)
- **Import / Export**: `mongo_export_json`, `mongo_import_json`
- **Shell / Raw Command**: `mongo_run_command` (risky commands require `confirm: true`)

### Redis / Valkey (4 tools)
- `redis_command` (pure-JS RESP; `KEYS`/`FLUSHDB`/`FLUSHALL`/`CONFIG`/`SHUTDOWN` require `confirm: true`)
- `redis_scan`, `redis_info`, `redis_ttl`

### Discovery & Local JSON KV / Document Store (12 tools)
- `detect_nosql_servers` (probes MongoDB `27017`, Redis/Valkey `6379`, CouchDB `5984`, Meilisearch `7700`)
- `kv_store_set`, `kv_store_get`, `kv_store_list`, `kv_store_delete` (`confirm: true`), `kv_store_clear` (`confirm: true`)
- `doc_insert`, `doc_find`, `doc_update`, `doc_delete` (`confirm: true`), `doc_drop_collection` (`confirm: true`), `doc_infer_schema`

---

## Environment Variables

| Variable | Default | Description |
| :--- | :--- | :--- |
| `FABER_MONGO_URI` / `MONGODB_URI` | `mongodb://127.0.0.1:27017` | MongoDB connection URI |
| `FABER_MONGO_DB` | `test` | Default MongoDB database |
| `FABER_REDIS_HOST` | `127.0.0.1` | Redis / Valkey host |
| `FABER_REDIS_PORT` | `6379` | Redis / Valkey port |
| `FABER_NOSQL_DATA_DIR` | `./nosql-data` | Local JSON KV & document store directory |
| `FABER_NOSQL_READ_ONLY` | `false` | Block write/destructive operations when `true` |
