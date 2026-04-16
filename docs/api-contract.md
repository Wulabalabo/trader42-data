# Access Contract

## Public Surface

- `GET /health`
- `/aktools/*`
- `/openbb/*`

## Authentication

- Send `Authorization: Bearer <API_TOKEN>` on every non-health request.

## Routing

- `aktools` routes forward to the internal `aktools` container.
- `openbb` routes forward to the internal `openbb` container.
- upstream paths and query strings are preserved.

## Notes

This proxy is intentionally thin. It does not define a new business API yet.
