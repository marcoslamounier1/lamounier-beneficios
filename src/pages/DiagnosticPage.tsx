import { DiagnosticWizard } from '../components/DiagnosticWizard';

export function DiagnosticPage() {
  return (
    <div>
      <section className="relative bg-[#0B1E2D] text-white py-14 sm:py-16 overflow-hidden">
        <div className="absolute inset-0 subtle-grid pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C5A47E]">
            Direcionador Interativo
          </span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-semibold leading-tight">
            Diagnóstico de Perfil & Estratégia
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/75 max-w-2xl mx-auto">
            Responda 4 pontos rápidos para receber uma orientação inicial sob medida e encaminhar seu perfil completo direto para o WhatsApp ou e-mail da Gabriella.
          </p>
        </div>
      </section>

      <DiagnosticWizard />
    </div>
  );
}
