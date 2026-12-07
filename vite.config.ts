import fs from 'fs';
import path from 'path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Dev-only middleware that serves Vercel serverless functions in `/api/*.ts`
 * when running `npm run dev` (`vite`). Never runs in production builds.
 */
function localVercelApiPlugin(mode: string): Plugin {
  return {
    name: 'local-vercel-api',
    apply: 'serve',
    configureServer(server) {
      // Load server-side .env values into Node process.env only (never bundled into client code)
      const env = loadEnv(mode, process.cwd(), '');
      for (const [key, value] of Object.entries(env)) {
        if (process.env[key] === undefined) {
          process.env[key] = value;
        }
      }

      server.middlewares.use(async (req, res, next) => {
        const reqUrl = req.url || '';
        const pathname = reqUrl.split('?')[0];
        if (!pathname.startsWith('/api/')) {
          return next();
        }

        const routeName = pathname.slice('/api/'.length).replace(/[^a-zA-Z0-9_-]/g, '');
        if (!routeName || routeName.startsWith('_')) {
          res.statusCode = 404;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ success: false, error: 'API route not found.' }));
          return;
        }

        const handlerFile = path.resolve(process.cwd(), 'api', `${routeName}.ts`);
        if (!fs.existsSync(handlerFile)) {
          res.statusCode = 404;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ success: false, error: 'API route not found.' }));
          return;
        }

        try {
          let parsedBody: Record<string, unknown> = {};
          if (req.method && ['POST', 'PUT', 'PATCH'].includes(req.method.toUpperCase())) {
            const chunks: Buffer[] = [];
            let totalBytes = 0;
            const maxBytes = 1024 * 1024; // 1 MB guard

            for await (const chunk of req) {
              const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
              totalBytes += buf.length;
              if (totalBytes > maxBytes) {
                res.statusCode = 413;
                res.setHeader('Content-Type', 'application/json; charset=utf-8');
                res.end(JSON.stringify({ success: false, error: 'Request payload too large.' }));
                return;
              }
              chunks.push(buf);
            }

            const rawBody = Buffer.concat(chunks).toString('utf-8').trim();
            if (rawBody) {
              try {
                parsedBody = JSON.parse(rawBody);
              } catch {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json; charset=utf-8');
                res.end(JSON.stringify({ success: false, error: 'Invalid JSON request body.' }));
                return;
              }
            }
          }

          const queryString = reqUrl.includes('?') ? reqUrl.slice(reqUrl.indexOf('?') + 1) : '';
          const vercelReq = Object.assign(req, {
            body: parsedBody,
            query: Object.fromEntries(new URLSearchParams(queryString)),
            cookies: {},
          });

          const vercelRes = res as typeof res & {
            status: (code: number) => typeof vercelRes;
            json: (data: unknown) => typeof vercelRes;
            send: (data: unknown) => typeof vercelRes;
          };

          vercelRes.status = (code: number) => {
            res.statusCode = code;
            return vercelRes;
          };
          vercelRes.json = (data: unknown) => {
            if (!res.headersSent) {
              res.setHeader('Content-Type', 'application/json; charset=utf-8');
            }
            res.end(JSON.stringify(data));
            return vercelRes;
          };
          vercelRes.send = (data: unknown) => {
            if (typeof data === 'object' && data !== null && !Buffer.isBuffer(data)) {
              return vercelRes.json(data);
            }
            res.end(data);
            return vercelRes;
          };

          const mod = await server.ssrLoadModule(`/api/${routeName}.ts`);
          if (typeof mod?.default !== 'function') {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ success: false, error: 'Invalid API handler.' }));
            return;
          }

          await mod.default(vercelReq, vercelRes);
        } catch (err) {
          console.error(`[DEV API ERROR] ${pathname}:`, err);
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ success: false, error: 'Internal server error.' }));
          } else if (!res.writableEnded) {
            res.end();
          }
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const isProduction = mode === 'production';

  return {
    plugins: [
      react(),
      tailwindcss(),
      localVercelApiPlugin(mode),
    ],
    // Never inject server-side secret environment variables into client bundles
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    esbuild: {
      // Remove console.log and debugger statements from production bundles
      drop: isProduction ? ['console', 'debugger'] : [],
    },
    build: {
      outDir: 'dist',
      // Disable production source maps to prevent exposing source code and internal architecture
      sourcemap: false,
    },
  };
});
