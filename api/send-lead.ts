import { buildLeadEmailHtml, buildLeadEmailText, type LeadEmailData } from './emailTemplate.ts';

interface ReqLike {
  method?: string;
  body?: unknown;
}

interface ResLike {
  status: (code: number) => ResLike;
  json: (body: unknown) => void;
  setHeader?: (key: string, value: string) => void;
}

export async function processLeadSubmission(
  payload: LeadEmailData,
  env: Record<string, string | undefined>
): Promise<{ status: number; body: Record<string, unknown> }> {
  const apiKey = env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return {
      status: 500,
      body: { ok: false, error: 'RESEND_API_KEY não configurada no ambiente.' },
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

  const html = buildLeadEmailHtml(payload);
  const text = buildLeadEmailText(payload);

  const resendBody: Record<string, unknown> = {
    from: fromEmail,
    to: toEmails,
    subject: payload.subject || `Nova solicitação (${payload.origin}) — ${payload.name}`,
    html,
    text,
  };

  if (ccEmails.length > 0) {
    resendBody.cc = ccEmails;
  }

  const emailRegex = /^[^\s@;,]+@[^\s@;,]+\.[^\s@;,]{2,}$/;
  if (payload.email && emailRegex.test(payload.email.trim())) {
    resendBody.reply_to = payload.email.trim();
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
    return {
      status: res.status,
      body: { ok: false, error: result.message || 'Falha ao enviar pelo Resend.', details: result },
    };
  }

  return {
    status: 200,
    body: { ok: true, id: result.id },
  };
}

export default async function handler(req: ReqLike, res: ResLike) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  const payload = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body) as LeadEmailData;

  if (!payload || !payload.name) {
    res.status(400).json({ ok: false, error: 'Nome é obrigatório.' });
    return;
  }

  const outcome = await processLeadSubmission(payload, process.env);
  res.status(outcome.status).json(outcome.body);
}
