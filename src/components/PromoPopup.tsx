import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, X } from 'lucide-react';
import { PROMO_POPUP, buildWhatsAppUrl } from '../data/siteConfig';

const STORAGE_PREFIX = 'lamounier_promo_dismissed_';

export function PromoPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!PROMO_POPUP.active) return;
    const key = `${STORAGE_PREFIX}${PROMO_POPUP.id}`;
    try {
      if (sessionStorage.getItem(key)) return;
    } catch {
      // ignore storage errors
    }

    const timer = window.setTimeout(() => setOpen(true), PROMO_POPUP.delayMs);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(`${STORAGE_PREFIX}${PROMO_POPUP.id}`, '1');
    } catch {
      // ignore storage errors
    }
  };

  const handleWhatsAppClick = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(PROMO_POPUP.whatsappMessage).catch(() => {});
    }
    // Aguarda um instante antes de fechar para não desmontar o <a> durante a navegação externa
    window.setTimeout(handleClose, 250);
  };

  if (!open) return null;

  const waUrl = buildWhatsAppUrl(PROMO_POPUP.whatsappMessage);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Destaque promocional Lamounier Benefícios"
      onClick={handleClose}
      className="fixed inset-0 z-50 bg-[#0B1E2D]/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[430px] max-h-[94vh] flex flex-col bg-white rounded-2xl overflow-hidden shadow-2xl border border-white/20"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Fechar aviso"
          className="absolute top-2.5 right-2.5 z-10 w-9 h-9 rounded-full bg-[#0B1E2D]/85 hover:bg-[#0B1E2D] text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Clickable Artwork -> opens campaign details */}
        <Link
          to={PROMO_POPUP.secondaryRoute}
          onClick={handleClose}
          className="block overflow-hidden bg-[#0B1E2D] flex-1 min-h-0 flex items-center justify-center"
          title="Ver detalhes da campanha"
        >
          <img
            src={PROMO_POPUP.image}
            alt={PROMO_POPUP.alt}
            fetchPriority="high"
            decoding="async"
            className="w-full h-auto max-h-[74vh] object-contain transition-transform duration-300 hover:scale-[1.015]"
          />
        </Link>

        {/* Action Bar */}
        <div className="p-3.5 sm:p-4 bg-[#0B1E2D] border-t border-[#C5A47E]/30 flex flex-col sm:flex-row gap-2.5">
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            onClick={handleWhatsAppClick}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#C5A47E] hover:bg-[#b5936b] text-[#0B1E2D] text-xs sm:text-sm font-bold transition-colors text-center"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            {PROMO_POPUP.ctaLabel}
          </a>
          <Link
            to={PROMO_POPUP.secondaryRoute}
            onClick={handleClose}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/18 border border-white/20 text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            {PROMO_POPUP.secondaryLabel}
            <ArrowRight className="w-3.5 h-3.5 text-[#C5A47E]" />
          </Link>
        </div>
      </div>
    </div>
  );
}
