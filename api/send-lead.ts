import { buildLeadEmailHtml, buildLeadEmailText, type LeadEmailData } from './emailTemplate.ts';

interface ReqLike {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
}

interface ResLike {
  status: (code: number) => ResLike;
  json: (body: unknown) => void;
  setHeader?: (key: string, value: string) => void;
}

export interface LeadRequestPayload extends LeadEmailData {
  _hp?: string;
  _ts?: number;
}

export interface RequestMeta {
  headers?: Record<string, string | string[] | undefined>;
  ip?: string;
}

const ALLOWED_CHANNELS = new Set([
  'Solicitar Contato',
  'Solicitar Consultoria (Home)',
  'Diagnóstico Interativo',
  'Termômetro de Auditoria',
]);

const EMAIL_REGEX = /^[^\s@;,]+@[^\s@;,]+\.[^\s@;,]{2,}$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutos
const RATE_LIMIT_MAX_REQUESTS = 5; // até 5 envios por IP a cada 10 minutos
const MIN_FORM_FILL_MS = 1500; // humano leva > 1.5s para preencher e enviar
const MAX_PAYLOAD_BYTES = 12 * 1024; // 12 KB

const rateLimitStore = new Map<string, number[]>();

function getHeader(headers: Record<string, string | string[] | undefined> | undefined, name: string): string {
  if (!headers) return '';
  const target = name.toLowerCase();
  for (const [k, v] of Object.entries(headers)) {
    if (k.toLowerCase() === target) {
      return Array.isArray(v) ? v[0] || '' : v || '';
    }
  }
  return '';
}

function extractClientIp(meta?: RequestMeta): string {
  const forwarded = getHeader(meta?.headers, 'x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = getHeader(meta?.headers, 'x-real-ip');
  if (realIp) return realIp.trim();
  return meta?.ip || 'unknown';
}

function extractHostname(urlStr: string): string {
  if (!urlStr) return '';
  try {
    return new URL(urlStr).hostname.toLowerCase();
  } catch {
    return '';
  }
}

function isAllowedOrigin(meta?: RequestMeta): boolean {
  const hostHeader = getHeader(meta?.headers, 'host').toLowerCase().split(':')[0];
  const originHeader = getHeader(meta?.headers, 'origin');
  const refererHeader = getHeader(meta?.headers, 'referer');
  const sourceHost = extractHostname(originHeader) || extractHostname(refererHeader);

  const isLocalHost = hostHeader === 'localhost' || hostHeader === '127.0.0.1';

  // Exige Origin ou Referer em todas as requisições
  if (!sourceHost) {
    return false;
  }

  if (sourceHost === 'lamounierbeneficios.com.br' || sourceHost === 'www.lamounierbeneficios.com.br') {
    return true;
  }

  // Permite previews da Vercel exclusivos deste projeto
  if (sourceHost.endsWith('.vercel.app') && sourceHost.startsWith('lamounier-beneficios')) {
    return true;
  }

  // Permite localhost apenas quando o próprio servidor de destino é localhost
  if (isLocalHost && (sourceHost === 'localhost' || sourceHost === '127.0.0.1')) {
    return true;
  }

  return false;
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  // Limpeza preventiva para não acumular IPs antigos na memória
  if (rateLimitStore.size > 500) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const fresh = timestamps.filter((t) => t > windowStart);
      if (fresh.length === 0) rateLimitStore.delete(key);
      else rateLimitStore.set(key, fresh);
    }
  }

  const recent = (rateLimitStore.get(ip) || []).filter((t) => t > windowStart);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, recent);
    return false;
  }

  recent.push(now);
  rateLimitStore.set(ip, recent);
  return true;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export async function processLeadSubmission(
  payload: LeadRequestPayload,
  env: Record<string, string | undefined>,
  meta?: RequestMeta
): Promise<{ status: number; body: Record<string, unknown> }> {
  // 1. Verificar origem autorizada (bloqueia disparos externos / scripts diretos)
  if (!isAllowedOrigin(meta)) {
    return {
      status: 403,
      body: { ok: false, error: 'Origem da solicitação não autorizada.' },
    };
  }

  // 2. Honeypot invisível: se um bot preencheu o campo oculto, descarta silenciosamente sem gastar cota
  if (typeof payload._hp === 'string' && payload._hp.trim().length > 0) {
    return {
      status: 200,
      body: { ok: true, filtered: true },
    };
  }

  // 3. Tempo mínimo de preenchimento (bloqueia robôs que enviam em milissegundos)
  if (typeof payload._ts === 'number' && Number.isFinite(payload._ts)) {
    const elapsed = Date.now() - payload._ts;
    if (elapsed < MIN_FORM_FILL_MS && elapsed >= -5000) {
      return {
        status: 400,
        body: { ok: false, error: 'Aguarde alguns segundos antes de enviar sua solicitação.' },
      };
    }
  }

  // 4. Validação rígida de schema e limites de tamanho
  const origin = sanitizeText(payload.origin, 80);
  if (!ALLOWED_CHANNELS.has(origin)) {
    return {
      status: 400,
      body: { ok: false, error: 'Canal de origem inválido.' },
    };
  }

  const name = sanitizeText(payload.name, 120);
  if (name.length < 2) {
    return {
      status: 400,
      body: { ok: false, error: 'Informe um nome válido (mínimo de 2 caracteres).' },
    };
  }

  const phone = sanitizeText(payload.phone, 24);
  const phoneDigits = phone.replace(/\D/g, '');
  if (phone && phoneDigits.length !== 10 && phoneDigits.length !== 11) {
    return {
      status: 400,
      body: { ok: false, error: 'Informe um WhatsApp/telefone válido com DDD (10 ou 11 números).' },
    };
  }

  const email = sanitizeText(payload.email, 160);
  if (email && !EMAIL_REGEX.test(email)) {
    return {
      status: 400,
      body: { ok: false, error: 'Informe um e-mail válido.' },
    };
  }

  if (!phone && !email) {
    return {
      status: 400,
      body: { ok: false, error: 'Informe pelo menos um WhatsApp ou e-mail válido para retorno.' },
    };
  }

  // 5. Rate limit por IP (somente contabiliza solicitações que passaram das validações básicas)
  const clientIp = extractClientIp(meta);
  if (!checkRateLimit(clientIp)) {
    return {
      status: 429,
      body: {
        ok: false,
        error: 'Muitas solicitações em pouco tempo. Aguarde alguns minutos ou fale diretamente pelo WhatsApp.',
      },
    };
  }

  const cleanDetails: Record<string, string> = {};
  if (payload.details && typeof payload.details === 'object') {
    const entries = Object.entries(payload.details).slice(0, 15);
    for (const [k, v] of entries) {
      const cleanKey = sanitizeText(k, 80);
      const cleanVal = sanitizeText(v, 1500);
      if (cleanKey && cleanVal) {
        cleanDetails[cleanKey] = cleanVal;
      }
    }
  }

  const sanitizedPayload: LeadEmailData = {
    origin,
    subject: sanitizeText(payload.subject, 200) || `Nova solicitação (${origin}) — ${name}`,
    name,
    email: email || undefined,
    phone: phone || undefined,
    details: cleanDetails,
  };

  const apiKey = env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return {
      status: 500,
      body: { ok: false, error: 'Serviço de envio temporariamente indisponível.' },
    };
  }

  const fromEmail = env.RESEND_FROM_EMAIL?.trim() || 'Lamounier Benefícios <onboarding@resend.dev>';
  const toEmails = (env.LEAD_TO_EMAIL || 'marcospauloignowsky@gmail.com')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const ccEmails = (env.LEAD_CC_EMAIL || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const html = buildLeadEmailHtml(sanitizedPayload);
  const text = buildLeadEmailText(sanitizedPayload);

  const resendBody: Record<string, unknown> = {
    from: fromEmail,
    to: toEmails,
    subject: sanitizedPayload.subject,
    html,
    text,
  };

  if (ccEmails.length > 0) {
    resendBody.cc = ccEmails;
  }

  if (sanitizedPayload.email) {
    resendBody.reply_to = sanitizedPayload.email;
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(resendBody),
  });

  const result = (await res.json().catch(() => ({}))) as Record<string, unknown>;

  if (!res.ok) {
    console.error('[send-lead] Resend error:', res.status, result.message || result);
    return {
      status: 502,
      body: { ok: false, error: 'Não foi possível encaminhar a solicitação agora. Tente pelo WhatsApp.' },
    };
  }

  return {
    status: 200,
    body: { ok: true, id: result.id },
  };
}

export default async function handler(req: ReqLike, res: ResLike) {
  res.setHeader?.('Cache-Control', 'no-store, max-age=0');

  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  let payload: LeadRequestPayload;
  try {
    if (typeof req.body === 'string') {
      if (Buffer.byteLength(req.body, 'utf8') > MAX_PAYLOAD_BYTES) {
        res.status(413).json({ ok: false, error: 'Conteúdo muito grande.' });
        return;
      }
      payload = JSON.parse(req.body) as LeadRequestPayload;
    } else {
      const serialized = JSON.stringify(req.body || {});
      if (Buffer.byteLength(serialized, 'utf8') > MAX_PAYLOAD_BYTES) {
        res.status(413).json({ ok: false, error: 'Conteúdo muito grande.' });
        return;
      }
      payload = (req.body || {}) as LeadRequestPayload;
    }
  } catch {
    res.status(400).json({ ok: false, error: 'Formato de dados inválido.' });
    return;
  }

  const outcome = await processLeadSubmission(payload, process.env, {
    headers: req.headers,
    ip: req.socket?.remoteAddress,
  });
  res.status(outcome.status).json(outcome.body);
}
