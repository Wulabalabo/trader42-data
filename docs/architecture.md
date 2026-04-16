# Architecture

## Goal

Provide a simple Docker-based stack that exposes multiple data-source services for downstream projects.

## Initial shape

- `aktools` is built from a local Dockerfile
- `openbb` is built from a local Dockerfile
- `auth-proxy` is the only public entrypoint
- `aktools` and `openbb` stay on the same Docker network but are not published to the host
- downstream apps talk to the proxy with a shared bearer token

## Why this first 

- keeps startup simple
- avoids a full gateway while still adding access control
- keeps the external contract stable for the main project

## Next milestones

- add health checks and basic observability
- add token rotation or IP allowlisting if needed
