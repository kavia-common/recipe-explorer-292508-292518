# Angular

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.1.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:3000/`. The application will automatically reload whenever you modify any of the source files.

## Runtime configuration

At runtime, the server exposes `/env.js` which injects environment variables under `window.__env`. A fallback `public/env.js` is included for static hosting or local use.

Recognized variables (all optional):
- NG_APP_API_BASE: Base URL for the backend API (e.g. https://api.example.com)
- NG_APP_BACKEND_URL: Alternative name for API base; used if NG_APP_API_BASE not set
- NG_APP_FRONTEND_URL: Public URL for the frontend (for metadata or redirects)
- NG_APP_WS_URL: WebSocket base (reserved)
- NG_APP_NODE_ENV: Node environment override
- NG_APP_ENABLE_SOURCE_MAPS: Enable source maps
- NG_APP_PORT: Port for server.js (fallback uses PORT)
- NG_APP_TRUST_PROXY: "true" to enable `app.set('trust proxy', true)`
- NG_APP_LOG_LEVEL: "debug" or "info" enables minimal request logging in server
- NG_APP_HEALTHCHECK_PATH: Custom path for healthcheck (default /healthz)
- NG_APP_FEATURE_FLAGS: Comma-separated flags. Currently supported:
  - useApi: when present, app fetches recipes from API instead of mock data.
- NG_APP_EXPERIMENTS_ENABLED: Future experiments toggle

## Enabling API mode

1. Ensure your backend exposes:
   - GET {API_BASE}/recipes?search&cuisine&type -> Recipe[]
   - GET {API_BASE}/recipes/:id -> Recipe

2. Set environment variables before starting the server:
   ```bash
   export NG_APP_API_BASE="https://api.example.com"
   export NG_APP_FEATURE_FLAGS="useApi"
   ```

3. Start the app (dev):
   ```bash
   ng serve
   ```
   or run the built SSR server:
   ```bash
   npm run build
   npm run serve:ssr:angular
   ```

The app reads flags from `/env.js` at runtime. For static hosting, you can provide your own `/env.js`.

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Healthcheck

A simple healthcheck is available at:
- `${NG_APP_HEALTHCHECK_PATH}` or `/healthz` by default.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
