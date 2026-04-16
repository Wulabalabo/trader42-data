import { describe, expect, it } from 'vitest';
import { createApp } from '../src/app';

describe('proxy auth', () => {
  it('rejects requests without bearer token', async () => {
    const app = createApp({
      apiToken: 'secret',
      fetchImpl: async () => new Response('unused'),
    });

    const response = await app.request('/aktools/health');

    expect(response.status).toBe(401);
  });
});
