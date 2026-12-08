import { ArrowRight, CheckCircle2, Quote, ShieldCheck, Truck } from 'lucide-react';
import {
  SOCIAL_PROOF_CASES,
  SOCIAL_PROOF_INDICATORS,
} from '../data/picksmartData';

interface SocialProofSectionProps {
  onEarlyAccessClick: () => void;
}

const INDICATOR_ICONS = [ShieldCheck, Truck, CheckCircle2];

export function SocialProofSection({
  onEarlyAccessClick,
}: SocialProofSectionProps) {
  return (
    <section
      id="casos-praticos"
      className="py-16 sm:py-20 bg-white border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Value & Impact Indicators Bar */}
        <div className="rounded-2xl bg-[#0B253A] text-white p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:divide-x md:divide-white/15">
            {SOCIAL_PROOF_INDICATORS.map((indicator, index) => {
              const Icon = INDICATOR_ICONS[index] ?? ShieldCheck;
              return (
                <div
                  key={indicator.title}
                  className={index > 0 ? 'md:pl-6' : ''}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon
                      className="w-5 h-5 text-[#10B981] shrink-0"
                      aria-hidden="true"
                    />
                    <h2 className="font-display text-sm sm:text-base font-bold text-white">
                      {indicator.title}
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                    {indicator.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Target Audience Testimonials & Practical Cases */}
        <div className="mt-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-3xl">
              <p className="text-xs sm:text-sm font-semibold text-[#059669] tracking-wide mb-2">
                Prova Social & Casos Práticos
              </p>
              <h2
                className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B253A]"
                style={{ textWrap: 'balance' }}
              >
                Poupança real para diferentes perfis de comprador.
              </h2>
              <p className="text-base text-slate-600 mt-2.5 leading-relaxed">
                Cenários concretos que demonstram porque o preço base mais baixo
                nem sempre representa a melhor compra final.
              </p>
            </div>

            <button
              type="button"
              onClick={onEarlyAccessClick}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B253A] hover:text-[#059669] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Testar no acesso antecipado</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SOCIAL_PROOF_CASES.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-[#0F3452]">
                    {item.personaTag}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#0B253A] mt-2 leading-snug">
                    {item.scenarioTitle}
                  </h3>

                  <div className="mt-4 space-y-3 text-sm text-slate-600 leading-relaxed">
                    <div>
                      <span className="text-xs font-semibold text-slate-500 block">
                        Desafio inicial
                      </span>
                      <p className="mt-0.5">{item.beforeProblem}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[#059669] block">
                        Intervenção PickSmart AI
                      </span>
                      <p className="mt-0.5 text-slate-700">
                        {item.pickSmartSolution}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200">
                  <p className="font-mono text-xs sm:text-sm font-semibold text-[#059669] tabular-nums">
                    {item.outcomeMetric}
                  </p>
                  <div className="mt-3 flex items-center gap-2 text-xs text-slate-600">
                    <Quote
                      className="w-3.5 h-3.5 text-slate-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-[#0B253A] font-semibold">
                        {item.personName}
                      </strong>{' '}
                      · {item.personRole}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
