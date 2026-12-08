import { useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  Bell,
  Check,
  Minus,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  DIFFERENTIATION_MATRIX,
  PRICING_TIERS,
  PRODUCT_SCENARIOS,
} from '../data/picksmartData';

interface FeaturesPricingSectionProps {
  focusedScenarioId: string | null;
  onSelectPlan: (planName: string) => void;
}

function formatEuro(value: number): string {
  return value.toLocaleString('pt-PT', {
    style: 'currency',
    currency: 'EUR',
  });
}

export function FeaturesPricingSection({
  focusedScenarioId,
  onSelectPlan,
}: FeaturesPricingSectionProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>(
    'monthly'
  );
  const [leftProductId, setLeftProductId] = useState<string>(
    PRODUCT_SCENARIOS[0].id
  );
  const [rightProductId, setRightProductId] = useState<string>(
    PRODUCT_SCENARIOS[1].id
  );
  const [alertTargetEur, setAlertTargetEur] = useState<number>(195);
  const [alertSaved, setAlertSaved] = useState<boolean>(false);

  const leftItem =
    PRODUCT_SCENARIOS.find((p) => p.id === leftProductId) ??
    PRODUCT_SCENARIOS[0];
  const rightItem =
    PRODUCT_SCENARIOS.find((p) => p.id === rightProductId) ??
    PRODUCT_SCENARIOS[1];

  const minAlertEur = Math.max(50, Math.round(leftItem.bestTotalPriceEur * 0.7));
  const maxAlertEur = Math.round(leftItem.averageMarketPriceEur);

  useEffect(() => {
    setAlertTargetEur(Math.round(leftItem.bestTotalPriceEur * 0.92));
    setAlertSaved(false);
  }, [leftItem]);

  useEffect(() => {
    if (focusedScenarioId) {
      setLeftProductId(focusedScenarioId);
      const fallbackRight =
        PRODUCT_SCENARIOS.find((p) => p.id !== focusedScenarioId)?.id ??
        PRODUCT_SCENARIOS[1].id;
      if (rightProductId === focusedScenarioId) {
        setRightProductId(fallbackRight);
      }
    }
  }, [focusedScenarioId, rightProductId]);

  const handleSaveAlertDemo = () => {
    setAlertSaved(true);
    setTimeout(() => setAlertSaved(false), 3000);
  };

  return (
    <section
      id="planos"
      className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold text-[#059669] tracking-wide mb-2">
            Solução, Diferenciação & Planos
          </p>
          <h2
            className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B253A]"
            style={{ textWrap: 'balance' }}
          >
            Como combatemos a paralisia de escolha face às alternativas atuais.
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Os comparadores tradicionais param no preço base, os mercados digitais
            afogam o comprador em avaliações inconsistentes e os assistentes
            genéricos não veem lojas nem portes ao vivo. A PickSmart AI resolve
            os três pontos em conjunto.
          </p>
        </div>

        {/* Differentiation Matrix */}
        <div className="mt-10 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="px-6 py-4 bg-[#F2F6FA] border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="font-display text-base sm:text-lg font-bold text-[#0B253A]">
              Diferenciação face ao mercado atual
            </h3>
            <span className="text-xs text-slate-600">
              Comparação funcional · Dados em tempo real para Portugal
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-slate-600">
                  <th className="py-3.5 px-5 font-semibold min-w-[165px]">
                    Critério de Decisão
                  </th>
                  <th className="py-3.5 px-4 font-semibold min-w-[190px]">
                    Comparadores Estáticos
                  </th>
                  <th className="py-3.5 px-4 font-semibold min-w-[190px]">
                    Mercados Digitais e Avaliações
                  </th>
                  <th className="py-3.5 px-4 font-semibold min-w-[190px]">
                    Assistentes IA Genéricos
                  </th>
                  <th className="py-3.5 px-5 font-bold text-[#0B253A] bg-[#ECFDF5]/60 min-w-[215px]">
                    PickSmart AI
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {DIFFERENTIATION_MATRIX.map((row) => (
                  <tr key={row.criterion}>
                    <td className="py-4 px-5 font-semibold text-[#0B253A]">
                      {row.criterion}
                    </td>
                    <td className="py-4 px-4 text-slate-600 leading-relaxed">
                      {row.staticComparators}
                    </td>
                    <td className="py-4 px-4 text-slate-600 leading-relaxed">
                      {row.marketplaces}
                    </td>
                    <td className="py-4 px-4 text-slate-600 leading-relaxed">
                      {row.genericAi}
                    </td>
                    <td className="py-4 px-5 bg-[#ECFDF5]/45 text-[#0B253A] font-medium leading-relaxed">
                      <div className="flex items-start gap-2">
                        <Check
                          className="w-4 h-4 text-[#059669] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{row.pickSmart}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Asymmetric Bento Grid of Core Interactive Features */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Marquee Feature 1: Side-by-Side Comparison Interactive Card */}
          <div
            id="comparador-lado-a-lado"
            className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-200">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0B253A]">
                  <ArrowLeftRight
                    className="w-4 h-4 text-[#059669]"
                    aria-hidden="true"
                  />
                  <span>Comparação Lado a Lado</span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B253A] mt-1">
                  Compare alternativas pelo custo real e fiabilidade
                </h3>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="compare-left"
                  className="block text-xs font-medium text-slate-500 mb-1.5"
                >
                  Produto A
                </label>
                <select
                  id="compare-left"
                  value={leftItem.id}
                  onChange={(e) => setLeftProductId(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-sm font-medium text-[#0B253A] focus:outline-none focus:border-[#0B253A]"
                >
                  {PRODUCT_SCENARIOS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="compare-right"
                  className="block text-xs font-medium text-slate-500 mb-1.5"
                >
                  Produto B
                </label>
                <select
                  id="compare-right"
                  value={rightItem.id}
                  onChange={(e) => setRightProductId(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-sm font-medium text-[#0B253A] focus:outline-none focus:border-[#0B253A]"
                >
                  {PRODUCT_SCENARIOS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5 overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <th className="py-2.5 px-3.5 font-semibold">Critério</th>
                    <th className="py-2.5 px-3.5 font-semibold text-[#0B253A]">
                      Produto A
                    </th>
                    <th className="py-2.5 px-3.5 font-semibold text-[#0B253A]">
                      Produto B
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="py-2.5 px-3.5 text-slate-600">
                      Melhor preço total
                    </td>
                    <td className="py-2.5 px-3.5 font-mono tabular-nums font-semibold text-[#0B253A]">
                      {formatEuro(leftItem.bestTotalPriceEur)}
                    </td>
                    <td className="py-2.5 px-3.5 font-mono tabular-nums font-semibold text-[#0B253A]">
                      {formatEuro(rightItem.bestTotalPriceEur)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3.5 text-slate-600">
                      Poupança face à média
                    </td>
                    <td className="py-2.5 px-3.5 font-mono tabular-nums font-semibold text-[#059669]">
                      {formatEuro(leftItem.savingsEur)}
                    </td>
                    <td className="py-2.5 px-3.5 font-mono tabular-nums font-semibold text-[#059669]">
                      {formatEuro(rightItem.savingsEur)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3.5 text-slate-600">
                      Avaliações autênticas
                    </td>
                    <td className="py-2.5 px-3.5 font-mono tabular-nums text-slate-800">
                      {leftItem.authenticReviewSharePct}% verificadas
                    </td>
                    <td className="py-2.5 px-3.5 font-mono tabular-nums text-slate-800">
                      {rightItem.authenticReviewSharePct}% verificadas
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3.5 text-slate-600">
                      Loja recomendada
                    </td>
                    <td className="py-2.5 px-3.5 font-medium text-[#0B253A]">
                      {leftItem.offers.find((o) => o.isRecommended)?.storeName}
                    </td>
                    <td className="py-2.5 px-3.5 font-medium text-[#0B253A]">
                      {rightItem.offers.find((o) => o.isRecommended)?.storeName}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column Stacked Bento Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Price Alert Interactive Simulation Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0B253A]">
                <Bell className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                <span>Alertas de Preço & Monitorização</span>
              </div>
              <h3 className="font-display text-lg font-bold text-[#0B253A] mt-1.5">
                Defina o valor-alvo e evite falsas promoções
              </h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                Monitorizamos o preço total com portes e avisamos apenas quando
                ocorre uma descida real face ao histórico de 90 a 365 dias.
              </p>

              <div className="mt-4 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
                  <span>Simular alerta para {leftItem.queryLabel}</span>
                  <span className="font-mono tabular-nums font-semibold text-[#0B253A]">
                    Alvo: {formatEuro(alertTargetEur)}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={minAlertEur}
                    max={maxAlertEur}
                    value={Math.min(maxAlertEur, Math.max(minAlertEur, alertTargetEur))}
                    onChange={(e) => {
                      setAlertTargetEur(Number(e.target.value));
                      setAlertSaved(false);
                    }}
                    aria-label="Valor-alvo do alerta de preço em euros"
                    className="flex-1 accent-[#059669] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] rounded"
                  />
                  <button
                    type="button"
                    onClick={handleSaveAlertDemo}
                    className="px-3.5 py-2 text-xs font-semibold text-white bg-[#0B253A] hover:bg-[#0F3452] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2"
                  >
                    {alertSaved ? 'Alerta simulado' : 'Testar alerta'}
                  </button>
                </div>
                {alertSaved && (
                  <p className="text-xs font-medium text-[#059669] mt-2">
                    Notificação configurada na simulação para descidas abaixo de{' '}
                    {formatEuro(alertTargetEur)} com portes incluídos.
                  </p>
                )}
              </div>
            </div>

            {/* Anti-Fake-Review & Store Security Summary */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 flex-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0B253A]">
                <ShieldCheck
                  className="w-4 h-4 text-[#059669]"
                  aria-hidden="true"
                />
                <span>Filtro Anti-Avaliação Falsa & Segurança</span>
              </div>
              <h3 className="font-display text-lg font-bold text-[#0B253A] mt-1.5">
                Proteção contra manipulação e lojas duvidosas
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-[#059669] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Deteção de picos artificiais de avaliações de 5 estrelas e
                    comentários duplicados entre variantes.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-[#059669] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Auditoria automática de certificado SSL, NIF, sede fiscal e
                    condições de devolução em Portugal/UE.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Pricing Comparison: Freemium vs Premium 2,99€/mês */}
        <div className="mt-16 pt-12 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B253A]">
                Modelo de negócio transparente: Freemium vs. Premium
              </h3>
              <p className="text-sm sm:text-base text-slate-600 mt-1.5">
                Acesso gratuito para pesquisas diárias ou plano indicativo de
                2,99 €/mês com monitorização avançada e filtro anti-avaliação
                falsa completo.
              </p>
            </div>

            {/* Billing Cycle Segmented Control */}
            <div
              role="group"
              aria-label="Periodicidade de faturação"
              className="inline-flex items-center p-1 bg-slate-200/75 rounded-xl self-start sm:self-auto"
            >
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  billingCycle === 'monthly'
                    ? 'bg-white text-[#0B253A] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B253A]'
                }`}
              >
                Mensal
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('annual')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  billingCycle === 'annual'
                    ? 'bg-white text-[#0B253A] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B253A]'
                }`}
              >
                Anual (−20%)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
            {PRICING_TIERS.map((tier) => {
              const displayedPrice =
                billingCycle === 'monthly'
                  ? tier.monthlyPriceEur
                  : tier.annualMonthlyEquivalentEur;

              return (
                <div
                  key={tier.id}
                  className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors ${
                    tier.highlighted
                      ? 'bg-[#0B253A] text-white border border-[#0B253A]'
                      : 'bg-white text-[#0B192C] border border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="font-display text-xl font-bold">
                        {tier.name}
                      </h4>
                      {tier.highlighted && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#10B981]">
                          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Valor Indicativo</span>
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-sm mt-2 leading-relaxed ${
                        tier.highlighted ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {tier.tagline}
                    </p>

                    <div
                      className={`mt-6 pb-6 border-b flex items-baseline gap-2 ${
                        tier.highlighted ? 'border-white/15' : 'border-slate-200'
                      }`}
                    >
                      <span className="font-mono text-3xl sm:text-4xl font-bold tabular-nums">
                        {displayedPrice === 0
                          ? '0 €'
                          : formatEuro(displayedPrice)}
                      </span>
                      <span
                        className={`text-xs sm:text-sm ${
                          tier.highlighted ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        / mês
                        {billingCycle === 'annual' && tier.monthlyPriceEur > 0
                          ? ' (faturado anualmente)'
                          : ''}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {tier.features.map((feat) => (
                        <li
                          key={feat.label}
                          className="flex items-start gap-2.5 text-sm"
                        >
                          {feat.included ? (
                            <Check
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                tier.highlighted
                                  ? 'text-[#10B981]'
                                  : 'text-[#059669]'
                              }`}
                              aria-hidden="true"
                            />
                          ) : (
                            <Minus
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                tier.highlighted
                                  ? 'text-slate-500'
                                  : 'text-slate-300'
                              }`}
                              aria-hidden="true"
                            />
                          )}
                          <span
                            className={
                              feat.included
                                ? ''
                                : tier.highlighted
                                ? 'text-slate-400'
                                : 'text-slate-400'
                            }
                          >
                            {feat.label}
                            {feat.note && (
                              <span
                                className={`ml-1.5 text-xs ${
                                  tier.highlighted
                                    ? 'text-slate-300'
                                    : 'text-slate-500'
                                }`}
                              >
                                ({feat.note})
                              </span>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => onSelectPlan(tier.name)}
                      className={`w-full py-3 px-4 rounded-xl text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                        tier.highlighted
                          ? 'bg-[#059669] hover:bg-[#047857] text-white'
                          : 'bg-[#F2F6FA] hover:bg-[#E6EEF5] text-[#0B253A]'
                      }`}
                    >
                      {tier.ctaLabel}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
