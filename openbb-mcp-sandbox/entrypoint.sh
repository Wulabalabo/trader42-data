#!/bin/sh
set -eu

HOST="${OPENBB_MCP_HOST:-0.0.0.0}"
PORT="${OPENBB_MCP_PORT:-8001}"
TRANSPORT="${OPENBB_MCP_TRANSPORT:-streamable-http}"
DEFAULT_CATEGORIES="${OPENBB_MCP_DEFAULT_TOOL_CATEGORIES:-admin}"

set --
set -- "$@" --host "$HOST"
set -- "$@" --port "$PORT"
set -- "$@" --transport "$TRANSPORT"
set -- "$@" --default-categories "$DEFAULT_CATEGORIES"

if [ -n "${OPENBB_MCP_ALLOWED_CATEGORIES:-}" ]; then
  set -- "$@" --allowed-categories "$OPENBB_MCP_ALLOWED_CATEGORIES"
fi

case "${OPENBB_MCP_NO_TOOL_DISCOVERY:-false}" in
  true|1|yes)
    set -- "$@" --no-tool-discovery
    ;;
esac

if [ -n "${OPENBB_MCP_SYSTEM_PROMPT:-}" ]; then
  set -- "$@" --system-prompt "$OPENBB_MCP_SYSTEM_PROMPT"
fi

if [ -n "${OPENBB_MCP_SERVER_PROMPTS:-}" ]; then
  set -- "$@" --server-prompts "$OPENBB_MCP_SERVER_PROMPTS"
fi

if [ -n "${OPENBB_MCP_APP:-}" ]; then
  set -- "$@" --app "$OPENBB_MCP_APP"
fi

if [ -n "${OPENBB_MCP_NAME:-}" ]; then
  set -- "$@" --name "$OPENBB_MCP_NAME"
fi

case "${OPENBB_MCP_FACTORY:-false}" in
  true|1|yes)
    set -- "$@" --factory
    ;;
esac

exec openbb-mcp "$@"
