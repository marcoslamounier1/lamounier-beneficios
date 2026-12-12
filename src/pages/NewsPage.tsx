import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  MessageCircle,
  Newspaper,
  Search,
  X,
} from 'lucide-react';
import {
  ARTICLES,
  type Article,
  FREQUENT_QUESTIONS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '../data/siteConfig';
import { InstagramIcon } from '../components/InstagramIcon';

const CATEGORIES: ('Todos' | Article['category'])[] = [
  'Todos',
  'Reajustes',
  'Normativas ANS',
  'Auditoria & Empresas',
  'Dicas da Gabi',
];

export function NewsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<'Todos' | Article['category']>('Todos');
  const [query, setQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  useEffect(() => {
    const articleId = searchParams.get('artigo');
    if (!articleId) return;
    const found = ARTICLES.find((a) => a.id === articleId);
    if (found) setSelectedArticle(found);
  }, [searchParams]);

  const closeArticle = () => {
    setSelectedArticle(null);
    if (searchParams.has('artigo')) {
      searchParams.delete('artigo');
      setSearchParams(searchParams, { replace: true });
    }
  };

  const filtered = ARTICLES.filter((article) => {
    const matchesCat = activeCategory === 'Todos' || article.category === activeCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.summary.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div>
      {/* Page Header */}
      <section className="relative bg-[#0B1E2D] text-white py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 subtle-grid pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-[#C5A47E]">
              <Newspaper className="w-4 h-4" />
              Radar da Saúde Suplementar
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-semibold leading-tight">
              Notícias, análises e dicas da consultora
            </h1>
            <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed">
              Atualizações sobre reajustes anuais, normativas da ANS, regras de carência e comparativos entre planos regionais e nacionais.
            </p>
          </div>

          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 self-start lg:self-auto px-5 py-3 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-xs sm:text-sm font-semibold text-white transition-colors"
          >
            <InstagramIcon className="w-4 h-4 text-[#C5A47E]" />
            Dicas diárias em {SITE_CONFIG.instagramHandle}
          </a>
        </div>
      </section>

      {/* Filters + Search + Grid */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-[#0B1E2D] text-white shadow-sm'
                        : 'bg-[#EFEFEF] text-[#1C394C] hover:bg-[#CCCCCC]/60'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#1C394C]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar tema (ex.: individual, MEI, ANS, reajuste)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#CCCCCC] focus:border-[#0B1E2D] focus:outline-none text-xs sm:text-sm"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 rounded-2xl bg-[#f8f9fa] border border-[#0B1E2D]/8">
              <p className="text-sm text-[#1C394C]/80">
                Nenhuma matéria encontrada para "{query}". Tente outro termo ou limpe o filtro.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {filtered.map((article) => {
                const isFeatured = Boolean(article.featured && activeCategory === 'Todos' && !query);

                if (isFeatured) {
                  return (
                    <article
                      key={article.id}
                      onClick={() => setSelectedArticle(article)}
                      className="group md:col-span-2 rounded-2xl border border-[#0B1E2D] bg-[#0B1E2D] text-white hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden grid md:grid-cols-12"
                    >
                      <div className="md:col-span-5 bg-[#071520] flex items-center justify-center overflow-hidden min-h-[260px]">
                        <img
                          src={article.image}
                          alt={article.title}
                          className={
                            article.imageFit === 'contain'
                              ? 'w-full max-h-[380px] object-contain p-4 transition-transform duration-500 group-hover:scale-[1.02]'
                              : 'w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]'
                          }
                        />
                      </div>

                      <div className="md:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-3 text-xs mb-4">
                            <span className="px-3 py-1 rounded-full font-semibold bg-[#C5A47E]/20 text-[#C5A47E]">
                              {article.category}
                            </span>
                            <span className="inline-flex items-center gap-1 text-white/65">
                              <Clock className="w-3.5 h-3.5" />
                              {article.readTime}
                            </span>
                            <span className="text-white/55">• {article.date}</span>
                          </div>

                          <h2 className="text-2xl sm:text-3xl font-semibold leading-snug text-white group-hover:underline decoration-[#C5A47E] underline-offset-4">
                            {article.title}
                          </h2>

                          <p className="mt-3 text-sm leading-relaxed text-white/75">
                            {article.summary}
                          </p>
                        </div>

                        <div className="mt-6 pt-5 border-t border-white/12 flex flex-wrap items-center justify-between gap-3">
                          <a
                            href={article.sourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            title={`Abrir fonte oficial: ${article.sourceDetail}`}
                            className="inline-flex items-center gap-1.5 text-xs text-white/75 hover:text-[#C5A47E] transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5 text-[#C5A47E]" />
                            Fonte: {article.sourceName}
                          </a>

                          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white">
                            <BookOpen className="w-4 h-4 text-[#C5A47E]" />
                            Ler análise completa
                            <ArrowUpRight className="w-4 h-4 text-[#C5A47E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                }

                return (
                  <article
                    key={article.id}
                    onClick={() => setSelectedArticle(article)}
                    className="group rounded-2xl border bg-[#f8f9fa] hover:bg-white border-[#0B1E2D]/10 hover:border-[#1C394C]/40 hover:shadow-xl text-[#0B1E2D] transition-all duration-300 cursor-pointer overflow-hidden flex flex-col"
                  >
                    <div className="relative aspect-[16/9] w-full bg-[#0B1E2D] overflow-hidden">
                      <img
                        src={article.image}
                        alt={article.title}
                        loading="lazy"
                        className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                          article.imageFit === 'contain' ? 'object-contain p-3' : 'object-cover object-center'
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E2D]/55 via-transparent to-transparent pointer-events-none" />
                      <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#0B1E2D]/85 backdrop-blur-sm text-[#C5A47E] text-xs font-semibold border border-white/10">
                        {article.category}
                      </span>
                    </div>

                    <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-3.5">
                          <a
                            href={article.sourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            title={`Abrir fonte oficial: ${article.sourceDetail}`}
                            className="inline-flex items-center gap-1.5 text-[#1C394C] hover:text-[#0B1E2D] font-semibold hover:underline"
                          >
                            <ExternalLink className="w-3.5 h-3.5 text-[#C5A47E] shrink-0" />
                            <span>Fonte: {article.sourceName}</span>
                          </a>
                          <span className="inline-flex items-center gap-1 text-[#1C394C]/65">
                            <Clock className="w-3.5 h-3.5" />
                            {article.readTime}
                          </span>
                        </div>

                        <h2 className="text-2xl font-semibold leading-snug text-[#0B1E2D] group-hover:underline decoration-[#C5A47E] underline-offset-4">
                          {article.title}
                        </h2>

                        <p className="mt-3 text-sm leading-relaxed text-[#1C394C]/80">
                          {article.summary}
                        </p>
                      </div>

                      <div className="mt-6 pt-5 border-t border-[#0B1E2D]/10 flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
                          <BookOpen className="w-4 h-4 text-[#C5A47E]" />
                          Ler análise completa
                        </span>
                        <ArrowUpRight className="w-5 h-5 text-[#C5A47E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Top 3 Real Client Questions */}
      <section className="py-16 bg-[#EFEFEF] border-t border-[#0B1E2D]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-9">
            <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#1C394C]">
              Respostas Diretas da Consultora
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-[#0B1E2D]">
              As 3 dúvidas que mais chegam no atendimento
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {FREQUENT_QUESTIONS.map((faq) => (
              <div
                key={faq.question}
                className="bg-white rounded-2xl p-7 border border-[#0B1E2D]/8 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-xl font-semibold text-[#0B1E2D] leading-snug">
                    {faq.question}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-[#1C394C]/80 leading-relaxed">
                    {faq.shortAnswer}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#EFEFEF]">
                  <a
                    href={buildWhatsAppUrl(
                      `Olá Gabriella! Vi a dúvida "${faq.question}" no portal Lamounier Benefícios e quero entender como funciona para o meu caso (${faq.topic}).`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1E2D] hover:text-[#1C394C]"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#C5A47E]" />
                    Analisar meu caso
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1E2D]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={closeArticle}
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
                onClick={closeArticle}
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
                <div className="text-xs text-[#1C394C]/75">
                  Quer aplicar essa orientação ao seu caso?
                </div>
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
