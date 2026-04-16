# 使用说明

## 项目用途

这个项目用于通过 Docker 提供多个数据源服务，并通过一个带 token 的代理统一对外访问。

## 启动前准备

1. 安装 Docker 和 Docker Compose。
2. 复制 `.env.example` 为 `.env`。
3. 修改 `.env` 里的 token。

## 环境变量

### 必填

- `API_TOKEN`：访问代理时使用的共享 token。

### 可选

- `PROXY_PORT`：对外暴露的代理端口，默认 `8088`。

更多配置细节见 `docs/env-setup.zh-CN.md`。

## 启动步骤

```bash
docker compose up --build -d
```

查看状态：

```bash
docker compose ps
```

## 访问方式

### 健康检查

```text
http://<服务器地址>:8088/health
```

### 访问 aktools

```text
http://<服务器地址>:8088/aktools/...
```

### 访问 openbb

```text
http://<服务器地址>:8088/openbb/...
```

## 请求示例

```bash
curl -H "Authorization: Bearer <API_TOKEN>" \
  "http://127.0.0.1:8088/aktools/api/public/stock_zh_a_hist?symbol=000001"
```

## 说明

- `aktools` 和 `openbb` 不直接对外暴露端口。
- 外部项目只需要访问 `auth-proxy`。
- 如果你的主项目部署在别的机器上，只要那台机器能访问这个代理地址就可以。

## 常见问题

- `401`：token 不对，或者请求里没有带 `Authorization`。
- `502/503`：后端服务还没起来，或者后端本身报错。
