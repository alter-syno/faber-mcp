<p align="center">
  <img src="./icons/logo.svg" alt="Faber NoSQL logo" width="64" height="64" />
</p>

<h1 align="center">Faber NoSQL</h1>

<p align="center">
  <strong>Open-Source Universal MCP Server for Local NoSQL Databases</strong><br />
  Connect local MongoDB, Redis / Valkey, and document or key-value stores to every MCP-compatible AI coding agent.
</p>

<p align="center">
  <a href="../../README.md">← Back to Faber MCP</a>
</p>

---

## Planned Scope

- **Zero-config local detection** — Auto-detect local MongoDB (`mongod`), Redis/Valkey, and Docker containers.
- **MongoDB** — List databases/collections, infer schemas from sampled docs, safe CRUD, aggregation pipelines, index management, and JSON export/import.
- **Redis / Valkey** — Safe paginated `SCAN` browsing, TTL inspection, get/set/delete keys, prefix flush, queue inspection (BullMQ/Laravel), and slowlog stats.
- **Safety guards** — Optional `FABER_NOSQL_READ_ONLY=true` and safe pagination caps.
