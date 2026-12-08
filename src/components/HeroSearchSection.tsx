import { FormEvent, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Minus,
  PackageCheck,
  Search,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { PRODUCT_SCENARIOS } from '../data/picksmartData';
import { ProductScenario } from '../types/picksmart';

interface HeroSearchSectionProps {
  onEarlyAccessClick: () => void;
  onCompareClick: (scenarioId: string) => void;
}

function formatEuro(value: number): string {
  return value.toLocaleString('pt-PT', {
    style: 'currency',
    currency: 'EUR',
  });
}

export function HeroSearchSection({
  onEarlyAccessClick,
  onCompareClick,
}: HeroSearchSectionProps) {
  const [searchInput, setSearchInput] = useState(PRODUCT_SCENARIOS[0].queryLabel);
  const [selectedScenario, setSelectedScenario] = useState<ProductScenario>(
    PRODUCT_SCENARIOS[0]
  );
  const [customQueryNote, setCustomQueryNote] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [showSpecs, setShowSpecs] = useState(false);

  const matchScenarioFromQuery = (rawQuery: string): ProductScenario => {
    const q = rawQuery.toLowerCase();
    if (
      q.includes('sony') ||
      q.includes('xm5') ||
      q.includes('auscultadores') ||
      q.includes('áudio') ||
      q.includes('audio')
    ) {
      return PRODUCT_SCENARIOS[0];
    }
    if (
      q.includes('portátil') ||
      q.includes('portatil') ||
      q.includes('laptop') ||
      q.includes('pc') ||
      q.includes('computador') ||
      q.includes('dados')
    ) {
      return PRODUCT_SCENARIOS[1];
    }
    if (
      q.includes('café') ||
      q.includes('cafe') ||
      q.includes('expresso') ||
      q.includes('cozinha')
    ) {
      return PRODUCT_SCENARIOS[2];
    }
    if (
      q.includes('relógio') ||
      q.includes('relogio') ||
      q.includes('smartwatch') ||
      q.includes('gps') ||
      q.includes('desporto')
    ) {
      return PRODUCT_SCENARIOS[3];
    }
    return PRODUCT_SCENARIOS[0];
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchInput.trim();
    if (!trimmed) {
      setSelectedScenario(PRODUCT_SCENARIOS[0]);
      setSearchInput(PRODUCT_SCENARIOS[0].queryLabel);
      setCustomQueryNote('A apresentar a recomendação em destaque: Sony WH-1000XM5.');
      return;
    }

    const matched = matchScenarioFromQuery(trimmed);
    setSelectedScenario(matched);
    const exactMatch = PRODUCT_SCENARIOS.some(
      (s) => s.queryLabel.toLowerCase() === trimmed.toLowerCase()
    );
    setCustomQueryNote(
      exactMatch
        ? null
        : `Simulação aplicada à categoria mais próxima para "${trimmed}"`
    );

    const resultsEl = document.getElementById('resultado-interativo');
    if (resultsEl) {
      resultsEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleSelectPreset = (scenario: ProductScenario) => {
    setSearchInput(scenario.queryLabel);
    setSelectedScenario(scenario);
    setCustomQueryNote(null);
  };

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="inicio"
      className="relative bg-[#F8FAFC] pt-10 pb-16 sm:pt-14 sm:pb-24 border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Header Block */}
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs sm:text-sm font-medium text-[#0F3452] tracking-wide mb-3">
            PickSmart AI · Inteligência Artificial para E-Commerce · ISCTE Grupo B20
          </p>

          <h1
            className="font-display font-bold tracking-tight text-[#0B253A] leading-[1.12] mb-5"
            style={{
              fontSize: 'clamp(2.25rem, 4.2vw, 3.65rem)',
              textWrap: 'balance',
            }}
          >
            Compre com confiança, sem horas perdidas entre dezenas de lojas.
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed mb-8">
            Eliminamos a paralisia de escolha comparando preços reais com portes
            incluídos, filtrando avaliações suspeitas e validando a segurança de cada
            loja portuguesa ou europeia em segundos.
          </p>

          {/* Priority Central Search Bar + Primary CTA */}
          <form
            onSubmit={handleSearchSubmit}
            className="max-w-3xl mx-auto bg-white p-2 rounded-2xl border border-slate-200 shadow-sm focus-within:border-[#0B253A] focus-within:ring-2 focus-within:ring-[#0B253A]/10 transition-all"
          >
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <div className="relative flex-1 flex items-center">
                <Search
                  className="w-5 h-5 text-slate-400 ml-3.5 shrink-0"
                  aria-hidden="true"
                />
                <label htmlFor="picksmart-search" className="sr-only">
                  O que queres comprar hoje?
                </label>
                <input
                  id="picksmart-search"
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="O que queres comprar hoje? (ex.: Sony WH-1000XM5 ou portátil leve)"
                  className="w-full py-3 px-3 text-sm sm:text-base text-[#0B192C] placeholder:text-slate-400 bg-transparent focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#059669] hover:bg-[#047857] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B253A] focus-visible:ring-offset-2"
              >
                <span>Testar Recomendação Inteligente</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </form>

          {/* Quick preset selector buttons + secondary waitlist action */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-medium text-slate-500 mr-1">
              Experimentar consulta:
            </span>
            {PRODUCT_SCENARIOS.map((scenario) => {
              const isSelected = selectedScenario.id === scenario.id;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  onClick={() => handleSelectPreset(scenario)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors duration-150 max-w-full truncate sm:whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] ${
                    isSelected
                      ? 'bg-[#0B253A] text-white border-[#0B253A]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {scenario.queryLabel}
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex items-center justify-center">
            <button
              type="button"
              onClick={onEarlyAccessClick}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B253A] hover:text-[#059669] underline underline-offset-4 decoration-slate-300 hover:decoration-[#059669] transition-colors cursor-pointer"
            >
              <span>Entrar na Lista de Acesso Antecipado</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Quantified Value Strip (Claim-to-Proof Adjacency) */}
        <div className="mt-10 max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-slate-200 py-5">
          <div className="sm:px-4 text-center sm:text-left">
            <p className="font-mono text-xl sm:text-2xl font-semibold text-[#0B253A] tabular-nums">
              Até 18% de poupança
            </p>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Média apurada por compra ao incluir portes reais e histórico de preços
            </p>
          </div>
          <div className="sm:px-4 sm:border-x border-slate-200 text-center sm:text-left">
            <p className="font-mono text-xl sm:text-2xl font-semibold text-[#059669] tabular-nums">
              −42 min por decisão
            </p>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Tempo poupado face à abertura manual de múltiplos separadores e fóruns
            </p>
          </div>
          <div className="sm:px-4 text-center sm:text-left">
            <p className="font-mono text-xl sm:text-2xl font-semibold text-[#0B253A] tabular-nums">
              94% filtro anti-ruído
            </p>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Precisão na exclusão de avaliações repetitivas, incentivadas ou anómalas
            </p>
          </div>
        </div>

        {/* Interactive Smart Recommendation Showcase */}
        <div
          id="resultado-interativo"
          className="mt-10 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
        >
          {/* Result Header Strip */}
          <div className="px-5 sm:px-8 py-4 bg-[#F2F6FA] border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <span className="font-semibold text-[#0B253A]">
                Pré-visualização do MVP no Website Corporativo
              </span>
              <span aria-hidden="true">·</span>
              <span>{selectedScenario.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-slate-700">
                {selectedScenario.totalReviewsAnalyzed.toLocaleString('pt-PT')}{' '}
                avaliações auditadas
              </span>
            </div>

            {customQueryNote ? (
              <p className="text-xs font-medium text-[#0F3452]">
                {customQueryNote}
              </p>
            ) : (
              <p className="text-xs text-slate-500">
                Simulação ilustrativa dos dados analisados na fase piloto
              </p>
            )}
          </div>

          {/* Main Split: Product Visual + Explanation / Store Matrix */}
          <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Product Photo & Specs */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-5">
              <div>
                <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                  {failedImages[selectedScenario.id] ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F2F6FA] to-[#E6EEF5]">
                      <PackageCheck
                        className="w-10 h-10 text-[#0B253A] mb-3"
                        aria-hidden="true"
                      />
                      <p className="font-display font-semibold text-sm text-[#0B253A]">
                        {selectedScenario.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        {selectedScenario.category}
                      </p>
                    </div>
                  ) : (
                    <img
                      src={selectedScenario.imageUrl}
                      alt={selectedScenario.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(selectedScenario.id)}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                <div className="mt-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#059669]">
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{selectedScenario.recommendedBadgeLabel}</span>
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B253A] mt-1.5 leading-snug">
                    {selectedScenario.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    {selectedScenario.subtitle}
                  </p>
                </div>
              </div>

              {/* Price Summary & Toggle Specs */}
              <div className="pt-5 border-t border-slate-200 flex flex-col gap-4">
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-xs text-slate-500">
                      Melhor preço total com portes
                    </p>
                    <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#0B253A] tabular-nums">
                      {formatEuro(selectedScenario.bestTotalPriceEur)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500">
                      Média de mercado:{' '}
                      <span className="line-through font-mono tabular-nums">
                        {formatEuro(selectedScenario.averageMarketPriceEur)}
                      </span>
                    </p>
                    <p className="text-sm font-semibold text-[#059669] font-mono tabular-nums mt-0.5">
                      Poupa {formatEuro(selectedScenario.savingsEur)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowSpecs((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0B253A] bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {showSpecs ? 'Ocultar ficha técnica' : 'Ver ficha técnica'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onCompareClick(selectedScenario.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#059669] hover:text-[#047857] bg-[#ECFDF5] hover:bg-emerald-100/70 rounded-lg transition-colors cursor-pointer"
                  >
                    <span>Comparar lado a lado</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                {showSpecs && (
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 pt-3 border-t border-slate-100 text-xs">
                    {selectedScenario.specs.map((spec) => (
                      <div key={spec.label}>
                        <dt className="text-slate-500">{spec.label}</dt>
                        <dd className="font-medium text-[#0B192C] mt-0.5">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </div>

            {/* Right Column: AI Explanation + Audited Reviews + Store Comparison Table */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              {/* Transparent Justification & Review Audit */}
              <div className="space-y-5">
                <div className="p-5 rounded-xl bg-[#F8FAFC] border border-slate-200/90">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-[#0B253A]">
                      {selectedScenario.explanationTitle}
                    </h3>
                    <span className="text-xs font-semibold text-[#059669]">
                      Onde comprar:{' '}
                      {selectedScenario.offers.find((o) => o.isRecommended)?.storeName}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed mt-2">
                    {selectedScenario.explanationBody}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {selectedScenario.keyHighlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                      >
                        <Check
                          className="w-4 h-4 text-[#059669] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                  {/* Synthetic Pros & Cons Analysis from Audited Reviews */}
                  <div className="mt-5 pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs font-semibold text-[#047857] mb-2">
                        Pontos fortes confirmados
                      </p>
                      <ul className="space-y-1.5">
                        {selectedScenario.pros.map((pro) => (
                          <li
                            key={pro}
                            className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
                          >
                            <Check
                              className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{pro}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-slate-700 mb-2">
                        Limitações a considerar
                      </p>
                      <ul className="space-y-1.5">
                        {selectedScenario.cons.map((con) => (
                          <li
                            key={con}
                            className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed"
                          >
                            <Minus
                              className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{con}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Sentiment & Review Authenticity Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
                  <div>
                    <p className="text-xs font-semibold text-[#0B253A]">
                      Análise de Sentimento & Auditoria Anti-Avaliação Falsa
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {selectedScenario.sentimentSummary}
                    </p>
                    <p className="text-xs text-slate-600 mt-1">
                      <span className="font-mono tabular-nums font-medium text-[#0B253A]">
                        {selectedScenario.authenticReviewSharePct}%
                      </span>{' '}
                      opiniões autênticas mantidas ·{' '}
                      <span className="font-mono tabular-nums">
                        {selectedScenario.filteredReviewsCount}
                      </span>{' '}
                      suspeitas excluídas
                    </p>
                  </div>
                  <div className="w-full sm:w-48">
                    <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full bg-[#059669] rounded-full transition-all duration-200"
                        style={{
                          width: `${selectedScenario.authenticReviewSharePct}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Store Comparison Table (with shipping + trust verification) */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <h3 className="font-display text-sm font-bold text-[#0B253A]">
                    Comparação por loja (custo total com portes)
                  </h3>
                  <span className="text-xs text-slate-500">
                    IVA incluído · Portugal Continental
                  </span>
                </div>

                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                        <th className="py-2.5 px-3.5 font-semibold">Loja</th>
                        <th className="py-2.5 px-3 font-semibold text-right">
                          Base
                        </th>
                        <th className="py-2.5 px-3 font-semibold text-right">
                          Portes
                        </th>
                        <th className="py-2.5 px-3 font-semibold text-right">
                          Total
                        </th>
                        <th className="py-2.5 px-3.5 font-semibold">
                          Segurança e Entrega
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {selectedScenario.offers.map((offer) => (
                        <tr
                          key={offer.id}
                          className={
                            offer.isRecommended
                              ? 'bg-[#ECFDF5]/60'
                              : 'bg-white hover:bg-slate-50/60'
                          }
                        >
                          <td className="py-3 px-3.5 font-semibold text-[#0B253A] whitespace-nowrap">
                            <div>{offer.storeName}</div>
                            {offer.isRecommended && (
                              <span className="text-[11px] font-semibold text-[#059669]">
                                Recomendada
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-700 whitespace-nowrap">
                            {formatEuro(offer.basePriceEur)}
                          </td>
                          <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-600 whitespace-nowrap">
                            {offer.shippingEur === 0
                              ? 'Grátis'
                              : formatEuro(offer.shippingEur)}
                          </td>
                          <td className="py-3 px-3 text-right font-mono tabular-nums font-bold text-[#0B253A] whitespace-nowrap">
                            {formatEuro(offer.totalPriceEur)}
                          </td>
                          <td className="py-3 px-3.5">
                            <div className="flex items-center gap-1.5 font-medium">
                              {offer.trustLevel === 'Atenção' ? (
                                <AlertTriangle
                                  className="w-3.5 h-3.5 text-amber-600 shrink-0"
                                  aria-hidden="true"
                                />
                              ) : (
                                <ShieldCheck
                                  className="w-3.5 h-3.5 text-[#059669] shrink-0"
                                  aria-hidden="true"
                                />
                              )}
                              <span
                                className={
                                  offer.trustLevel === 'Atenção'
                                    ? 'text-amber-700'
                                    : 'text-[#047857]'
                                }
                              >
                                {offer.trustLevel}
                              </span>
                              <span className="text-slate-400" aria-hidden="true">
                                ·
                              </span>
                              <span className="text-slate-600 font-normal">
                                {offer.deliveryEstimate}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              {offer.trustSummary}
                            </p>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
