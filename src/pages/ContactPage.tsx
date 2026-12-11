import { ContactSection } from '../components/ContactSection';

export function ContactPage() {
  return (
    <div>
      <section className="relative bg-[#0B1E2D] text-white py-14 sm:py-16 overflow-hidden">
        <div className="absolute inset-0 subtle-grid pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C5A47E]">
            Canais Oficiais
          </span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-semibold leading-tight">
            Solicite sua consultoria
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/75 max-w-2xl">
            Atendimento direto pelo WhatsApp ou por e-mail para estudos empresariais, auditoria de contratos, planos individuais, familiares e sênior.
          </p>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
