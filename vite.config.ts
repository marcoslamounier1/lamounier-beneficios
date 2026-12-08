import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { processLeadSubmission } from './api/send-lead.ts';
import type { LeadEmailData } from './api/emailTemplate.ts';

function localApiPlugin(env: Record<string, string>): Plugin {
  return {
    name: 'local-resend-api',
    configureServer(server) {
      server.middlewares.use('/api/send-lead', (req, res, next) => {
        if (req.method !== 'POST') return next();
        let raw = '';
        req.on('data', (chunk) => {
          raw += chunk;
        });
        req.on('end', async () => {
          try {
            const payload = JSON.parse(raw || '{}') as LeadEmailData;
            const outcome = await processLeadSubmission(payload, {
              ...process.env,
              ...env,
            });
            res.statusCode = outcome.status;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(outcome.body));
          } catch (err) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ ok: false, error: String(err) }));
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
