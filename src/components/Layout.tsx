import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, MessageCircle, X } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import { InstagramIcon } from './InstagramIcon';
import { LinkedinIcon } from './LinkedinIcon';
import { PromoPopup } from './PromoPopup';

const NAV_ITEMS = [
  { to: '/', label: 'Início', end: true },
  { to: '/servicos', label: 'Serviços' },
  { to: '/diagnostico', label: 'Diagnóstico' },
  { to: '/auditoria', label: 'Auditoria' },
  { to: '/noticias', label: 'Notícias & Dicas' },
  { to: '/sobre', label: 'Sobre' },
  { to: '/contato', label: 'Contato' },
];

export function Layout({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fa]">
      {/* Fixed Header */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'glass-light shadow-sm border-b border-[#0B1E2D]/8 py-3'
            : 'bg-[#0B1E2D]/95 backdrop-blur-md border-b border-white/8 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center shrink-0">
            <img
              src={scrolled ? '/brand/logo-horizontal-dark.svg' : '/brand/logo-horizontal-light.svg'}
              alt="Gabriella Lamounier - Consultora de Planos de Saúde"
              className="h-9 sm:h-10 w-auto transition-all"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative text-xs font-medium tracking-wider uppercase py-1 transition-colors ${
                    scrolled
                      ? isActive
                        ? 'text-[#0B1E2D] font-bold'
                        : 'text-[#0B1E2D]/70 hover:text-[#0B1E2D]'
                      : isActive
                        ? 'text-[#C5A47E] font-bold'
                        : 'text-white/80 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <span
                        className={`absolute left-0 right-0 -bottom-1 h-0.5 rounded-full ${
                          scrolled ? 'bg-[#0B1E2D]' : 'bg-[#C5A47E]'
                        }`}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={buildWhatsAppUrl('Olá Gabriella! Gostaria de agendar uma consultoria.')}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                scrolled
                  ? 'bg-[#0B1E2D] text-white hover:bg-[#1C394C]'
                  : 'bg-[#C5A47E] text-[#0B1E2D] hover:bg-[#b5936b]'
              }`}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Abrir menu"
            className={`lg:hidden p-2 rounded-lg cursor-pointer ${
              scrolled ? 'text-[#0B1E2D]' : 'text-white'
            }`}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0B1E2D] text-white border-t border-white/10 px-6 py-5 space-y-3">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `block text-sm font-medium tracking-wider uppercase py-1 ${
                    isActive ? 'text-[#C5A47E] font-bold' : 'text-white/85 hover:text-[#C5A47E]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={buildWhatsAppUrl('Olá Gabriella! Gostaria de solicitar uma consultoria.')}
              target="_blank"
              rel="noreferrer"
              className="mt-3 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#C5A47E] text-[#0B1E2D] text-sm font-bold"
            >
              <MessageCircle className="w-4 h-4" />
              Falar no WhatsApp
            </a>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-[68px] sm:pt-[72px]">{children}</main>

      {/* Compact Footer */}
      <footer className="bg-[#0B1E2D] text-white pt-14 pb-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-12 gap-8 pb-10 border-b border-white/10 items-center">
            <div className="md:col-span-5">
              <Link to="/">
                <img
                  src="/brand/logo-horizontal-light.svg"
                  alt="Gabriella Lamounier"
                  className="h-10 w-auto"
                />
              </Link>
              <p className="mt-3 text-xs sm:text-sm text-white/70 max-w-sm leading-relaxed">
                <strong className="text-white">{SITE_CONFIG.portalBrand}</strong> — consultoria especializada em planos de saúde individuais, familiares, MEIs, empresas e indústrias, auditoria de contratos e seguros.
              </p>
            </div>

            <div className="md:col-span-4 space-y-2 text-xs sm:text-sm text-white/75">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#C5A47E] mb-2.5">
                Páginas do Portal
              </div>
              <div className="grid grid-cols-2 gap-2">
                {NAV_ITEMS.map((item) => (
                  <Link key={item.to} to={item.to} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="md:col-span-3 flex flex-col items-start md:items-end gap-3">
              <img
                src="/brand/seal-light.svg"
                alt="Selo Gabriella Lamounier"
                className="h-20 w-auto opacity-90"
              />
              <div className="flex flex-col items-start md:items-end gap-2">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-white/75 hover:text-[#C5A47E]"
                >
                  <InstagramIcon className="w-4 h-4" />
                  {SITE_CONFIG.instagramHandle}
                </a>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-white/75 hover:text-[#C5A47E]"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  {SITE_CONFIG.linkedinLabel}
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/55">
            <div>
              © {new Date().getFullYear()} {SITE_CONFIG.portalBrand} • {SITE_CONFIG.legalName} — CNPJ {SITE_CONFIG.cnpj}
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <span>{SITE_CONFIG.location}</span>
              <Link to="/privacidade" className="underline hover:text-[#C5A47E] transition-colors">
                Política de Privacidade (LGPD)
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a
        href={buildWhatsAppUrl('Olá Gabriella! Estou no seu portal e gostaria de tirar uma dúvida.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar com Gabriella Lamounier no WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 pl-4 pr-5 py-3.5 rounded-full bg-[#0B1E2D] hover:bg-[#1C394C] text-white shadow-2xl border border-[#C5A47E]/50 transition-transform hover:scale-105"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
        </span>
        <MessageCircle className="w-4 h-4 text-[#C5A47E]" />
        <span className="text-xs font-semibold hidden sm:inline">Consultoria no WhatsApp</span>
      </a>

      {/* Promo Popup */}
      <PromoPopup />
    </div>
  );
}
