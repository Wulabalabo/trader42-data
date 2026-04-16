# OpenBB MCP Sandbox

This folder is an isolated, Docker-first sandbox for `openbb-mcp-server`.

## What it does

- Runs OpenBB MCP on its own port: `http://localhost:8001/mcp/`
- Keeps the setup separate from the main `trader42-data` stack
- Uses a dedicated `.env` file in this folder only

## Quick start

1. Copy `.env.example` to `.env`.
2. Run `docker compose up --build -d`.
3. Connect your MCP client to `http://localhost:8001/mcp/`.

## Environment variables

### Required

- None, if you only want to start the server locally.

### Optional

- `OPENBB_MCP_PORT`: host port, default `8001`.
- `OPENBB_MCP_HOST`: bind address inside the container, default `0.0.0.0`.
- `OPENBB_MCP_TRANSPORT`: MCP transport, default `streamable-http`.
- `OPENBB_MCP_DEFAULT_TOOL_CATEGORIES`: default tool categories, default `admin`.
- `OPENBB_MCP_ALLOWED_CATEGORIES`: restrict exposed categories.
- `OPENBB_MCP_NO_TOOL_DISCOVERY`: set to `true` to disable discovery tools.
- `OPENBB_MCP_SERVER_AUTH`: JSON array like `["user","pass"]` for server-side auth.
- `OPENBB_MCP_CLIENT_AUTH`: JSON array like `["user","pass"]` for client-side auth.
- `OPENBB_MCP_APP`: custom FastAPI app path, like `module.path:app`.
- `OPENBB_MCP_NAME`: app instance or factory name, default `app`.
- `OPENBB_MCP_FACTORY`: set to `true` when the app is a factory function.
- `OPENBB_MCP_SYSTEM_PROMPT`: path to a prompt text file.
- `OPENBB_MCP_SERVER_PROMPTS`: path to a server prompts JSON file.

## Notes

- Some OpenBB providers still require provider-specific credentials in OpenBB settings.
- This sandbox does not touch your global Python environment.
- If you want persistent OpenBB settings inside this sandbox only, mount a local volume to `/root/.openbb_platform`.

## Useful commands

```bash
docker compose up --build -d
docker compose logs -f
docker compose down
```

## Client config

For Cursor or other MCP clients, use:

```json
{
  "mcpServers": {
    "openbb-mcp-sandbox": {
      "url": "http://localhost:8001/mcp/"
    }
  }
}
```
