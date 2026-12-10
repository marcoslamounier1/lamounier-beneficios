import { useState } from 'react';
import { AlertTriangle, CheckCircle2, ClipboardCheck, FileSearch, MessageCircle, TrendingDown } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteConfig';

interface AuditQuestion {
  id: string;
  question: string;
  options: { label: string; riskPoints: number; insight: string }[];
}

const AUDIT_QUESTIONS: AuditQuestion[] = [
  {
    id: 'reajuste',
    question: 'Qual foi o último reajuste anual do plano da sua empresa?',
    options: [
      { label: 'Abaixo de 10%', riskPoints: 0, insight: 'Reajuste controlado dentro de boa margem.' },
      { label: 'Entre 10% e 16%', riskPoints: 1, insight: 'Faixa de atenção: vale validar a sinistralidade antes da próxima renovação.' },
      { label: 'Acima de 16% ou não sei informar', riskPoints: 2, insight: 'Alto potencial de revisão e renegociação técnica.' },
    ],
  },
  {
    id: 'sinistralidade',
    question: 'Vocês acompanham relatórios periódicos de sinistralidade?',
    options: [
      { label: 'Sim, revisamos com nossa consultoria', riskPoints: 0, insight: 'Gestão preventiva bem estruturada.' },
      { label: 'Recebemos, mas ninguém analisa a fundo', riskPoints: 1, insight: 'Dados parados impedem negociações antes da carta de reajuste.' },
      { label: 'Não recebemos ou não acompanhamos', riskPoints: 2, insight: 'A empresa fica vulnerável a aumentos sem contraproposta técnica.' },
    ],
  },
  {
    id: 'rede',
    question: 'A rede hospitalar contratada bate com o que a equipe realmente usa?',
    options: [
      { label: 'Sim, totalmente alinhada', riskPoints: 0, insight: 'Categoria bem dimensionada ao perfil.' },
      { label: 'Temos reclamações ou pagamos por rede pouco usada', riskPoints: 2, insight: 'Ajustar categoria/rede pode gerar economia imediata sem perder qualidade.' },
      { label: 'Nunca fizemos esse mapeamento', riskPoints: 1, insight: 'Um mapeamento de uso costuma revelar custos ocultos rapidamente.' },
    ],
  },
  {
    id: 'posvenda',
    question: 'Como é o suporte de pós-venda hoje (reembolsos, inclusões, autorizações)?',
    options: [
      { label: 'Ágil e consultivo', riskPoints: 0, insight: 'Bom suporte operacional.' },
      { label: 'Lento ou nosso RH acaba resolvendo tudo sozinho', riskPoints: 2, insight: 'Sobrecarga no RH e insatisfação interna evitáveis com gestão dedicada.' },
    ],
  },
];

export function ContractAuditCheckup() {
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [copiedAudit, setCopiedAudit] = useState(false);

  const answeredCount = Object.keys(selected).length;
  const allAnswered = answeredCount === AUDIT_QUESTIONS.length;

  const totalScore = AUDIT_QUESTIONS.reduce((acc, q) => {
    const idx = selected[q.id];
    if (idx === undefined) return acc;
    return acc + q.options[idx].riskPoints;
  }, 0);

  const getStatus = () => {
    if (totalScore >= 5) {
      return {
        level: 'Alerta Elevado • Alto Potencial de Economia',
        color: 'text-amber-300',
        badgeBg: 'bg-amber-400/15 border-amber-300/40 text-amber-200',
        summary:
          'Seu contrato apresenta sinais claros de desalinhamento de custo, falta de gestão de sinistralidade ou reajuste acima do ideal. Uma auditoria técnica pode destravar economia e aliviar seu RH.',
      };
    }
    if (totalScore >= 2) {
      return {
        level: 'Zona de Atenção • Oportunidades de Otimização',
        color: 'text-[#C5A47E]',
        badgeBg: 'bg-[#C5A47E]/15 border-[#C5A47E]/40 text-[#C5A47E]',
        summary:
          'O contrato funciona, mas existem pontos sensíveis que podem encarecer a próxima renovação. Revisar a apólice agora garante poder de negociação antes da data-base.',
      };
    }
    return {
      level: 'Contrato Saudável • Manutenção Estratégica',
      color: 'text-emerald-300',
      badgeBg: 'bg-emerald-400/15 border-emerald-300/40 text-emerald-200',
      summary:
        'Excelente! Sua gestão já está bem encaminhada. Ainda assim, um benchmark anual garante que sua empresa continue com as melhores condições de mercado.',
    };
  };

  const status = getStatus();

  const whatsappAuditMessage = () => {
    const lines = AUDIT_QUESTIONS.map((q) => {
      const idx = selected[q.id];
      return `- ${q.question} Resp: ${idx !== undefined ? q.options[idx].label : '-'}`;
    });
    return [
      '*Origem: Termometro de Auditoria de Contrato (Portal)*',
      'Ola Gabriella! Fiz o Check-up de Auditoria de Contrato na Lamounier Beneficios:',
      `Resultado: ${status.level} (${totalScore}/8)`,
      ...lines,
      'Gostaria de saber como funciona a Auditoria de Contrato.',
    ].join('\n');
  };

  return (
    <section id="auditoria" className="relative py-24 bg-[#0B1E2D] text-white overflow-hidden">
      <div className="absolute inset-0 subtle-grid pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left column - Editorial explanation */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-[#C5A47E] mb-4">
              <FileSearch className="w-4 h-4" />
              Auditoria de Contratos
            </span>
            <h2 className="text-4xl sm:text-5xl font-semibold leading-tight">
              Sua empresa pode estar pagando caro sem perceber.
            </h2>
            <p className="mt-5 text-sm sm:text-base text-white/75 leading-relaxed">
              Diferente de uma venda comum, a <strong className="text-white">Auditoria de Contrato</strong> analisa sua apólice atual de ponta a ponta — sinistralidade, reajustes, coparticipação e rede credenciada — para proteger o caixa da empresa e o bem-estar da equipe.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  icon: TrendingDown,
                  title: 'Defesa técnica contra reajustes abusivos',
                  text: 'Análise real dos números antes de aceitar a carta anual da operadora.',
                },
                {
                  icon: ClipboardCheck,
                  title: 'Raio-X de aderência da rede',
                  text: 'Identificamos se a empresa paga por categorias superdimensionadas.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#C5A47E]/15 text-[#C5A47E] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-white">{item.title}</div>
                      <p className="text-xs text-white/70 mt-1 leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column - Interactive Checkup */}
          <div className="lg:col-span-7 bg-[#1C394C]/45 border border-white/12 rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div>
                <h3 className="text-2xl font-semibold text-white">Termômetro do Contrato Empresarial</h3>
                <p className="text-xs text-white/65 mt-1">
                  Responda os 4 pontos abaixo para medir o nível de atenção do seu plano atual.
                </p>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/10 text-[#C5A47E]">
                {answeredCount}/{AUDIT_QUESTIONS.length}
              </span>
            </div>

            <div className="space-y-6">
              {AUDIT_QUESTIONS.map((q, qIdx) => (
                <div key={q.id}>
                  <p className="text-sm font-medium text-white mb-2.5">
                    <span className="text-[#C5A47E] mr-2">0{qIdx + 1}.</span>
                    {q.question}
                  </p>
                  <div className="grid gap-2">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = selected[q.id] === oIdx;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => setSelected({ ...selected, [q.id]: oIdx })}
                          className={`text-left px-4 py-3 rounded-xl text-xs sm:text-sm border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                            isSelected
                              ? 'bg-white text-[#0B1E2D] border-white font-semibold'
                              : 'bg-[#0B1E2D]/50 text-white/85 border-white/10 hover:border-[#C5A47E]/60'
                          }`}
                        >
                          <span>{opt.label}</span>
                          {isSelected && <CheckCircle2 className="w-4 h-4 text-[#1C394C] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Result Card */}
            <div className="mt-8 pt-6 border-t border-white/12">
              {allAnswered ? (
                <div className="rounded-xl bg-[#0B1E2D] border border-white/15 p-6">
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold ${status.badgeBg}`}>
                    <AlertTriangle className="w-3.5 h-3.5" />
                    {status.level}
                  </div>
                  <p className="mt-4 text-sm text-white/85 leading-relaxed">{status.summary}</p>
                  <a
                    href={buildWhatsAppUrl(whatsappAuditMessage())}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => {
                      if (typeof navigator !== 'undefined' && navigator.clipboard) {
                        navigator.clipboard.writeText(whatsappAuditMessage()).catch(() => {});
                        setCopiedAudit(true);
                        setTimeout(() => setCopiedAudit(false), 4000);
                      }
                    }}
                    className="mt-5 w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#C5A47E] hover:bg-[#b5936b] text-[#0B1E2D] font-bold text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Agendar Auditoria com este Resultado
                  </a>
                  {copiedAudit && (
                    <p className="mt-3 text-center text-xs text-emerald-300">
                      Resultado copiado! Se o WhatsApp abrir em branco, basta colar (Ctrl+V / Cmd+V).
                    </p>
                  )}
                  <div className="mt-3 text-center">
                    <a
                      href={buildWhatsAppUrl(whatsappAuditMessage(), true)}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => {
                        if (typeof navigator !== 'undefined' && navigator.clipboard) {
                          navigator.clipboard.writeText(whatsappAuditMessage()).catch(() => {});
                        }
                      }}
                      className="text-xs text-white/65 hover:text-[#C5A47E] underline"
                    >
                      Prefere abrir no aplicativo WhatsApp?
                    </a>
                  </div>
                </div>
              ) : (
                <div className="text-center py-4 px-4 rounded-xl bg-[#0B1E2D]/40 border border-dashed border-white/15 text-xs text-white/65">
                  Selecione uma opção em cada uma das {AUDIT_QUESTIONS.length} perguntas acima para ver o diagnóstico instantâneo do seu contrato.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
