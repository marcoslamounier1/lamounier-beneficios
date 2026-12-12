import { SITE_CONFIG } from '../data/siteConfig';

export interface LeadPayload {
  origin:
    | 'Solicitar Contato'
    | 'Solicitar Consultoria (Home)'
    | 'Diagnóstico Interativo'
    | 'Termômetro de Auditoria';
  subject: string;
  name: string;
  email?: string;
  phone?: string;
  details: Record<string, string>;
  _hp?: string;
  _ts?: number;
}

export interface SubmitResult {
  ok: boolean;
  mode: 'ajax' | 'fallback';
  message: string;
}

export async function submitLeadByEmail(payload: LeadPayload): Promise<SubmitResult> {
  try {
    const res = await fetch('/api/send-lead', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };

    if (res.ok && data.ok) {
      return {
        ok: true,
        mode: 'ajax',
        message: `Solicitação enviada com sucesso! Os dados foram encaminhados pelo portal ${SITE_CONFIG.portalBrand}.`,
      };
    }

    if ((res.status === 400 || res.status === 429) && data.error) {
      return {
        ok: false,
        mode: 'fallback',
        message: data.error,
      };
    }

    throw new Error(data.error || `HTTP ${res.status}`);
  } catch {
    return {
      ok: false,
      mode: 'fallback',
      message:
        'Não foi possível concluir o envio automático agora. Tente novamente em instantes ou fale direto pelo WhatsApp.',
    };
  }
}
