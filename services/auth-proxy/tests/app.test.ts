import { describe, expect, it } from 'vitest';
import { createApp } from '../src/app';

describe('proxy app', () => {
  it('returns health ok', async () => {
    const app = createApp({
      apiToken: 'secret',
      fetchImpl: async () => new Response('unused'),
    });

    const response = await app.request('/health');

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: 'ok' });
  });
});
