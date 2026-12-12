import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { processLeadSubmission, type LeadRequestPayload } from './api/send-lead.ts';

const MAX_LOCAL_BODY_BYTES = 12 * 1024;

function localApiPlugin(env: Record<string, string>): Plugin {
  return {
    name: 'local-resend-api',
    configureServer(server) {
      server.middlewares.use('/api/send-lead', (req, res, next) => {
        if (req.method !== 'POST') return next();
        let raw = '';
        let tooLarge = false;
        req.on('data', (chunk) => {
          raw += chunk;
          if (Buffer.byteLength(raw, 'utf8') > MAX_LOCAL_BODY_BYTES) {
            tooLarge = true;
          }
        });
        req.on('end', async () => {
          if (tooLarge) {
            res.statusCode = 413;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ ok: false, error: 'Conteúdo muito grande.' }));
            return;
          }
          try {
            const payload = JSON.parse(raw || '{}') as LeadRequestPayload;
            const outcome = await processLeadSubmission(
              payload,
              {
                ...process.env,
                ...env,
              },
              {
                headers: req.headers,
                ip: req.socket?.remoteAddress,
              }
            );
            res.statusCode = outcome.status;
            res.setHeader('Content-Type', 'application/json');
            res.setHeader('Cache-Control', 'no-store, max-age=0');
            res.end(JSON.stringify(outcome.body));
          } catch {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ ok: false, error: 'Formato de dados inválido.' }));
          }
        });
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), tailwindcss(), localApiPlugin(env)],
  };
});
