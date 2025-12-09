import { APP_BASE_HREF } from '@angular/common';
import { CommonEngine, isMainModule } from '@angular/ssr/node';
import express from 'express';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import bootstrap from './main.server';

const serverDistFolder = dirname(fileURLToPath(import.meta.url));
const browserDistFolder = resolve(serverDistFolder, '../browser');
const indexHtml = join(serverDistFolder, 'index.server.html');

const app = express();
const commonEngine = new CommonEngine();

// Trust proxy if configured
const trustProxy = (process.env['NG_APP_TRUST_PROXY'] || '').toString().toLowerCase();
if (['1', 'true', 'yes'].includes(trustProxy)) {
  app.set('trust proxy', true);
}

// Minimal logging based on NG_APP_LOG_LEVEL
const logLevel = (process.env['NG_APP_LOG_LEVEL'] || '').toString().toLowerCase();
function log(...args: any[]) {
  if (['debug', 'info'].includes(logLevel)) {
    console.log('[web]', ...args);
  }
}

// Runtime /env.js exposing NG_APP_* vars
app.get('/env.js', (_req, res) => {
  const envVars = Object.keys(process.env)
    .filter(k => k.startsWith('NG_APP_'))
    .reduce((acc: Record<string, string | undefined>, key) => {
      acc[key] = process.env[key];
      return acc;
    }, {});
  const js = `window.__env = Object.assign(window.__env || {}, ${JSON.stringify(envVars)});`;
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  res.send(js);
});

// Healthcheck endpoint
const healthPath = (process.env['NG_APP_HEALTHCHECK_PATH'] || '/healthz').toString();
app.get(healthPath, (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

/**
 * Serve static files from /browser
 */
app.get(
  '**',
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: 'index.html'
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.get('**', (req, res, next) => {
  const { protocol, originalUrl, baseUrl, headers } = req;
  log('SSR render', { url: originalUrl });

  commonEngine
    .render({
      bootstrap,
      documentFilePath: indexHtml,
      url: `${protocol}://${headers.host}${originalUrl}`,
      publicPath: browserDistFolder,
      providers: [{ provide: APP_BASE_HREF, useValue: baseUrl }],
    })
    .then((html) => res.send(html))
    .catch((err) => next(err));
});

/**
 * Start the server if this module is the main entry point.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url)) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

export default app;
