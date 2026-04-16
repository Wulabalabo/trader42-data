# trader42-data

This repository is the local control plane for multiple data-source services.

## Current scope

- akshare `aktools` self-hosted service
- openbb self-hosted service

## Start here

1. Copy `.env.example` to `.env`.
2. Run `docker compose up --build -d`.

The stack exposes only the auth proxy. `aktools` and `openbb` stay on the internal Docker network.

## Service URLs

- proxy health: `http://localhost:8088/health`
- aktools via proxy: `http://localhost:8088/aktools/...`
- openbb via proxy: `http://localhost:8088/openbb/...`

## Auth

Send `Authorization: Bearer <API_TOKEN>` with every request.

## Docs

- `docs/README.md`
- `docs/architecture.md`
- `docs/api-contract.md`
- `docs/usage.zh-CN.md`
- `docs/env-setup.zh-CN.md`
