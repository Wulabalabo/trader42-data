# 环境变量与数据源配置

## 这份清单适合什么场景

如果你只是想把这个仓库跑起来，并通过代理访问数据源，这份清单就够了。

## 仓库级环境变量

### 必填

- `API_TOKEN`：`auth-proxy` 的共享 Bearer token。所有非健康检查请求都要带它。

### 可选

- `PROXY_PORT`：宿主机暴露端口，默认 `8088`。

## 数据源级配置

### `aktools`

- 这个仓库里不需要额外配置 AKTools 的环境变量。
- 直接通过 `/aktools/api/public/...` 访问公开接口即可。

### `openbb`

- 这个仓库里不需要额外配置 OpenBB 的仓库级环境变量。
- 但某些 OpenBB provider 需要单独的 provider 证书/密钥。
- 这些不是 `API_TOKEN`，也不是 `PROXY_PORT`。

## 已验证的可直接用接口

### AKTools

- `GET /aktools/api/public/stock_info_a_code_name`
- `GET /aktools/api/public/tool_trade_date_hist_sina`

### OpenBB

- `GET /openbb/api/v1/index/available?provider=yfinance`
- `GET /openbb/api/v1/index/price/historical?provider=yfinance&symbol=^GSPC`

## 需要额外 provider 凭证的例子

- `GET /openbb/api/v1/news/world?provider=biztoc` -> 需要 `biztoc_api_key`
- `GET /openbb/api/v1/economy/fred_search?query=inflation` -> 需要 `fred_api_key`

## 配置方法

1. 先按 `.env.example` 创建 `.env`，至少填 `API_TOKEN`。
2. 如果你只用上面验证过的接口，不需要再加别的环境变量。
3. 如果你要用 OpenBB 的 provider 数据源，再按 OpenBB 官方的 provider credentials 文档补对应 key。
4. 配好后重新启动：`docker compose up --build -d`

## 快速检查

```bash
curl -H "Authorization: Bearer <API_TOKEN>" http://localhost:8088/health
curl -H "Authorization: Bearer <API_TOKEN>" http://localhost:8088/aktools/api/public/stock_info_a_code_name
curl -H "Authorization: Bearer <API_TOKEN>" "http://localhost:8088/openbb/api/v1/index/available?provider=yfinance"
```
