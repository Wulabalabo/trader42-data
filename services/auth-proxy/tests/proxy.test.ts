import { describe, expect, it, vi } from 'vitest';
import { createApp } from '../src/app';

describe('proxy forwarding', () => {
  it('forwards authenticated aktools requests', async () => {
    const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
      expect(String(input)).toBe('http://aktools:8080/api/public/stock_zh_a_hist?symbol=000001');
      return new Response(JSON.stringify({ data: [{ symbol: '000001' }] }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    });

    const app = createApp({
      apiToken: 'secret',
      fetchImpl,
    });

    const response = await app.request('/aktools/api/public/stock_zh_a_hist?symbol=000001', {
      headers: {
        authorization: 'Bearer secret',
      },
    });

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ data: [{ symbol: '000001' }] });
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });
});
