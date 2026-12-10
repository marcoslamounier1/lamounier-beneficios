export interface LeadEmailData {
  origin: string;
  subject: string;
  name: string;
  email?: string;
  phone?: string;
  details?: Record<string, string>;
}

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildLeadEmailText(data: LeadEmailData): string {
  const lines = [
    `Lamounier Benefícios — Novo lead recebido pelo portal`,
    `Canal de origem: ${data.origin}`,
    `Nome / Empresa: ${data.name || 'Não informado'}`,
    `WhatsApp / Telefone: ${data.phone || 'Não informado'}`,
    `E-mail: ${data.email || 'Não informado'}`,
  ];
  if (data.details) {
    for (const [k, v] of Object.entries(data.details)) {
      if (v && v.trim()) lines.push(`${k}: ${v}`);
    }
  }
  lines.push('', 'Portal: https://lamounierbeneficios.com.br');
  return lines.join('\n');
}

export function buildLeadEmailHtml(data: LeadEmailData): string {
  const cleanDigits = (data.phone || '').replace(/\D/g, '');
  const hasValidPhone = cleanDigits.length >= 10;
  const waNumber = cleanDigits.startsWith('55') ? cleanDigits : `55${cleanDigits}`;
  const waGreeting = encodeURIComponent(
    `Olá ${data.name || ''}! Aqui é a Gabriella da Lamounier Benefícios. Recebi sua solicitação (${data.origin}) pelo nosso portal e estou entrando em contato para te ajudar!`
  );
  const waWebUrl = hasValidPhone
    ? `https://web.whatsapp.com/send/?phone=${waNumber}&text=${waGreeting}&type=phone_number&app_absent=1`
    : '';
  const waAppUrl = hasValidPhone ? `https://wa.me/${waNumber}?text=${waGreeting}` : '';

  const rows: { label: string; value: string }[] = [
    { label: 'Canal / Origem no Portal', value: data.origin },
    { label: 'Nome / Empresa', value: data.name || 'Não informado' },
    { label: 'WhatsApp / Telefone', value: data.phone || 'Não informado' },
    { label: 'E-mail', value: data.email || 'Não informado' },
  ];

  if (data.details) {
    for (const [k, v] of Object.entries(data.details)) {
      if (v && v.trim()) {
        rows.push({ label: k, value: v });
      }
    }
  }

  const tableRowsHtml = rows
    .map(
      (row, idx) => `
      <tr style="background-color: ${idx % 2 === 0 ? '#FFFFFF' : '#F8F9FA'};">
        <td style="padding: 12px 16px; border-bottom: 1px solid #EAECEF; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #1C394C; width: 38%; vertical-align: top;">
          ${escapeHtml(row.label)}
        </td>
        <td style="padding: 12px 16px; border-bottom: 1px solid #EAECEF; font-size: 14px; color: #0B1E2D; line-height: 1.5; vertical-align: top;">
          ${escapeHtml(row.value).replace(/\n/g, '<br/>')}
        </td>
      </tr>`
    )
    .join('');

  const receivedAt = new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
    timeZone: 'America/Sao_Paulo',
  }).format(new Date());

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(data.subject)}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #EFEFEF; font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color: #0B1E2D;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #EFEFEF; padding: 32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width: 600px; width: 100%; background-color: #FFFFFF; border-radius: 16px; overflow: hidden; box-shadow: 0 12px 32px rgba(11, 30, 45, 0.12); border: 1px solid #DCE1E6;">
          <!-- Header -->
          <tr>
            <td style="background-color: #0B1E2D; padding: 30px 32px; text-align: center; border-bottom: 3px solid #C5A47E;">
              <div style="font-family: Georgia, 'Times New Roman', serif; font-size: 26px; font-weight: 600; letter-spacing: 0.12em; color: #FFFFFF; text-transform: uppercase;">
                LAMOUNIER BENEFÍCIOS
              </div>
              <div style="margin-top: 6px; font-size: 11px; letter-spacing: 0.22em; color: #C5A47E; text-transform: uppercase;">
                Gabriella Lamounier • Consultoria em Planos de Saúde
              </div>
            </td>
          </tr>

          <!-- Intro & Badge -->
          <tr>
            <td style="padding: 28px 32px 12px 32px;">
              <span style="display: inline-block; padding: 7px 14px; border-radius: 999px; background-color: #0B1E2D; color: #C5A47E; font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase;">
                Canal de Origem: ${escapeHtml(data.origin)}
              </span>
              <h1 style="margin: 14px 0 8px 0; font-family: Georgia, 'Times New Roman', serif; font-size: 24px; font-weight: 600; color: #0B1E2D; line-height: 1.25;">
                Novo lead via ${escapeHtml(data.origin)}
              </h1>
              <p style="margin: 0; font-size: 13px; color: #4A6070; line-height: 1.5;">
                Recebido em ${escapeHtml(receivedAt)} (horário de Brasília). Confira abaixo os dados já triados do cliente:
              </p>
            </td>
          </tr>

          <!-- Details Table -->
          <tr>
            <td style="padding: 16px 32px 24px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border: 1px solid #EAECEF; border-radius: 10px; overflow: hidden; border-collapse: separate;">
                ${tableRowsHtml}
              </table>
            </td>
          </tr>

          <!-- Action Buttons -->
          <tr>
            <td style="padding: 0 32px 32px 32px; text-align: center;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center">
                <tr>
                  ${
                    waWebUrl
                      ? `<td style="padding: 0 6px 8px 6px;">
                          <a href="${waWebUrl}" target="_blank" style="display: inline-block; padding: 13px 20px; background-color: #0B1E2D; color: #FFFFFF; text-decoration: none; font-size: 12px; font-weight: 700; border-radius: 10px; border: 1px solid #0B1E2D;">
                            WhatsApp Web (PC)
                          </a>
                        </td>
                        <td style="padding: 0 6px 8px 6px;">
                          <a href="${waAppUrl}" target="_blank" style="display: inline-block; padding: 13px 20px; background-color: #1C394C; color: #FFFFFF; text-decoration: none; font-size: 12px; font-weight: 700; border-radius: 10px; border: 1px solid #1C394C;">
                            App WhatsApp (Celular)
                          </a>
                        </td>`
                      : ''
                  }
                  ${
                    data.email && /^[^\s@;,]+@[^\s@;,]+\.[^\s@;,]{2,}$/.test(data.email.trim())
                      ? `<td style="padding: 0 6px 8px 6px;">
                          <a href="mailto:${escapeHtml(data.email.trim())}?subject=${encodeURIComponent('Re: ' + data.subject)}" style="display: inline-block; padding: 13px 20px; background-color: #FFFFFF; color: #0B1E2D; text-decoration: none; font-size: 12px; font-weight: 700; border-radius: 10px; border: 1px solid #0B1E2D;">
                            Responder E-mail
                          </a>
                        </td>`
                      : ''
                  }
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #F8F9FA; padding: 20px 32px; border-top: 1px solid #EAECEF; text-align: center;">
              <div style="font-size: 11px; color: #5C7080; line-height: 1.6;">
                <strong>Lamounier Benefícios</strong> • Gabriella Velozo Lamounier • CNPJ 69.885.334/0001-96<br/>
                Portal Oficial: <a href="https://lamounierbeneficios.com.br" style="color: #1C394C; text-decoration: none; font-weight: 600;">lamounierbeneficios.com.br</a>
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
