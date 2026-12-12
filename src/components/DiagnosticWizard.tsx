import { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Baby,
  Building2,
  CheckCircle2,
  Copy,
  Factory,
  Loader2,
  Mail,
  MessageCircle,
  RefreshCcw,
  ShieldCheck,
  User,
  Users,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { submitLeadByEmail } from '../utils/leadSubmit';
import { formatBrazilPhone, isValidBrazilPhone, isValidEmail } from '../utils/formatters';
import { LocationSelector } from './LocationSelector';

type ProfileType =
  | 'Empresas & Indústrias (CNPJ)'
  | 'Empreendedor (MEI)'
  | 'Plano Individual'
  | 'Recém-Nascido (RN) / Criança (Infantil)'
  | 'Família & Sênior (49+)'
  | '';

interface Answers {
  profile: ProfileType;
  hasPlan: string;
  goal: string;
  coverage: string;
  lives: string;
  name: string;
  phone: string;
  email: string;
  uf: string;
  city: string;
  notes: string;
}

const INITIAL_ANSWERS: Answers = {
  profile: '',
  hasPlan: '',
  goal: '',
  coverage: '',
  lives: '',
  name: '',
  phone: '',
  email: '',
  uf: 'DF',
  city: 'Brasília (Plano Piloto)',
  notes: '',
};

const PROFILES: { value: ProfileType; label: string; desc: string; icon: typeof Building2 }[] = [
  {
    value: 'Empresas & Indústrias (CNPJ)',
    label: 'Empresas & Indústrias',
    desc: 'Planos corporativos, revisão de valores, auditoria de contrato e benefícios para equipes.',
    icon: Factory,
  },
  {
    value: 'Empreendedor (MEI)',
    label: 'Empreendedor (MEI)',
    desc: 'Tabelas empresariais com economia real para você, sócios e dependentes.',
    icon: Building2,
  },
  {
    value: 'Plano Individual',
    label: 'Plano Individual',
    desc: 'Planos individuais (1 vida) e coletivos por adesão com as melhores operadoras e administradoras.',
    icon: User,
  },
  {
    value: 'Recém-Nascido (RN) / Criança (Infantil)',
    label: 'Recém-Nascido & Criança',
    desc: 'Estudo caso a caso para bebês (RN) e crianças — incluindo contratação exclusiva para o menor.',
    icon: Baby,
  },
  {
    value: 'Família & Sênior (49+)',
    label: 'Família & Sênior (49+)',
    desc: 'Indicação personalizada para famílias e público 49+ (MedSênior, Best Saúde e nacionais).',
    icon: Users,
  },
];

const HAS_PLAN_OPTIONS = [
  'Sim, já possuo plano e quero revisar valores / auditar contrato',
  'Sim, recebi reajuste alto ou quero trocar aproveitando carência',
  'Não possuo plano atualmente (quero saber qual plano você indica)',
];

const GOAL_OPTIONS = [
  'Revisão de valores e pesquisa de mercado (Auditoria)',
  'Descobrir qual o melhor plano indicado para meu perfil',
  'Avaliar redução ou isenção de carências / portabilidade',
  'Comparar opções de planos Regionais vs. Nacionais',
];

const COVERAGE_OPTIONS = [
  'Regional (foco local com menor mensalidade)',
  'Nacional (atendimento em todo o Brasil)',
  'Quero ajuda para decidir entre Regional e Nacional',
];

const LIVES_OPTIONS = [
  'Apenas 1 vida (Individual)',
  '2 vidas',
  '3 a 9 vidas',
  '10 a 29 vidas',
  '30 a 99 vidas (isenção legal de carência)',
  'Acima de 100 vidas',
];

export function DiagnosticWizard() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Answers>(INITIAL_ANSWERS);
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailFeedback, setEmailFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const formLoadedAtRef = useRef(Date.now());

  const totalSteps = 4;

  const canAdvance = () => {
    if (step === 1) return Boolean(answers.profile);
    if (step === 2) return Boolean(answers.hasPlan);
    if (step === 3) return Boolean(answers.goal && answers.coverage && answers.lives);
    const phoneOk = !answers.phone || isValidBrazilPhone(answers.phone);
    const emailOk = !answers.email || isValidEmail(answers.email);
    return Boolean(answers.name.trim() && answers.uf && answers.city && phoneOk && emailOk);
  };

  const getRecommendation = () => {
    if (answers.lives.includes('30 a 99') || answers.lives.includes('100')) {
      return {
        badge: 'Estratégia Corporativa & Indústrias (30+ Vidas)',
        title: 'Elegível a Isenção de Carência + Pesquisa Multioperadoras',
        summary:
          'Pelas normativas da ANS, contratos a partir de 30 vidas possuem isenção legal de carências. Vamos revisar seu contrato atual (se houver) e montar um comparativo estratégico entre operadoras regionais e nacionais.',
      };
    }
    if (answers.goal.includes('Revisão') || answers.hasPlan.includes('revisar') || answers.hasPlan.includes('reajuste')) {
      return {
        badge: 'Prioridade: Auditoria & Revisão de Valores',
        title: 'Recomendamos iniciar com Revisão do Contrato Atual + Pesquisa de Mercado',
        summary:
          'A partir do seu contrato e fatura atual, avaliamos valores, reajustes e alternativas de mercado para gerar economia real preservando a qualidade da rede.',
      };
    }
    if (answers.profile === 'Empreendedor (MEI)') {
      return {
        badge: 'Estratégia MEI',
        title: 'Curadoria de Tabelas Empresariais para MEI',
        summary:
          'Verificaremos elegibilidade do seu MEI, regras de carência e o melhor equilíbrio entre abrangência regional ou nacional para você e sua família.',
      };
    }
    if (answers.profile === 'Recém-Nascido (RN) / Criança (Infantil)') {
      return {
        badge: 'Atendimento Especializado • Infantil & RN',
        title: 'Análise Consultiva Caso a Caso para Recém-Nascido ou Criança',
        summary:
          'Planos para bebês (RN) e crianças possuem regras específicas de carência, elegibilidade e rede pediátrica. A Gabriella analisará pessoalmente o seu caso para indicar a alternativa mais segura.',
      };
    }
    if (answers.profile === 'Plano Individual') {
      return {
        badge: 'Estratégia Plano Individual',
        title: 'Curadoria de Planos Individuais & Coletivos por Adesão',
        summary:
          'Compararemos opções individuais regulamentadas pela ANS e planos por adesão nas nossas 9 administradoras parceiras para encontrar a melhor rede hospitalar dentro do seu orçamento.',
      };
    }
    return {
      badge: 'Consultoria Personalizada',
      title: 'Indicação Sob Medida entre mais de 25 Parceiros',
      summary:
        'Cruzaremos sua preferência de cobertura (regional x nacional), hospitais de referência e orçamento para indicar a opção mais segura — incluindo alternativas sênior 49+ quando aplicável.',
    };
  };

  const formattedLocation = answers.city ? `${answers.city}/${answers.uf}` : answers.uf;

  const buildSummaryText = () => {
    return [
      `*Origem: Diagnostico Interativo (Portal)*`,
      `Ola Gabriella! Fiz o Diagnostico na Lamounier Beneficios:`,
      `- Nome/Empresa: ${answers.name || 'Nao informado'}`,
      answers.phone ? `- WhatsApp: ${answers.phone}` : '',
      answers.email ? `- E-mail: ${answers.email}` : '',
      `- Cidade/UF: ${formattedLocation}`,
      `- Perfil: ${answers.profile}`,
      `- Situacao: ${answers.hasPlan}`,
      `- Objetivo: ${answers.goal}`,
      `- Abrangencia: ${answers.coverage}`,
      `- Vidas: ${answers.lives}`,
      answers.notes ? `- Obs: ${answers.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCopySummary = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(buildSummaryText()).catch(() => {});
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 4000);
    }
  };

  const recommendation = getRecommendation();

  const handleSendDiagnosticEmail = async () => {
    if (!answers.phone.trim() && !answers.email.trim()) {
      setEmailFeedback({
        ok: false,
        text: 'Volte ao passo anterior e informe um WhatsApp ou e-mail para podermos enviar seu retorno.',
      });
      return;
    }
    setSendingEmail(true);
    setEmailFeedback(null);
    const res = await submitLeadByEmail({
      origin: 'Diagnóstico Interativo',
      subject: `Novo diagnóstico de ${answers.name} (${answers.profile}) — Lamounier Benefícios`,
      name: answers.name,
      email: answers.email || undefined,
      phone: answers.phone || undefined,
      details: {
        'Cidade / UF': formattedLocation,
        Perfil: answers.profile,
        SituacaoAtual: answers.hasPlan,
        Objetivo: answers.goal,
        Abrangencia: answers.coverage,
        Vidas: answers.lives,
        Recomendacao: recommendation.title,
        Observacoes: answers.notes || 'Nenhuma',
      },
      _hp: honeypot,
      _ts: formLoadedAtRef.current,
    });
    setSendingEmail(false);
    setEmailFeedback({ ok: res.ok, text: res.message });
  };

  return (
    <section id="diagnostico" className="relative py-14 bg-[#EFEFEF]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-[0_24px_60px_-20px_rgba(11,30,45,0.14)] border border-[#0B1E2D]/8 overflow-hidden">
          {/* Progress header */}
          <div className="bg-[#0B1E2D] px-6 sm:px-10 py-5 flex items-center justify-between text-white">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#C5A47E]" />
              <span className="text-xs sm:text-sm font-medium tracking-wide uppercase">
                {step <= totalSteps ? `Etapa ${step} de ${totalSteps}` : 'Diagnóstico Concluído'}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4].map((n) => (
                <span
                  key={n}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    step >= n ? 'w-8 bg-[#C5A47E]' : 'w-4 bg-white/20'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-10">
            {step === 1 && (
              <div>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#0B1E2D] mb-2">
                  Para quem você está buscando consultoria?
                </h3>
                <p className="text-sm text-[#1C394C]/75 mb-7">
                  Selecione o perfil que melhor representa sua necessidade hoje.
                </p>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {PROFILES.map((item) => {
                    const Icon = item.icon;
                    const active = answers.profile === item.value;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => setAnswers({ ...answers, profile: item.value })}
                        className={`text-left p-6 rounded-xl border transition-all duration-200 cursor-pointer ${
                          active
                            ? 'border-[#0B1E2D] bg-[#0B1E2D] text-white shadow-lg'
                            : 'border-[#CCCCCC]/70 bg-[#EFEFEF]/35 hover:border-[#1C394C] text-[#0B1E2D]'
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${
                            active ? 'bg-white/12 text-[#C5A47E]' : 'bg-[#0B1E2D]/8 text-[#1C394C]'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="font-semibold text-base mb-1.5">{item.label}</div>
                        <p className={`text-xs leading-relaxed ${active ? 'text-white/75' : 'text-[#1C394C]/75'}`}>
                          {item.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#0B1E2D] mb-2">
                  Qual é a sua situação atual com plano de saúde?
                </h3>
                <p className="text-sm text-[#1C394C]/75 mb-7">
                  Isso define se priorizamos revisão do contrato atual, aproveitamento de carências ou indicação inicial.
                </p>

                <div className="space-y-3">
                  {HAS_PLAN_OPTIONS.map((option) => {
                    const active = answers.hasPlan === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setAnswers({ ...answers, hasPlan: option })}
                        className={`w-full text-left px-5 py-4 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                          active
                            ? 'border-[#0B1E2D] bg-[#0B1E2D] text-white'
                            : 'border-[#CCCCCC]/70 bg-white hover:border-[#1C394C] text-[#0B1E2D]'
                        }`}
                      >
                        <span className="text-sm sm:text-base font-medium">{option}</span>
                        <span
                          className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                            active ? 'border-[#C5A47E] bg-[#C5A47E] text-[#0B1E2D]' : 'border-[#CCCCCC]'
                          }`}
                        >
                          {active && <CheckCircle2 className="w-3.5 h-3.5" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-7">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-[#0B1E2D] mb-2">
                    Qual é a sua prioridade agora?
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3 mt-4">
                    {GOAL_OPTIONS.map((option) => {
                      const active = answers.goal === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setAnswers({ ...answers, goal: option })}
                          className={`text-left px-4 py-3.5 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
                            active
                              ? 'border-[#0B1E2D] bg-[#0B1E2D] text-white'
                              : 'border-[#CCCCCC]/70 bg-[#EFEFEF]/25 hover:border-[#1C394C] text-[#0B1E2D]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#0B1E2D] mb-2.5">
                    Qual abrangência faz mais sentido?
                  </label>
                  <div className="grid sm:grid-cols-3 gap-2.5">
                    {COVERAGE_OPTIONS.map((option) => {
                      const active = answers.coverage === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setAnswers({ ...answers, coverage: option })}
                          className={`text-left px-3.5 py-3 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                            active
                              ? 'bg-[#1C394C] text-white border-[#1C394C]'
                              : 'bg-white text-[#0B1E2D] border-[#CCCCCC] hover:border-[#1C394C]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#0B1E2D] mb-2.5">
                    Quantas vidas (pessoas) farão parte da análise?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {LIVES_OPTIONS.map((option) => {
                      const active = answers.lives === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setAnswers({ ...answers, lives: option })}
                          className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                            active
                              ? 'bg-[#0B1E2D] text-white border-[#0B1E2D]'
                              : 'bg-white text-[#0B1E2D] border-[#CCCCCC] hover:border-[#1C394C]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#0B1E2D] mb-2">
                  Quase pronto! Como podemos te chamar?
                </h3>
                <p className="text-sm text-[#1C394C]/75 mb-6">
                  Seus dados preenchem automaticamente o resumo para a consultoria com a Gabriella.
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C394C] mb-1.5">
                      Seu nome ou empresa *
                    </label>
                    <input
                      type="text"
                      value={answers.name}
                      onChange={(e) => setAnswers({ ...answers, name: e.target.value })}
                      placeholder="Ex.: Carlos / Indústria Exemplo"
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
                      value={answers.phone}
                      onChange={(e) => setAnswers({ ...answers, phone: formatBrazilPhone(e.target.value) })}
                      placeholder="(61) 99999-9999"
                      className="w-full px-4 py-3 rounded-xl border border-[#CCCCCC] focus:border-[#0B1E2D] focus:outline-none text-sm"
                    />
                    {answers.phone && !isValidBrazilPhone(answers.phone) && (
                      <p className="mt-1 text-xs text-red-600">Informe DDD + número (10 ou 11 dígitos).</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C394C] mb-1.5">
                      E-mail para retorno
                    </label>
                    <input
                      type="email"
                      value={answers.email}
                      onChange={(e) => setAnswers({ ...answers, email: e.target.value })}
                      placeholder="voce@empresa.com.br"
                      className="w-full px-4 py-3 rounded-xl border border-[#CCCCCC] focus:border-[#0B1E2D] focus:outline-none text-sm"
                    />
                    {answers.email && !isValidEmail(answers.email) && (
                      <p className="mt-1 text-xs text-red-600">Informe um e-mail válido (ex.: nome@empresa.com.br).</p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <div aria-hidden="true" className="absolute -left-[9999px] opacity-0 pointer-events-none h-0 w-0 overflow-hidden">
                      <label htmlFor="diag-company-website">Website</label>
                      <input
                        id="diag-company-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>
                    <LocationSelector
                      uf={answers.uf}
                      city={answers.city}
                      onChange={(uf, city) => setAnswers((prev) => ({ ...prev, uf, city }))}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C394C] mb-1.5">
                      Operadora atual, hospitais preferidos ou observação (opcional)
                    </label>
                    <textarea
                      rows={3}
                      value={answers.notes}
                      onChange={(e) => setAnswers({ ...answers, notes: e.target.value })}
                      placeholder="Ex.: Hoje temos contrato empresarial com reajuste recente, ou queremos entender carência..."
                      className="w-full px-4 py-3 rounded-xl border border-[#CCCCCC] focus:border-[#0B1E2D] focus:outline-none text-sm resize-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-6">
                <div className="p-6 sm:p-7 rounded-2xl bg-[#0B1E2D] text-white">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#C5A47E]/20 text-[#C5A47E] text-xs font-semibold tracking-wider uppercase mb-3">
                    {recommendation.badge}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-semibold leading-snug">
                    {recommendation.title}
                  </h3>
                  <p className="mt-3 text-sm text-white/80 leading-relaxed">{recommendation.summary}</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm bg-[#EFEFEF]/60 p-5 rounded-xl border border-[#CCCCCC]/50">
                  <div>
                    <span className="text-[#1C394C]/70">Perfil:</span>{' '}
                    <strong className="text-[#0B1E2D]">{answers.profile}</strong>
                  </div>
                  <div>
                    <span className="text-[#1C394C]/70">Vidas:</span>{' '}
                    <strong className="text-[#0B1E2D]">{answers.lives}</strong>
                  </div>
                  <div>
                    <span className="text-[#1C394C]/70">Abrangência:</span>{' '}
                    <strong className="text-[#0B1E2D]">{answers.coverage}</strong>
                  </div>
                  <div>
                    <span className="text-[#1C394C]/70">Objetivo:</span>{' '}
                    <strong className="text-[#0B1E2D]">{answers.goal}</strong>
                  </div>
                </div>

                {emailFeedback && (
                  <div
                    className={`flex items-center gap-2.5 p-3.5 rounded-xl border text-xs sm:text-sm ${
                      emailFeedback.ok
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-amber-50 border-amber-200 text-amber-900'
                    }`}
                  >
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 ${
                        emailFeedback.ok ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    />
                    <span>{emailFeedback.text}</span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={buildWhatsAppUrl(buildSummaryText())}
                    target="_blank"
                    rel="noreferrer"
                    onClick={handleCopySummary}
                    className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#0B1E2D] hover:bg-[#1C394C] text-white font-semibold text-sm transition-colors shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C5A47E]" />
                    Enviar Diagnóstico no WhatsApp
                  </a>
                  <button
                    type="button"
                    disabled={sendingEmail}
                    onClick={handleSendDiagnosticEmail}
                    className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl border border-[#0B1E2D] text-[#0B1E2D] hover:bg-[#EFEFEF] disabled:opacity-50 font-semibold text-sm transition-colors cursor-pointer"
                  >
                    {sendingEmail ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />}
                    {sendingEmail ? 'Enviando...' : 'Solicitar Retorno por E-mail'}
                  </button>
                </div>

                {copiedSummary && (
                  <p className="text-center text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg py-2 px-3">
                    Resumo copiado automaticamente! Se o WhatsApp abrir em branco, basta colar (Ctrl+V / Cmd+V).
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-center gap-5 pt-2">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1C394C]/70 hover:text-[#0B1E2D] cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Copiar resumo
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers(INITIAL_ANSWERS);
                      setEmailFeedback(null);
                      setCopiedSummary(false);
                      setStep(1);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1C394C]/70 hover:text-[#0B1E2D] cursor-pointer"
                  >
                    <RefreshCcw className="w-3.5 h-3.5" />
                    Refazer diagnóstico
                  </button>
                </div>
              </div>
            )}

            {/* Navigation Footer */}
            {step <= totalSteps && (
              <div className="mt-8 pt-6 border-t border-[#EFEFEF] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  disabled={step === 1}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#1C394C] disabled:opacity-30 hover:text-[#0B1E2D] cursor-pointer disabled:cursor-not-allowed"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Voltar
                </button>

                <button
                  type="button"
                  disabled={!canAdvance()}
                  onClick={() => setStep((s) => s + 1)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B1E2D] hover:bg-[#1C394C] text-white text-sm font-semibold disabled:opacity-35 transition-all cursor-pointer disabled:cursor-not-allowed"
                >
                  {step === totalSteps ? 'Ver Recomendação' : 'Continuar'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
