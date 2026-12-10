import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, ShieldCheck, Users } from 'lucide-react';
import {
  ADMINISTRATORS,
  DENTAL_OPERATORS,
  OPERATORS,
  SERVICES_PF,
  SERVICES_PJ,
  buildWhatsAppUrl,
} from '../data/siteConfig';

export function ServicesPage() {
  const [serviceTab, setServiceTab] = useState<'pj' | 'pf'>('pj');
  const activeServices = serviceTab === 'pj' ? SERVICES_PJ : SERVICES_PF;

  return (
    <div>
      {/* Page Banner */}
      <section className="relative bg-[#0B1E2D] text-white py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 subtle-grid pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C5A47E]">
            Soluções Consultivas
          </span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-semibold leading-tight max-w-3xl">
            Soluções sob medida para empresas, indústrias, MEIs, planos individuais e famílias
          </h1>
          <p className="mt-4 text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed">
            Mais do que intermediação de vendas: entregamos estudo imparcial entre operadoras, auditoria de contratos e acompanhamento contínuo de pós-venda.
          </p>
        </div>
      </section>

      {/* Services Tabs */}
      <section className="py-16 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div className="inline-flex p-1.5 rounded-xl bg-[#EFEFEF] border border-[#CCCCCC]/60 self-start">
              <button
                type="button"
                onClick={() => setServiceTab('pj')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  serviceTab === 'pj'
                    ? 'bg-[#0B1E2D] text-white shadow-sm'
                    : 'text-[#1C394C] hover:text-[#0B1E2D]'
                }`}
              >
                <Building2 className="w-4 h-4" />
                Empresas, Indústrias & MEI
              </button>
              <button
                type="button"
                onClick={() => setServiceTab('pf')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  serviceTab === 'pf'
                    ? 'bg-[#0B1E2D] text-white shadow-sm'
                    : 'text-[#1C394C] hover:text-[#0B1E2D]'
                }`}
              >
                <Users className="w-4 h-4" />
                Individual, Família & Sênior (49+)
              </button>
            </div>

            <Link
              to="/diagnostico"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0B1E2D] hover:text-[#1C394C]"
            >
              Não sabe por onde começar? Faça o Diagnóstico Interativo
              <ArrowRight className="w-4 h-4 text-[#C5A47E]" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {activeServices.map((srv, idx) => (
              <div
                key={srv.title}
                className="bg-white rounded-2xl p-8 border border-[#0B1E2D]/8 hover:border-[#1C394C]/35 hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-[#EFEFEF] text-[#1C394C] text-[11px] font-semibold uppercase tracking-wider">
                      {srv.tag}
                    </span>
                    <span className="font-editorial text-2xl font-semibold text-[#CCCCCC]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-semibold text-[#0B1E2D]">
                    {srv.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#1C394C]/80 leading-relaxed">
                    {srv.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#EFEFEF]">
                  <a
                    href={buildWhatsAppUrl(
                      `*Origem: Pagina Servicos (${serviceTab === 'pj' ? 'Empresas, Industrias e MEI' : 'Individual, Familia e Senior'})*\nOla Gabriella! Gostaria de solicitar um estudo sobre: ${srv.title}.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1E2D] hover:text-[#1C394C]"
                  >
                    Solicitar estudo deste serviço
                    <ArrowRight className="w-3.5 h-3.5 text-[#C5A47E]" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Operators Showcase */}
      <section className="py-16 bg-white border-t border-[#0B1E2D]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-[#1C394C]">
              <ShieldCheck className="w-4 h-4 text-[#C5A47E]" />
              Operadoras Parceiras
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-[#0B1E2D]">
              Estudo comparativo entre as principais operadoras do mercado
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {OPERATORS.map((op) => (
              <div
                key={op.name}
                className="p-6 rounded-2xl bg-white border border-[#0B1E2D]/10 hover:border-[#C5A47E] hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-[#EFEFEF]">
                    <div className="h-10 flex items-center">
                      <img
                        src={op.logo}
                        alt={op.name}
                        className={`${op.logoClass} max-w-[136px] w-auto object-contain`}
                      />
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#0B1E2D]/8 text-[#1C394C] shrink-0">
                      {op.scope}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#0B1E2D]">{op.name}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#1C394C]/80 leading-relaxed">
                    {op.highlight}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Administradoras de Benefícios */}
          <div className="mt-16 pt-12 border-t border-[#EFEFEF]">
            <div className="max-w-2xl mb-7">
              <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#1C394C]">
                Planos Coletivos por Adesão
              </span>
              <h3 className="mt-1.5 text-2xl sm:text-3xl font-semibold text-[#0B1E2D]">
                Administradoras de Benefícios Parceiras
              </h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3">
              {ADMINISTRATORS.map((adm) => (
                <div
                  key={adm.name}
                  title={adm.name}
                  className="h-[72px] px-3 rounded-xl bg-[#f8f9fa] border border-[#0B1E2D]/10 flex items-center justify-center"
                >
                  <img
                    src={adm.logo}
                    alt={adm.name}
                    className={`${adm.logoClass} max-w-[110px] w-auto object-contain`}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Planos Odontológicos */}
          <div className="mt-12 pt-10 border-t border-[#EFEFEF] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#1C394C]">
                Saúde Bucal
              </span>
              <h3 className="mt-1 text-2xl font-semibold text-[#0B1E2D]">
                Planos Odontológicos Parceiros
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {DENTAL_OPERATORS.map((dental) => (
                <div
                  key={dental.name}
                  title={dental.name}
                  className="h-[68px] px-6 rounded-xl bg-[#f8f9fa] border border-[#0B1E2D]/10 flex items-center justify-center"
                >
                  <img
                    src={dental.logo}
                    alt={dental.name}
                    className={`${dental.logoClass} max-w-[130px] w-auto object-contain`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
