import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Baby,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  FileSearch,
  MessageCircle,
  Newspaper,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ARTICLES,
  type Article,
  OPERATORS,
  PROMO_POPUP,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '../data/siteConfig';
import { QuickContactCard } from '../components/QuickContactCard';

export function HomePage() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [quickPlanType, setQuickPlanType] = useState<string | undefined>(undefined);
  const [quickTrigger, setQuickTrigger] = useState(0);
  const featuredNews = (PROMO_POPUP.active
    ? ARTICLES.filter((a) => a.id !== PROMO_POPUP.articleId)
    : ARTICLES
  ).slice(0, 3);
  const homeOperators = OPERATORS.filter((op) => op.featuredOnHome);

  const handleSelectInfantLead = () => {
    setQuickPlanType('Recém-Nascido (RN) / Criança (Infantil)');
    setQuickTrigger((n) => n + 1);
    const el = document.getElementById('solicitar-consultoria');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#0B1E2D] text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 subtle-grid pointer-events-none" />
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#1C394C]/45 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-[#C5A47E]/8 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/8 border border-white/15 text-xs font-medium tracking-wider uppercase text-[#C5A47E] mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                {SITE_CONFIG.portalBrand} • Empresas, MEIs, Individuais & Famílias
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight">
                Consultoria estratégica em{' '}
                <span className="italic font-normal text-[#C5A47E]">planos de saúde</span>{' '}
                e auditoria de contratos.
              </h1>

              <p className="mt-6 text-sm sm:text-base text-white/78 max-w-2xl leading-relaxed">
                Atendimento regional e nacional para <strong className="text-white">empresas, indústrias, MEIs, planos individuais, infantis (RN) e famílias</strong> — com revisão técnica de valores do contrato atual, pesquisa de mercado e orientação segura sobre reajustes e normativas da ANS.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
                <Link
                  to="/diagnostico"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#C5A47E] hover:bg-[#b5936b] text-[#0B1E2D] font-bold text-sm transition-all shadow-lg"
                >
                  Fazer Diagnóstico Gratuito
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/auditoria"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white/8 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition-all"
                >
                  <FileSearch className="w-4 h-4 text-[#C5A47E]" />
                  Auditoria de Contratos PJ
                </Link>
              </div>

              <div className="mt-10 pt-7 border-t border-white/12 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl">
                <div>
                  <div className="font-editorial text-3xl sm:text-4xl font-semibold text-white">
                    {SITE_CONFIG.experienceYears}
                  </div>
                  <div className="text-[11px] sm:text-xs text-white/65 mt-1">
                    Em seguros e saúde suplementar
                  </div>
                </div>
                <div>
                  <div className="font-editorial text-3xl sm:text-4xl font-semibold text-white">
                    +25 Parceiros
                  </div>
                  <div className="text-[11px] sm:text-xs text-white/65 mt-1">
                    Operadoras, administradoras e odonto
                  </div>
                </div>
                <div>
                  <div className="font-editorial text-3xl sm:text-4xl font-semibold text-[#C5A47E]">
                    360°
                  </div>
                  <div className="text-[11px] sm:text-xs text-white/65 mt-1">
                    Consultoria, auditoria e pós-venda
                  </div>
                </div>
              </div>
            </div>

            {/* Portrait Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-sm lg:max-w-md">
                <div className="absolute -inset-3 rounded-3xl border border-[#C5A47E]/30 pointer-events-none" />
                <div className="relative rounded-2xl overflow-hidden bg-[#1C394C] shadow-2xl aspect-[4/5]">
                  <img
                    src="/images/gabriella-retrato.jpg"
                    alt="Gabriella Lamounier - Consultora de Planos de Saúde"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1E2D] via-[#0B1E2D]/70 to-transparent p-6 pt-16">
                    <div className="font-editorial text-2xl font-semibold text-white">
                      {SITE_CONFIG.consultantName}
                    </div>
                    <div className="text-xs text-[#C5A47E] tracking-wide uppercase mt-0.5">
                      Consultoria Empresarial, Individual & Familiar
                    </div>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-3 absolute -left-8 top-8 bg-white text-[#0B1E2D] px-4 py-3 rounded-xl shadow-xl border border-[#EFEFEF]">
                  <div className="w-9 h-9 rounded-full bg-[#0B1E2D] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4 text-[#C5A47E]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold">Atendimento Humanizado</div>
                    <div className="text-[11px] text-[#1C394C]/75">Do diagnóstico ao pós-venda</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OPERATORS BAR */}
      <section className="bg-white border-b border-[#0B1E2D]/8 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <span className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#1C394C]/70">
              Operadoras, Seguradoras & Administradoras Parceiras
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
            {homeOperators.map((op) => (
              <Link
                key={op.name}
                to="/servicos"
                title={`${op.name} — ${op.scope}`}
                className="group h-[74px] px-4 rounded-xl bg-white hover:bg-[#f8f9fa] border border-[#0B1E2D]/10 hover:border-[#C5A47E] shadow-[0_2px_10px_rgba(11,30,45,0.04)] hover:shadow-md flex items-center justify-center transition-all duration-200"
              >
                <img
                  src={op.logo}
                  alt={op.name}
                  className={`${op.logoClass} max-w-[122px] w-auto object-contain transition-transform duration-200 group-hover:scale-105`}
                />
              </Link>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link
              to="/servicos"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#1C394C] hover:text-[#0B1E2D]"
            >
              Ver portfólio completo (15 operadoras, 9 administradoras e planos odontológicos)
              <ArrowRight className="w-3.5 h-3.5 text-[#C5A47E]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2.5 ACTIVE CAMPAIGN HIGHLIGHT BANNER */}
      {PROMO_POPUP.active && (
        <section className="py-12 bg-[#f8f9fa] border-b border-[#0B1E2D]/8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl border border-[#C5A47E]/45 shadow-[0_18px_45px_-20px_rgba(11,30,45,0.18)] overflow-hidden grid lg:grid-cols-12 items-center">
              <Link
                to={PROMO_POPUP.secondaryRoute}
                className="lg:col-span-4 bg-[#0B1E2D] p-4 sm:p-5 h-full flex items-center justify-center overflow-hidden"
              >
                <img
                  src={PROMO_POPUP.image}
                  alt={PROMO_POPUP.alt}
                  className="w-full max-w-[320px] lg:max-w-full max-h-[460px] object-contain rounded-xl shadow-lg transition-transform duration-300 hover:scale-[1.015]"
                />
              </Link>

              <div className="lg:col-span-8 p-7 sm:p-10">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B1E2D] text-[#C5A47E] text-[11px] font-bold uppercase tracking-widest">
                  <Sparkles className="w-3.5 h-3.5" />
                  {PROMO_POPUP.badge}
                </span>

                <h2 className="mt-4 text-3xl sm:text-4xl font-semibold text-[#0B1E2D] leading-tight">
                  {PROMO_POPUP.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#1C394C]/80 leading-relaxed">
                  {PROMO_POPUP.subtitle}
                </p>

                <ul className="mt-5 grid sm:grid-cols-2 gap-2.5">
                  {PROMO_POPUP.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#0B1E2D]/85">
                      <CheckCircle2 className="w-4 h-4 text-[#C5A47E] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      'Origem: Banner Campanha Home - Ola Gabriella! Vi a campanha de Planos de Saude em destaque na pagina inicial e gostaria de uma cotacao.'
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B1E2D] hover:bg-[#1C394C] text-white text-sm font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C5A47E]" />
                    {PROMO_POPUP.ctaLabel}
                  </a>
                  <Link
                    to={PROMO_POPUP.secondaryRoute}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[#0B1E2D]/20 hover:border-[#0B1E2D] text-[#0B1E2D] text-sm font-semibold transition-colors"
                  >
                    <BookOpen className="w-4 h-4 text-[#1C394C]" />
                    {PROMO_POPUP.secondaryLabel}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2.55 INFANT & NEWBORN (RN) HIGHLIGHT */}
      <section className="py-12 bg-white border-b border-[#0B1E2D]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden border border-[#0B1E2D]/12 bg-[#f8f9fa] shadow-[0_18px_45px_-22px_rgba(11,30,45,0.16)] grid lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative bg-[#0B1E2D] min-h-[260px] lg:min-h-full overflow-hidden">
              <img
                src="/images/infantil-rn.jpg"
                alt="Mãe sorrindo com bebê no colo — Planos de saúde para recém-nascidos e crianças"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E2D]/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 text-white">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B1E2D]/85 backdrop-blur-sm border border-white/15 text-[11px] font-semibold text-[#C5A47E]">
                  <Baby className="w-3.5 h-3.5" />
                  0 a 18 anos • Atendimento Caso a Caso
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-[#1C394C]">
                <Baby className="w-4 h-4 text-[#C5A47E]" />
                Planos para Recém-Nascidos (RN) & Crianças
              </span>

              <h2 className="mt-2.5 text-3xl sm:text-4xl font-semibold text-[#0B1E2D] leading-tight">
                Procurando plano de saúde apenas para seu bebê ou filho(a)?
              </h2>

              <p className="mt-3 text-sm sm:text-base text-[#1C394C]/80 leading-relaxed">
                A contratação para <strong className="text-[#0B1E2D]">recém-nascidos (RN) e crianças</strong> exige atenção redobrada com regras de aceitação, prazos de carência, pronto-socorro pediátrico e valores. A Gabriella analisa o seu caso pessoalmente para indicar o caminho mais seguro.
              </p>

              <div className="mt-5 grid sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#0B1E2D]/85">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A47E] shrink-0 mt-0.5" />
                  <span>Análise caso a caso para contratação exclusiva para a criança</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A47E] shrink-0 mt-0.5" />
                  <span>Orientação sobre carências, prazo de RN e rede pediátrica 24h</span>
                </div>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleSelectInfantLead}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B1E2D] hover:bg-[#1C394C] text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  Solicitar Estudo Infantil / RN
                  <ArrowRight className="w-4 h-4 text-[#C5A47E]" />
                </button>
                <a
                  href={buildWhatsAppUrl(
                    '*Origem: Destaque Home - Plano Infantil / RN*\nOla Gabriella! Estou procurando plano de saude para recem-nascido (RN) ou crianca e gostaria de uma analise do meu caso.'
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[#0B1E2D]/20 hover:border-[#0B1E2D] bg-white text-[#0B1E2D] text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#1C394C]" />
                  Tirar dúvida no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2.6 QUICK CONSULTATION FORM DIRECTLY ON HOME */}
      <QuickContactCard preselectedPlanType={quickPlanType} selectionTrigger={quickTrigger} />

      {/* 3. TWO FEATURED INTERACTIVE TOOLS (SHORTCUTS) */}
      <section className="py-16 bg-[#EFEFEF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
            <div>
              <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#1C394C]">
                Ferramentas Interativas do Portal
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-[#0B1E2D]">
                Comece pelo caminho mais útil para você agora
              </h2>
            </div>
            <Link
              to="/servicos"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0B1E2D] hover:text-[#1C394C]"
            >
              Ver todos os serviços
              <ArrowRight className="w-4 h-4 text-[#C5A47E]" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Tool 1 Card */}
            <Link
              to="/diagnostico"
              className="group bg-white rounded-2xl p-8 border border-[#0B1E2D]/10 hover:border-[#0B1E2D] hover:shadow-2xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#0B1E2D] text-[#C5A47E] flex items-center justify-center mb-5">
                  <Compass className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#1C394C]/70">
                  1 minuto • Empresas, MEI, Individual e Família
                </span>
                <h3 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#0B1E2D] group-hover:text-[#1C394C]">
                  Diagnóstico Interativo de Perfil
                </h3>
                <p className="mt-3 text-sm text-[#1C394C]/80 leading-relaxed">
                  Responda 4 perguntas rápidas, receba uma orientação estratégica imediata e encaminhe seu perfil pronto para atendimento no WhatsApp ou e-mail.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-[#EFEFEF] flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#0B1E2D]">
                <span>Iniciar Diagnóstico</span>
                <ArrowRight className="w-4 h-4 text-[#C5A47E] transition-transform group-hover:translate-x-1" />
              </div>
            </Link>

            {/* Tool 2 Card */}
            <Link
              to="/auditoria"
              className="group bg-[#0B1E2D] text-white rounded-2xl p-8 border border-[#0B1E2D] hover:shadow-2xl transition-all flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute inset-0 subtle-grid opacity-50 pointer-events-none" />
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-[#C5A47E]/20 text-[#C5A47E] flex items-center justify-center mb-5">
                  <FileSearch className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#C5A47E]">
                  Exclusivo para Empresas & RH
                </span>
                <h3 className="mt-2 text-2xl sm:text-3xl font-semibold text-white">
                  Termômetro de Auditoria de Contrato
                </h3>
                <p className="mt-3 text-sm text-white/75 leading-relaxed">
                  Descubra se o plano da sua empresa está sofrendo reajustes acima do ideal ou pagando por rede subutilizada — e solicite uma auditoria técnica.
                </p>
              </div>
              <div className="relative mt-6 pt-5 border-t border-white/12 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#C5A47E]">
                <span>Testar Saúde do Contrato</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. NEWS & TIPS HIGHLIGHTS */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-[#1C394C]">
                <Newspaper className="w-4 h-4 text-[#C5A47E]" />
                Radar da Saúde Suplementar
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-[#0B1E2D]">
                Notícias & Dicas em destaque
              </h2>
            </div>

            <Link
              to="/noticias"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#0B1E2D]/15 hover:border-[#0B1E2D] text-xs font-semibold text-[#0B1E2D] transition-colors self-start md:self-auto"
            >
              Ver todas as notícias e dicas
              <ArrowRight className="w-3.5 h-3.5 text-[#C5A47E]" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredNews.map((article) => (
              <article
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                className="group rounded-2xl bg-[#f8f9fa] hover:bg-white border border-[#0B1E2D]/8 hover:border-[#1C394C]/40 hover:shadow-xl transition-all overflow-hidden flex flex-col cursor-pointer"
              >
                <div className="relative aspect-[16/9] w-full bg-[#0B1E2D] overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                      article.imageFit === 'contain' ? 'object-contain p-2' : 'object-cover object-center'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E2D]/55 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0B1E2D]/85 backdrop-blur-sm text-[#C5A47E] text-[11px] font-semibold border border-white/10">
                    {article.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] mb-3">
                      <a
                        href={article.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        title={`Abrir fonte oficial: ${article.sourceDetail}`}
                        className="inline-flex items-center gap-1 text-[#1C394C] hover:text-[#0B1E2D] font-semibold hover:underline truncate"
                      >
                        <ExternalLink className="w-3 h-3 text-[#C5A47E] shrink-0" />
                        <span className="truncate">Fonte: {article.sourceName}</span>
                      </a>
                      <span className="inline-flex items-center gap-1 text-[#1C394C]/65 shrink-0">
                        <Clock className="w-3 h-3" />
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-[#0B1E2D] leading-snug group-hover:underline decoration-[#C5A47E] underline-offset-4">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-[#1C394C]/75 leading-relaxed line-clamp-3">
                      {article.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#0B1E2D]/8 flex items-center justify-between text-xs font-semibold text-[#0B1E2D]">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#C5A47E]" />
                      Ler agora
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#C5A47E]" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. COMPACT CTA STRIP */}
      <section className="py-14 bg-[#1C394C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl font-semibold">
              Quer conversar sobre seu plano individual, familiar ou empresarial?
            </h2>
            <p className="mt-2 text-sm text-white/80">
              Atendimento consultivo direto com a Gabriella Lamounier por WhatsApp ou e-mail.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full sm:w-auto">
            <a
              href={buildWhatsAppUrl('Olá Gabriella! Vim pela página inicial do portal e gostaria de uma consultoria.')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#C5A47E] hover:bg-[#b5936b] text-[#0B1E2D] text-sm font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chamar no WhatsApp
            </a>
            <Link
              to="/contato"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold transition-colors"
            >
              Ir para Contato
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Reader Modal for Home Highlights */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1E2D]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#CCCCCC]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-[#0B1E2D] text-white px-6 sm:px-8 py-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-xs">
                <span className="px-2.5 py-1 rounded-full bg-[#C5A47E]/20 text-[#C5A47E] font-semibold">
                  {selectedArticle.category}
                </span>
                <span className="text-white/70">{selectedArticle.readTime}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Fechar artigo"
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#0B1E2D] w-full overflow-hidden flex items-center justify-center">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className={
                  selectedArticle.imageFit === 'contain'
                    ? 'w-full max-h-[380px] object-contain p-3'
                    : 'w-full aspect-[16/9] max-h-[320px] object-cover object-center'
                }
              />
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="text-3xl font-semibold text-[#0B1E2D] leading-tight">
                {selectedArticle.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#1C394C]/80 font-medium">
                {selectedArticle.subtitle}
              </p>

              <div className="mt-6 p-5 rounded-xl bg-[#EFEFEF]/75 border border-[#CCCCCC]/60">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0B1E2D] mb-3">
                  Pontos-chave desta análise
                </div>
                <ul className="space-y-2">
                  {selectedArticle.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1C394C]">
                      <CheckCircle2 className="w-4 h-4 text-[#1C394C] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-4 text-sm sm:text-base text-[#0B1E2D]/85 leading-relaxed">
                {selectedArticle.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 p-4 rounded-xl bg-[#f8f9fa] border border-[#0B1E2D]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#1C394C]/65">
                    Fonte & Referência Oficial
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-[#0B1E2D] mt-0.5">
                    {selectedArticle.sourceDetail}
                  </div>
                </div>
                <a
                  href={selectedArticle.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-[#0B1E2D] text-[#0B1E2D] hover:text-white border border-[#0B1E2D]/15 text-xs font-semibold transition-colors shrink-0 self-start sm:self-center"
                >
                  Acessar fonte
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="mt-8 pt-6 border-t border-[#EFEFEF] flex flex-col sm:flex-row items-center justify-between gap-4">
                <Link
                  to="/noticias"
                  onClick={() => setSelectedArticle(null)}
                  className="text-xs font-semibold text-[#1C394C] hover:text-[#0B1E2D] underline"
                >
                  Ver todas as matérias no portal
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    `Olá Gabriella! Li o artigo "${selectedArticle.title}" no seu portal e gostaria de conversar sobre ${selectedArticle.whatsappTopic}.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0B1E2D] hover:bg-[#1C394C] text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5A47E]" />
                  {selectedArticle.ctaText}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
