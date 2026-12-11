import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, HeartHandshake, UserCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export function AboutPage() {
  return (
    <div>
      {/* Header Banner */}
      <section className="relative bg-[#0B1E2D] text-white py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 subtle-grid pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C5A47E]">
            Sobre a Consultora
          </span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-semibold leading-tight">
            {SITE_CONFIG.consultantName}
          </h1>
          <p className="mt-4 text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed">
            Consultoria exclusiva, transparente e técnica em seguros e saúde suplementar — conectando empresas, indústrias, MEIs, planos individuais e famílias às melhores decisões de cobertura e custo.
          </p>
        </div>
      </section>

      {/* Main Bio */}
      <section className="py-16 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#0B1E2D]/10">
                <img
                  src="/images/gabriella-notebook.jpeg"
                  alt="Gabriella Lamounier em consultoria"
                  className="w-full h-auto object-cover"
                />
              </div>

              {SITE_CONFIG.partnerBrokerage.show && (
                <div className="mt-5 p-5 rounded-xl bg-white border border-[#0B1E2D]/10 flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="px-4 py-2.5 rounded-lg bg-[#f8f9fa] border border-[#0B1E2D]/8 flex items-center justify-center shrink-0">
                    <img
                      src="/brand/top1000-color.png"
                      alt="TOP1000 Corretora"
                      className="h-7 w-auto object-contain"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#0B1E2D]">
                      Estrutura & Retaguarda — {SITE_CONFIG.partnerBrokerage.name}
                    </div>
                    <p className="text-xs text-[#1C394C]/80 mt-1 leading-relaxed">
                      {SITE_CONFIG.partnerBrokerage.description}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-6">
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#0B1E2D] leading-tight">
                Gestão comercial aliada ao cuidado humano
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#1C394C]/85 leading-relaxed">
                Formada em <strong>Processos Gerenciais com foco em Gestão Comercial</strong>, atuo há <strong>6 anos</strong> no ramo de seguros e saúde suplementar, atendendo <strong>empresas, indústrias, MEIs, planos individuais e famílias</strong>, cuidando direta e indiretamente de centenas de vidas em âmbito regional e nacional.
              </p>
              <p className="mt-4 text-sm sm:text-base text-[#1C394C]/85 leading-relaxed">
                Minha missão é entregar, através de uma consultoria exclusiva e transparente, o melhor custo-benefício e qualidade real no atendimento para empresas, colaboradores, titulares de planos individuais e famílias — acompanhando cada etapa muito além da assinatura do contrato.
              </p>

              {/* Methodology 3 pillars */}
              <div className="mt-8 grid sm:grid-cols-3 gap-4">
                {[
                  {
                    icon: Compass,
                    title: 'Diagnóstico Real',
                    desc: 'Levantamento de perfil, rede e orçamento antes de qualquer proposta.',
                  },
                  {
                    icon: UserCheck,
                    title: 'Imparcialidade',
                    desc: 'Comparação clara entre operadoras sem letras miúdas.',
                  },
                  {
                    icon: HeartHandshake,
                    title: 'Pós-Venda Ativo',
                    desc: 'Acompanhamento de reajustes, auditorias e suporte no uso diário.',
                  },
                ].map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="p-4 rounded-xl bg-white border border-[#0B1E2D]/8"
                    >
                      <Icon className="w-5 h-5 text-[#1C394C] mb-2.5" />
                      <div className="text-sm font-semibold text-[#0B1E2D]">{pillar.title}</div>
                      <p className="text-xs text-[#1C394C]/75 mt-1 leading-relaxed">{pillar.desc}</p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 flex items-center justify-between pt-6 border-t border-[#CCCCCC]/70">
                <div>
                  <div
                    className="text-4xl text-[#0B1E2D]"
                    style={{ fontFamily: 'var(--font-script)' }}
                  >
                    Gabriella Lamounier
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#1C394C]/70">
                    Consultora de Planos de Saúde & Seguros
                  </div>
                </div>
                <img
                  src="/brand/monogram-dark.svg"
                  alt="Monograma GL"
                  className="h-12 w-auto opacity-85"
                />
              </div>
            </div>
          </div>

          {/* Direct Consultation CTA */}
          <div className="mt-16 p-8 sm:p-10 rounded-2xl bg-[#0B1E2D] text-white border border-[#0B1E2D]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C5A47E]">
                  <CheckCircle2 className="w-4 h-4" />
                  Consultoria Personalizada
                </span>
                <h3 className="mt-1.5 text-2xl sm:text-3xl font-semibold text-white">
                  Quer uma análise imparcial para você, sua família ou sua empresa?
                </h3>
                <p className="text-xs sm:text-sm text-white/75 mt-1.5 max-w-2xl">
                  Atendimento regional e nacional para empresas, indústrias, MEIs, planos individuais e familiares — do diagnóstico inicial ao acompanhamento de reajustes e pós-venda.
                </p>
              </div>
              <Link
                to="/diagnostico"
                className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C5A47E] hover:bg-[#b5936b] text-[#0B1E2D] text-xs sm:text-sm font-bold transition-colors"
              >
                Fazer Diagnóstico Gratuito
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
