import { FileSpreadsheet, Scale, SearchCheck } from 'lucide-react';
import { ContractAuditCheckup } from '../components/ContractAuditCheckup';

export function AuditPage() {
  return (
    <div>
      {/* How Audit Works Strip */}
      <section className="bg-[#f8f9fa] border-b border-[#0B1E2D]/8 py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#1C394C]">
              Metodologia Lamounier Benefícios
            </span>
            <h1 className="mt-2 text-4xl sm:text-5xl font-semibold text-[#0B1E2D] leading-tight">
              Como funciona a Auditoria de Contrato na prática
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#1C394C]/80">
              Ideal para empresas, indústrias e MEIs — e também para titulares de planos individuais ou familiares que desejam revisar valores, reajustes e competitividade frente ao mercado.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                step: '01',
                icon: FileSpreadsheet,
                title: 'Análise do Contrato Atual',
                desc: 'Você compartilha a apólice/fatura atual e o perfil de vidas. Revisamos valores por faixa, coparticipação, abrangência e histórico de reajuste.',
              },
              {
                step: '02',
                icon: SearchCheck,
                title: 'Pesquisa de Mercado Completa',
                desc: 'Mapeamos alternativas equivalentes ou superiores entre operadoras regionais e nacionais (Amil, Bradesco, SulAmérica, Porto, Hapvida, Quallity, Unity e linha Sênior).',
              },
              {
                step: '03',
                icon: Scale,
                title: 'Plano de Ação & Economia',
                desc: 'Apresentamos um comparativo claro para renegociar o reajuste na operadora atual ou realizar uma migração planejada com segurança de carências.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-white rounded-2xl p-6 border border-[#0B1E2D]/8 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#0B1E2D] text-[#C5A47E] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-editorial text-3xl font-semibold text-[#CCCCCC]">
                      {item.step}
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold text-[#0B1E2D]">{item.title}</h2>
                  <p className="mt-2 text-xs sm:text-sm text-[#1C394C]/80 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ContractAuditCheckup />
    </div>
  );
}
