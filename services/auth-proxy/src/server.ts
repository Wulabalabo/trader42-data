import { serve } from '@hono/node-server';
import { createApp } from './app.js';

const apiToken = process.env.API_TOKEN;

if (!apiToken) {
  throw new Error('API_TOKEN is required');
}

const app = createApp({
  apiToken,
  fetchImpl: fetch,
});

const port = Number(process.env.PORT ?? 8088);

serve({
  fetch: app.fetch,
  port,
});
