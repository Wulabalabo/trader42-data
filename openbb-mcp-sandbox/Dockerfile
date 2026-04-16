FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1

RUN pip install --upgrade pip \
    && pip install openbb-mcp-server openbb

COPY entrypoint.sh /usr/local/bin/openbb-mcp-entrypoint
RUN chmod +x /usr/local/bin/openbb-mcp-entrypoint

EXPOSE 8001

ENTRYPOINT ["/usr/local/bin/openbb-mcp-entrypoint"]
