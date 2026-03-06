# Nomad API

Node.js Express API for the Nomad agentic framework.

## Local Setup

```bash
npm install
npm start
```

## Routes

```
GET /health     → { status, timestamp }
GET /status     → { framework, version, agents, uptime }
GET /api-docs   → Swagger UI
```

## Swagger URL (local)

http://localhost:3000/api-docs
