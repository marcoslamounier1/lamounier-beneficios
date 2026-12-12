import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, MessageCircle, Send, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { submitLeadByEmail } from '../utils/leadSubmit';
import { formatBrazilPhone, isValidBrazilPhone, isValidEmail } from '../utils/formatters';
import { LocationSelector } from './LocationSelector';

interface QuickContactCardProps {
  preselectedPlanType?: string;
  selectionTrigger?: number;
}

export function QuickContactCard({ preselectedPlanType, selectionTrigger }: QuickContactCardProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [uf, setUf] = useState('DF');
  const [city, setCity] = useState('Brasília (Plano Piloto)');
  const [planType, setPlanType] = useState(preselectedPlanType || 'Plano Individual');
  const [notes, setNotes] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const formLoadedAtRef = useRef(Date.now());
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (preselectedPlanType && selectionTrigger) {
      setPlanType(preselectedPlanType);
      setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 350);
    }
  }, [preselectedPlanType, selectionTrigger]);

  const formattedLocation = city ? `${city}/${uf}` : uf;

  const validateFields = () => {
    if (!phone.trim() || !isValidBrazilPhone(phone)) {
      setPhoneError('Informe um WhatsApp/telefone válido com DDD (10 ou 11 números).');
      return false;
    }
    if (email && !isValidEmail(email)) {
      setEmailError('Informe um e-mail válido (ex.: nome@empresa.com.br).');
      return false;
    }
    setPhoneError('');
    setEmailError('');
    return true;
  };

  const handleSubmitEmail = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateFields()) return;

    setSending(true);
    setFeedback(null);

    const res = await submitLeadByEmail({
      origin: 'Solicitar Consultoria (Home)',
      subject: `Nova solicitação pela Home de ${name} (${planType}) — Lamounier Benefícios`,
      name,
      email: email || undefined,
      phone,
      details: {
        'Tipo de Plano': planType,
        'Cidade / UF': formattedLocation,
        Observação: notes.trim() || 'Solicitou contato rápido pela página inicial.',
      },
      _hp: honeypot,
      _ts: formLoadedAtRef.current,
    });

    setSending(false);
    setFeedback({ ok: res.ok, text: res.message });

    if (res.ok) {
      setName('');
      setPhone('');
      setEmail('');
      setNotes('');
    }
  };

  const handleWhatsApp = () => {
    const summary = [
      '*Origem: Solicitar Consultoria (Pagina Inicial)*',
      `Ola Gabriella! Gostaria de solicitar uma consultoria:`,
      `- Nome: ${name || 'Nao informado'}`,
      phone ? `- WhatsApp: ${phone}` : '',
      email ? `- E-mail: ${email}` : '',
      `- Tipo de plano: ${planType}`,
      `- Cidade/UF: ${formattedLocation}`,
      notes.trim() ? `- Detalhes: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(summary).catch(() => {});
    }

    setFeedback({
      ok: true,
      text: 'Abrimos o WhatsApp com seus dados preenchidos (e copiamos o resumo automaticamente como garantia).',
    });

    window.open(buildWhatsAppUrl(summary), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="solicitar-consultoria" className="py-14 bg-[#0B1E2D] relative overflow-hidden">
      <div className="absolute inset-0 subtle-grid pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-2xl border-2 border-[#C5A47E]/60 overflow-hidden grid lg:grid-cols-12">
          {/* Left Accent Column */}
          <div className="lg:col-span-4 bg-[#1C394C] text-white p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#C5A47E] text-[11px] font-bold uppercase tracking-widest">
                <ShieldCheck className="w-3.5 h-3.5" />
                Contato Rápido
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-semibold leading-tight">
                Solicite sua consultoria agora mesmo
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-white/80 leading-relaxed">
                Prefere que a Gabriella entre em contato com você? Preencha seus dados básicos ao lado — sem burocracia — para planos individuais, infantis/RN, familiares, MEIs, empresas ou auditoria de contrato.
              </p>
            </div>

            <div className="mt-7 pt-6 border-t border-white/15 space-y-2.5 text-xs text-white/85">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C5A47E] shrink-0" />
                <span>Estudo gratuito entre +25 parceiros</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C5A47E] shrink-0" />
                <span>Atendimento regional (DF) e nacional</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C5A47E] shrink-0" />
                <span>Retorno rápido por WhatsApp ou e-mail</span>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <form onSubmit={handleSubmitEmail} className="lg:col-span-8 p-7 sm:p-9 space-y-4">
            {/* Honeypot anti-bot invisível para visitantes humanos */}
            <div aria-hidden="true" className="absolute -left-[9999px] opacity-0 pointer-events-none h-0 w-0 overflow-hidden">
              <label htmlFor="quick-company-website">Website</label>
              <input
                id="quick-company-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C394C] mb-1.5">
                  Seu nome ou empresa *
                </label>
                <input
                  ref={nameInputRef}
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex.: Ana Paula / Empresa Exemplo"
                  className="w-full px-4 py-3 rounded-xl border border-[#CCCCCC] focus:border-[#0B1E2D] focus:outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C394C] mb-1.5">
                  WhatsApp / Telefone *
                </label>
                <input
                  required
                  type="tel"
                  inputMode="numeric"
                  maxLength={15}
                  value={phone}
                  onChange={(e) => {
                    setPhone(formatBrazilPhone(e.target.value));
                    if (phoneError) setPhoneError('');
                  }}
                  placeholder="(61) 99999-9999"
                  className={`w-full px-4 py-3 rounded-xl border focus:outline-none text-sm ${
                    phoneError ? 'border-red-500 focus:border-red-600' : 'border-[#CCCCCC] focus:border-[#0B1E2D]'
                  }`}
                />
                {phoneError && <p className="mt-1 text-xs text-red-600">{phoneError}</p>}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C394C] mb-1.5">
                  O que você busca? *
                </label>
                <select
                  value={planType}
                  onChange={(e) => setPlanType(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#CCCCCC] focus:border-[#0B1E2D] focus:outline-none text-sm bg-white"
                >
                  <option>Plano Individual</option>
                  <option>Recém-Nascido (RN) / Criança (Infantil)</option>
                  <option>Plano Familiar / Sênior (49+)</option>
                  <option>Empreendedor (MEI)</option>
                  <option>Empresas & Indústrias (CNPJ)</option>
                  <option>Auditoria de Contrato & Revisão de Valores</option>
                  <option>Odontológico, Seguro de Vida ou Predial</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C394C] mb-1.5">
                  E-mail (opcional)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError('');
                  }}
                  placeholder="voce@exemplo.com.br"
                  className={`w-full px-4 py-3 rounded-xl border focus:outline-none text-sm ${
                    emailError ? 'border-red-500 focus:border-red-600' : 'border-[#CCCCCC] focus:border-[#0B1E2D]'
                  }`}
                />
                {emailError && <p className="mt-1 text-xs text-red-600">{emailError}</p>}
              </div>
            </div>

            <LocationSelector
              uf={uf}
              city={city}
              onChange={(nextUf, nextCity) => {
                setUf(nextUf);
                setCity(nextCity);
              }}
            />

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C394C] mb-1.5">
                Algum detalhe rápido? (opcional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  planType === 'Recém-Nascido (RN) / Criança (Infantil)'
                    ? 'Ex.: Idade do bebê ou criança, se busca plano apenas para a criança e hospital de preferência...'
                    : 'Ex.: Quantidade de vidas, idade, hospital desejado ou operadora atual...'
                }
                className="w-full px-4 py-3 rounded-xl border border-[#CCCCCC] focus:border-[#0B1E2D] focus:outline-none text-sm"
              />
            </div>

            {feedback && (
              <div
                className={`flex items-center gap-2.5 p-3.5 rounded-xl border text-xs sm:text-sm ${
                  feedback.ok
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}
              >
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 ${feedback.ok ? 'text-emerald-700' : 'text-amber-700'}`}
                />
                <span>{feedback.text}</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="submit"
                disabled={sending}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B1E2D] hover:bg-[#1C394C] disabled:opacity-50 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 text-[#C5A47E]" />}
                {sending ? 'Enviando solicitação...' : 'Solicitar Contato por E-mail'}
              </button>
              <button
                type="button"
                onClick={handleWhatsApp}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[#0B1E2D] text-[#0B1E2D] hover:bg-[#EFEFEF] text-sm font-semibold transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#1C394C]" />
                Enviar pelo WhatsApp
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
