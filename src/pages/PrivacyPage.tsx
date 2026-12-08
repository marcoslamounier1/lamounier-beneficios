import { ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export function PrivacyPage() {
  return (
    <div>
      <section className="relative bg-[#0B1E2D] text-white py-14 sm:py-16 overflow-hidden">
        <div className="absolute inset-0 subtle-grid pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-[#C5A47E]">
            <ShieldCheck className="w-4 h-4" />
            Transparência & LGPD
          </span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-semibold leading-tight">
            Política de Privacidade
          </h1>
          <p className="mt-3 text-sm text-white/75">
            {SITE_CONFIG.portalBrand} • {SITE_CONFIG.legalName} — CNPJ {SITE_CONFIG.cnpj}
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#f8f9fa]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 sm:p-10 border border-[#0B1E2D]/8 space-y-6 text-sm text-[#0B1E2D]/85 leading-relaxed">
            <div>
              <h2 className="text-2xl font-semibold text-[#0B1E2D] mb-2">1. Coleta de dados</h2>
              <p>
                Coletamos exclusivamente as informações que você fornece de forma voluntária ao utilizar nosso Diagnóstico Interativo, Termômetro de Auditoria de Contrato ou formulário de Contato (como nome, empresa, cidade, quantidade de vidas, telefone/WhatsApp, e-mail e informações gerais sobre o plano desejado).
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-[#0B1E2D] mb-2">2. Finalidade do uso</h2>
              <p>
                Os dados informados são utilizados unicamente para elaborar estudos comparativos de planos de saúde, realizar revisões de contratos (auditoria), responder solicitações de consultoria e realizar o contato solicitado por você via WhatsApp ou e-mail. Não vendemos nem compartilhamos seus dados com terceiros não relacionados à sua cotação.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-[#0B1E2D] mb-2">3. Compartilhamento com operadoras</h2>
              <p>
                Caso você solicite formalmente uma cotação ou contratação, os dados necessários poderão ser utilizados junto às operadoras, seguradoras ou administradoras de benefícios parceiras (e estrutura da {SITE_CONFIG.partnerBrokerage.name}) estritamente para viabilizar o estudo e a proposta solicitada.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-[#0B1E2D] mb-2">4. Seus direitos (Lei nº 13.709/2018 — LGPD)</h2>
              <p>
                Você pode solicitar a qualquer momento a confirmação de tratamento, correção ou exclusão dos seus dados pessoais enviados pelo portal, entrando em contato diretamente pelos nossos canais oficiais:
              </p>
              <ul className="mt-3 space-y-1 text-xs sm:text-sm text-[#1C394C]">
                <li>
                  <strong>Atendimento / Titular dos dados:</strong> {SITE_CONFIG.email} • WhatsApp {SITE_CONFIG.whatsappDisplay}
                </li>
                <li>
                  <strong>Suporte Técnico do Portal:</strong> {SITE_CONFIG.technicalSupportEmail}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
