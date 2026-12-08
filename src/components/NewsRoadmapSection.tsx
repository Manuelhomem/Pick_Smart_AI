import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, X } from 'lucide-react';
import { PROJECT_NEWS_ARTICLES } from '../data/picksmartData';
import { ProjectNewsArticle } from '../types/picksmart';

export function NewsRoadmapSection() {
  const [selectedArticle, setSelectedArticle] =
    useState<ProjectNewsArticle | null>(null);

  useEffect(() => {
    if (!selectedArticle) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedArticle(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedArticle]);

  return (
    <section
      id="novidades"
      className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold text-[#059669] tracking-wide mb-2">
            Novidades & Atualizações do Projeto
          </p>
          <h2
            className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B253A]"
            style={{ textWrap: 'balance' }}
          >
            Marcos de desenvolvimento e roteiro do Grupo B20.
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Acompanhe a evolução técnica entre este website institucional, a
            validação em fase piloto do MVP no ISCTE-IUL e a preparação do
            lançamento público.
          </p>
        </div>

        {/* Corporate vs MVP Roadmap Strip */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 border-y border-slate-200 py-5">
          <div className="md:pr-4">
            <p className="font-mono text-xs font-semibold text-[#059669] tabular-nums">
              Fase 01 · Concluída
            </p>
            <h3 className="font-display text-sm font-bold text-[#0B253A] mt-1">
              Website Corporativo & Identidade
            </h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Apresentação institucional da marca, proposta de valor, equipa
              multidisciplinar e lista de acesso antecipado.
            </p>
          </div>
          <div className="md:px-4 md:border-x border-slate-200">
            <p className="font-mono text-xs font-semibold text-[#0B253A] tabular-nums">
              Fase 02 · Em Curso (Piloto ISCTE)
            </p>
            <h3 className="font-display text-sm font-bold text-[#0B253A] mt-1">
              MVP da Plataforma PickSmart AI
            </h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Motores de extração ao vivo, cálculo automático de portes em
              Portugal e auditoria de avaliações em testes com utilizadores.
            </p>
          </div>
          <div className="md:pl-4">
            <p className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
              Fase 03 · Próximo Passo
            </p>
            <h3 className="font-display text-sm font-bold text-[#0B253A] mt-1">
              Abertura Gradual & Plano Premium
            </h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Convites por ordem de inscrição na lista de espera, alertas em
              tempo real e histórico completo de 12 meses.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROJECT_NEWS_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#059669]">
                    {article.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{article.dateLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTimeLabel}</span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#0B253A] mt-3 leading-snug">
                  {article.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B253A] hover:text-[#059669] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] rounded"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Ler artigo completo</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Quick-Read Article Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B253A]/60 backdrop-blur-xs"
          onClick={() => setSelectedArticle(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full p-6 sm:p-8 shadow-xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#059669]">
                    {selectedArticle.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedArticle.dateLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedArticle.readTimeLabel}</span>
                </div>
                <h3
                  id="news-modal-title"
                  className="font-display text-xl sm:text-2xl font-bold text-[#0B253A] mt-2"
                >
                  {selectedArticle.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Fechar artigo"
                className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#0B253A] hover:bg-slate-50 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              {selectedArticle.bodyParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-xl bg-[#ECFDF5] border border-[#10B981]/30">
              <p className="text-xs font-semibold text-[#047857]">
                Síntese do marco
              </p>
              <p className="text-sm font-medium text-[#0B253A] mt-1">
                {selectedArticle.keyTakeaway}
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-[#0B253A] hover:bg-[#0F3452] rounded-xl transition-colors cursor-pointer"
              >
                Fechar leitura
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
