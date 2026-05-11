# SSE Real-Time Product Feed

A real-time product feed application demonstrating **Server-Sent Events (SSE)** using a NestJS backend and a React frontend. Products created via the UI or API are instantly pushed to all connected clients over SSE.

## Architecture

```
┌──────────────┐      POST /products      ┌──────────────┐
│   React App  │ ────────────────────────> │  NestJS API  │
│   (Vite)     │                           │  (SSE Hub)   │
│              │ <──────────────────────── │              │
│   EventSource│      GET /sse (SSE)       │  In-Memory   │
│   Listener   │        stream of          │  Product     │
│              │     new_product events    │  Store       │
└──────────────┘                           └──────────────┘
```

## Tech Stack

| Layer    | Technology                                        |
| -------- | ------------------------------------------------- |
| Frontend | React 19, Vite 8                                  |
| Backend  | NestJS 11 (Node.js 22)                            |
| Runtime  | Docker Compose (Nginx for static serving)         |
| Protocol | Server-Sent Events (EventSource API)              |

## Features

- **Real-time streaming** — Products are pushed instantly via SSE to all connected clients
- **Product feed** — Browse all created products in reverse chronological order
- **Connection status** — Visual indicator for SSE connection state
- **REST API** — Create and list products via `POST/GET /products`
- **Dockerized** — One-command startup with Docker Compose
- **Smooth animations** — New products slide into the feed

## Quick Start

### Using Docker (recommended)

```bash
docker compose up --build
```

The frontend will be available at `http://localhost` and the API at `http://localhost:3000`.

### Manual Development

**Backend:**

```bash
cd backend
npm install
npm run start:dev
```

**Frontend:**

```bash
cd frontend
npm install
npm run dev
```

The frontend dev server runs at `http://localhost:5173` and proxies API calls to the backend.

## API Reference

### `GET /` — Health check

```bash
curl http://localhost:3000/
```

### `GET /products` — List all products

```bash
curl http://localhost:3000/products
```

### `POST /products` — Create a product

```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"name": "My Product"}'
```

### `GET /sse` — SSE event stream

```bash
curl -N http://localhost:3000/sse
```

## Project Structure

```
.
├── backend/               # NestJS API server
│   ├── src/
│   │   ├── main.ts        # Entry point with CORS setup
│   │   ├── app.module.ts  # Root module
│   │   ├── app.controller.ts  # REST + SSE endpoints
│   │   └── app.service.ts     # In-memory product store
│   ├── test/              # E2E tests
│   └── Dockerfile
├── frontend/              # React + Vite client
│   ├── src/
│   │   ├── main.jsx       # Entry point
│   │   ├── App.jsx        # Main component (SSE + product feed)
│   │   └── App.css        # Dark theme styles
│   ├── Dockerfile
│   └── nginx.conf         # Nginx config with API proxy
└── docker-compose.yml     # Orchestrates both services
```
