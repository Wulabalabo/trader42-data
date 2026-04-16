# Token Auth Proxy Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add a small token-protected proxy in front of `aktools` and `openbb` so only authenticated clients can reach the data sources.

**Note:** The implementation in this repository uses TypeScript under `services/auth-proxy`.

**Architecture:** Keep `aktools` and `openbb` on the internal Docker network only. Expose one thin proxy service to the host and have it validate a shared bearer token before forwarding requests to the target backend. The proxy should preserve method, path, query string, headers, and body so downstream clients can use the backend APIs without learning a new contract.

**Tech Stack:** Docker Compose, TypeScript, Node.js 22, Hono, Vitest.

---

### Task 1: Add the auth-proxy service skeleton

**Files:**
- Create: `services/auth-proxy/Dockerfile`
- Create: `services/auth-proxy/app/main.py`
- Create: `services/auth-proxy/requirements.txt`
- Create: `services/auth-proxy/tests/test_health.py`

**Step 1: Write the failing test**

```python
from fastapi.testclient import TestClient
from app.main import app

def test_health_returns_ok():
    client = TestClient(app)
    resp = client.get("/health")
    assert resp.status_code == 200
    assert resp.json() == {"status": "ok"}
```

**Step 2: Run test to verify it fails**

Run: `pytest services/auth-proxy/tests/test_health.py -v`
Expected: fail because the app does not exist yet.

**Step 3: Write minimal implementation**

Create a FastAPI app with a `/health` route and a Dockerfile that installs runtime dependencies and starts Uvicorn.

**Step 4: Run test to verify it passes**

Run: `pytest services/auth-proxy/tests/test_health.py -v`
Expected: pass.

**Step 5: Commit**

```bash
git add services/auth-proxy
git commit -m "feat: add auth proxy skeleton"
```

### Task 2: Enforce bearer-token authentication

**Files:**
- Modify: `services/auth-proxy/app/main.py`
- Create: `services/auth-proxy/tests/test_auth.py`

**Step 1: Write the failing test**

```python
from fastapi.testclient import TestClient
from app.main import app

def test_proxy_rejects_missing_token():
    client = TestClient(app)
    resp = client.get("/aktools/health")
    assert resp.status_code == 401
```

**Step 2: Run test to verify it fails**

Run: `pytest services/auth-proxy/tests/test_auth.py -v`
Expected: fail until auth logic exists.

**Step 3: Write minimal implementation**

Read `API_TOKEN` from environment and reject requests without `Authorization: Bearer <token>`.

**Step 4: Run test to verify it passes**

Run: `pytest services/auth-proxy/tests/test_auth.py -v`
Expected: pass.

**Step 5: Commit**

```bash
git add services/auth-proxy/app/main.py services/auth-proxy/tests/test_auth.py
git commit -m "feat: require bearer token on proxy"
```

### Task 3: Proxy requests to `aktools` and `openbb`

**Files:**
- Modify: `services/auth-proxy/app/main.py`
- Create: `services/auth-proxy/app/proxy.py`
- Create: `services/auth-proxy/tests/test_proxy.py`

**Step 1: Write the failing test**

```python
def test_proxy_forwards_path_and_query():
    # mock upstream and assert the proxy preserves method/path/query
    ...
```

**Step 2: Run test to verify it fails**

Run: `pytest services/auth-proxy/tests/test_proxy.py -v`
Expected: fail because forwarding is not implemented yet.

**Step 3: Write minimal implementation**

Use HTTPX to forward requests to `http://aktools:8080` and `http://openbb:8000` behind the Docker network. Preserve request method, query string, body, and a safe header subset.

**Step 4: Run test to verify it passes**

Run: `pytest services/auth-proxy/tests/test_proxy.py -v`
Expected: pass.

**Step 5: Commit**

```bash
git add services/auth-proxy/app/proxy.py services/auth-proxy/app/main.py services/auth-proxy/tests/test_proxy.py
git commit -m "feat: forward authenticated proxy requests"
```

### Task 4: Rewire Docker Compose to expose only the proxy

**Files:**
- Modify: `docker-compose.yml`
- Modify: `.env.example`
- Modify: `README.md`
- Modify: `docs/architecture.md`

**Step 1: Write the failing check**

```bash
docker compose config
```

Expected: after the edit, only the proxy should publish a host port; `aktools` and `openbb` should remain internal.

**Step 2: Run check to verify it fails before the change**

Run: `docker compose config`
Expected: shows direct host exposure for the backend services.

**Step 3: Write minimal implementation**

Add the proxy service, move backend services onto the shared network only, and keep the shared token in `.env`.

**Step 4: Run check to verify it passes**

Run: `docker compose config`
Expected: one public proxy port, two internal services.

**Step 5: Commit**

```bash
git add docker-compose.yml .env.example README.md docs/architecture.md
git commit -m "docs: describe token-protected proxy deployment"
```

### Task 5: Verify end-to-end access control

**Files:**
- Modify: `services/auth-proxy/tests/test_e2e.py`

**Step 1: Write the failing test**

Test that missing token returns `401`, valid token reaches the backend, and invalid token is rejected.

**Step 2: Run test to verify it fails**

Run: `pytest services/auth-proxy/tests/test_e2e.py -v`
Expected: fail until all pieces are wired together.

**Step 3: Write minimal implementation**

Run the compose stack, send requests with `curl`, and confirm only the proxy port is reachable from the host.

**Step 4: Run test to verify it passes**

Run: `docker compose up --build -d` then `curl` requests with and without the bearer token.

**Step 5: Commit**

```bash
git add services/auth-proxy/tests/test_e2e.py
git commit -m "test: verify proxy token enforcement end to end"
```
