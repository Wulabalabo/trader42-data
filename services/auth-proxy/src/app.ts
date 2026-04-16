import { Hono } from 'hono';

export type AppOptions = {
  apiToken: string;
  fetchImpl: typeof fetch;
};

const BACKENDS = {
  aktools: 'http://aktools:8080',
  openbb: 'http://openbb:8000',
} as const;

function isAuthorized(authHeader: string | undefined, apiToken: string) {
  return authHeader === `Bearer ${apiToken}`;
}

function resolveBackend(pathname: string) {
  if (pathname === '/aktools' || pathname.startsWith('/aktools/')) {
    return { baseUrl: BACKENDS.aktools, prefix: '/aktools' };
  }

  if (pathname === '/openbb' || pathname.startsWith('/openbb/')) {
    return { baseUrl: BACKENDS.openbb, prefix: '/openbb' };
  }

  return null;
}

async function proxyRequest(appOptions: AppOptions, request: Request, baseUrl: string, prefix: string) {
  const incomingUrl = new URL(request.url);
  const pathSuffix = request.url.endsWith(prefix) ? '/' : incomingUrl.pathname.slice(prefix.length) || '/';
  const targetUrl = new URL(pathSuffix, baseUrl);
  targetUrl.search = incomingUrl.search;

  const headers = new Headers();
  request.headers.forEach((value, key) => {
    if (['authorization', 'connection', 'content-length', 'host'].includes(key.toLowerCase())) {
      return;
    }
    headers.set(key, value);
  });

  const init: RequestInit = {
    method: request.method,
    headers,
  };

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    init.body = await request.arrayBuffer();
  }

  return appOptions.fetchImpl(targetUrl.toString(), init);
}

export function createApp(options: AppOptions) {
  const app = new Hono();

  app.get('/health', (c) => c.json({ status: 'ok' }));

  app.use('/aktools', async (c, next) => {
    if (!isAuthorized(c.req.header('authorization'), options.apiToken)) {
      return c.json({ error: 'unauthorized' }, 401);
    }

    return next();
  });

  app.use('/aktools/*', async (c, next) => {
    if (!isAuthorized(c.req.header('authorization'), options.apiToken)) {
      return c.json({ error: 'unauthorized' }, 401);
    }

    return next();
  });

  app.use('/openbb', async (c, next) => {
    if (!isAuthorized(c.req.header('authorization'), options.apiToken)) {
      return c.json({ error: 'unauthorized' }, 401);
    }

    return next();
  });

  app.use('/openbb/*', async (c, next) => {
    if (!isAuthorized(c.req.header('authorization'), options.apiToken)) {
      return c.json({ error: 'unauthorized' }, 401);
    }

    return next();
  });

  app.all('/aktools', async (c) => {
    const backend = resolveBackend(c.req.path);
    if (!backend) return c.json({ error: 'not found' }, 404);
    return proxyRequest(options, c.req.raw, backend.baseUrl, backend.prefix);
  });

  app.all('/aktools/*', async (c) => {
    const backend = resolveBackend(c.req.path);
    if (!backend) return c.json({ error: 'not found' }, 404);
    return proxyRequest(options, c.req.raw, backend.baseUrl, backend.prefix);
  });

  app.all('/openbb', async (c) => {
    const backend = resolveBackend(c.req.path);
    if (!backend) return c.json({ error: 'not found' }, 404);
    return proxyRequest(options, c.req.raw, backend.baseUrl, backend.prefix);
  });

  app.all('/openbb/*', async (c) => {
    const backend = resolveBackend(c.req.path);
    if (!backend) return c.json({ error: 'not found' }, 404);
    return proxyRequest(options, c.req.raw, backend.baseUrl, backend.prefix);
  });

  return app;
}
