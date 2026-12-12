import { useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { LinkedinIcon } from './LinkedinIcon';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import { submitLeadByEmail } from '../utils/leadSubmit';
import { formatBrazilPhone, isValidBrazilPhone, isValidEmail } from '../utils/formatters';
import { LocationSelector } from './LocationSelector';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [uf, setUf] = useState('DF');
  const [city, setCity] = useState('Brasília (Plano Piloto)');
  const [subject, setSubject] = useState('Empresas & Indústrias (CNPJ)');
  const [message, setMessage] = useState('');
  const [submittedChannel, setSubmittedChannel] = useState<'email' | 'whatsapp' | null>(null);
  const [feedbackOk, setFeedbackOk] = useState(true);
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [sending, setSending] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const formLoadedAtRef = useRef(Date.now());

  const formattedLocation = city ? `${city}/${uf}` : uf;

  const formattedBody = [
    `Nome: ${name}`,
    `E-mail: ${email || 'Não informado'}`,
    `Telefone/WhatsApp: ${phone || 'Não informado'}`,
    `Cidade/UF: ${formattedLocation}`,
    `Assunto: ${subject}`,
    '',
    `Mensagem:`,
    message || 'Gostaria de agendar uma consultoria personalizada.',
  ].join('\n');

  const handleEmailSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (phone && !isValidBrazilPhone(phone)) {
      setPhoneError('Informe um telefone válido com DDD (10 ou 11 números).');
      return;
    }
    if (email && !isValidEmail(email)) {
      setEmailError('Informe um e-mail válido (ex.: nome@empresa.com.br).');
      return;
    }
    if (!phone.trim() && !email.trim()) {
      setPhoneError('Informe seu WhatsApp ou e-mail para podermos retornar seu contato.');
      return;
    }
    setPhoneError('');
    setEmailError('');
    setSending(true);
    setSubmittedChannel(null);

    const res = await submitLeadByEmail({
      origin: 'Solicitar Contato',
      subject: `Novo contato de ${name} (${subject}) — Lamounier Benefícios`,
      name,
      email,
      phone,
      details: {
        'Cidade / UF': formattedLocation,
        Assunto: subject,
        Mensagem: message || 'Gostaria de agendar uma consultoria personalizada.',
      },
      _hp: honeypot,
      _ts: formLoadedAtRef.current,
    });

    setSending(false);
    setSubmittedChannel('email');
    setFeedbackOk(res.ok);
    setFeedbackMsg(res.message);

    if (res.ok) {
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    }
  };

  const handleWhatsAppSend = () => {
    const fullText = `*Origem: Solicitar Consultoria (Pagina Contato)*\nOla Gabriella! Vim pelo portal Lamounier Beneficios.\n${formattedBody}`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(fullText).catch(() => {});
    }
    setSubmittedChannel('whatsapp');
    setFeedbackOk(true);
    setFeedbackMsg(
      'Abrimos seu atendimento no WhatsApp (e copiamos a mensagem automaticamente — se abrir em branco, basta colar com Ctrl+V / Cmd+V).'
    );
    const url = buildWhatsAppUrl(fullText);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contato" className="py-14 bg-[#EFEFEF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Contact Info Card */}
          <div className="lg:col-span-5 bg-[#0B1E2D] text-white rounded-2xl p-8 sm:p-10 shadow-xl">
            <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C5A47E]">
              Atendimento Consultivo
            </span>
            <h2 className="mt-3 text-4xl font-semibold leading-tight">
              Vamos estruturar a melhor solução para você ou sua empresa
            </h2>
            <p className="mt-4 text-sm text-white/75 leading-relaxed">
              Escolha o canal que preferir: atendimento ágil pelo WhatsApp ou solicitação formal por e-mail para planos individuais, familiares, estudos empresariais e auditorias.
            </p>

            <div className="mt-8 space-y-5">
              <a
                href={buildWhatsAppUrl('Olá Gabriella! Gostaria de solicitar uma consultoria de plano de saúde.')}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-white/6 hover:bg-white/12 border border-white/10 transition-colors"
              >
                <div className="w-11 h-11 rounded-lg bg-[#C5A47E]/20 text-[#C5A47E] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-white/60 uppercase tracking-wider">WhatsApp Direto</div>
                  <div className="text-sm font-semibold">{SITE_CONFIG.whatsappDisplay}</div>
                </div>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/6 hover:bg-white/12 border border-white/10 transition-colors"
              >
                <div className="w-11 h-11 rounded-lg bg-[#C5A47E]/20 text-[#C5A47E] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-white/60 uppercase tracking-wider">E-mail</div>
                  <div className="text-sm font-semibold truncate">{SITE_CONFIG.email}</div>
                </div>
              </a>

              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-white/6 hover:bg-white/12 border border-white/10 transition-colors"
              >
                <div className="w-11 h-11 rounded-lg bg-[#C5A47E]/20 text-[#C5A47E] flex items-center justify-center shrink-0">
                  <InstagramIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-white/60 uppercase tracking-wider">Instagram</div>
                  <div className="text-sm font-semibold">{SITE_CONFIG.instagramHandle}</div>
                </div>
              </a>

              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-white/6 hover:bg-white/12 border border-white/10 transition-colors"
              >
                <div className="w-11 h-11 rounded-lg bg-[#C5A47E]/20 text-[#C5A47E] flex items-center justify-center shrink-0">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-white/60 uppercase tracking-wider">LinkedIn</div>
                  <div className="text-sm font-semibold">{SITE_CONFIG.linkedinLabel}</div>
                </div>
              </a>

              <div className="flex items-center gap-4 px-4 pt-2 text-xs text-white/70">
                <MapPin className="w-4 h-4 text-[#C5A47E] shrink-0" />
                <span>{SITE_CONFIG.location}</span>
              </div>
            </div>
          </div>

          {/* Direct Consultation Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-8 sm:p-10 shadow-[0_24px_60px_-20px_rgba(11,30,45,0.12)] border border-[#0B1E2D]/8">
            <h3 className="text-3xl font-semibold text-[#0B1E2D]">Solicitar Consultoria</h3>
            <p className="mt-2 text-sm text-[#1C394C]/75">
              Preencha seus dados e escolha se deseja enviar a solicitação por E-mail ou continuar direto pelo WhatsApp.
            </p>

            <form onSubmit={handleEmailSubmit} className="mt-7 space-y-4">
              {/* Honeypot anti-bot invisível para visitantes humanos */}
              <div aria-hidden="true" className="absolute -left-[9999px] opacity-0 pointer-events-none h-0 w-0 overflow-hidden">
                <label htmlFor="contact-company-website">Website</label>
                <input
                  id="contact-company-website"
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
                    Nome completo *
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome"
                    className="w-full px-4 py-3 rounded-xl border border-[#CCCCCC] focus:border-[#0B1E2D] focus:outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C394C] mb-1.5">
                    WhatsApp / Telefone
                  </label>
                  <input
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
                    E-mail
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder="voce@empresa.com.br"
                    className={`w-full px-4 py-3 rounded-xl border focus:outline-none text-sm ${
                      emailError ? 'border-red-500 focus:border-red-600' : 'border-[#CCCCCC] focus:border-[#0B1E2D]'
                    }`}
                  />
                  {emailError && <p className="mt-1 text-xs text-red-600">{emailError}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C394C] mb-1.5">
                    Tipo de atendimento
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#CCCCCC] focus:border-[#0B1E2D] focus:outline-none text-sm bg-white"
                  >
                    <option>Empresas & Indústrias (CNPJ)</option>
                    <option>Auditoria de Contrato & Revisão de Valores</option>
                    <option>Empreendedor (MEI)</option>
                    <option>Plano Individual</option>
                    <option>Recém-Nascido (RN) / Criança (Infantil)</option>
                    <option>Plano Familiar / Sênior (49+)</option>
                    <option>Odontológico, Seguro de Vida ou Predial</option>
                  </select>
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
                  Como podemos ajudar?
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Conte brevemente se busca plano individual, familiar ou empresarial, número de vidas, operadora atual ou dúvida..."
                  className="w-full px-4 py-3 rounded-xl border border-[#CCCCCC] focus:border-[#0B1E2D] focus:outline-none text-sm resize-none"
                />
              </div>

              {submittedChannel && (
                <div
                  className={`flex items-center gap-2.5 p-3.5 rounded-xl border text-xs sm:text-sm ${
                    feedbackOk
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-amber-50 border-amber-200 text-amber-900'
                  }`}
                >
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${feedbackOk ? 'text-emerald-700' : 'text-amber-700'}`}
                  />
                  <span>{feedbackMsg}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#0B1E2D] hover:bg-[#1C394C] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5A47E]" />
                  Enviar via WhatsApp
                </button>
                <button
                  type="submit"
                  disabled={sending}
                  className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl border border-[#0B1E2D] text-[#0B1E2D] hover:bg-[#EFEFEF] disabled:opacity-50 text-sm font-semibold transition-colors cursor-pointer"
                >
                  {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  {sending ? 'Enviando...' : 'Enviar por E-mail'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
