import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/picksmartData';

export function HowItWorksSection() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = WORKFLOW_STEPS[activeStepIndex];

  return (
    <section
      id="como-funciona"
      className="py-16 sm:py-24 bg-white border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold text-[#059669] tracking-wide mb-2">
            Como Funciona
          </p>
          <h2
            className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B253A]"
            style={{ textWrap: 'balance' }}
          >
            Da pesquisa vaga à decisão fundamentada em três etapas.
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Em vez de dezenas de links patrocinados, a PickSmart AI estrutura o
            processo de avaliação técnica, financeira e de segurança antes de lhe
            apresentar a melhor compra.
          </p>
        </div>

        {/* 3-Step Interactive Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Step Selector Cards */}
          <div className="lg:col-span-7 space-y-4">
            {WORKFLOW_STEPS.map((step, index) => {
              const isSelected = index === activeStepIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStepIndex(index)}
                  className={`w-full text-left p-5 sm:p-6 rounded-xl border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] ${
                    isSelected
                      ? 'bg-[#F2F6FA] border-[#0B253A]'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#0B253A]">
                        <span className="font-mono text-[#059669] mr-2 tabular-nums">
                          {step.number}
                        </span>
                        {step.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        {step.summary}
                      </p>
                    </div>
                    <ArrowRight
                      className={`w-5 h-5 shrink-0 mt-1 transition-transform duration-150 ${
                        isSelected
                          ? 'text-[#059669] translate-x-0.5'
                          : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Step Pipeline Inspector */}
          <div className="lg:col-span-5 bg-[#0B253A] text-white rounded-2xl p-6 sm:p-8">
            <p className="text-xs font-mono text-[#10B981] tabular-nums">
              Etapa {currentStep.number} · {currentStep.shortLabel}
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold mt-2 leading-snug">
              {currentStep.title}
            </h3>
            <p className="text-sm text-slate-200 mt-3 leading-relaxed">
              {currentStep.detail}
            </p>

            <div className="mt-6 pt-6 border-t border-white/15 space-y-4">
              <div>
                <p className="text-xs font-medium text-slate-300">
                  Entrada analisada
                </p>
                <p className="font-mono text-xs sm:text-sm text-white bg-white/10 rounded-lg px-3.5 py-2.5 mt-1.5">
                  {currentStep.sampleInput}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#10B981]">
                  Resultado produzido
                </p>
                <p className="font-mono text-xs sm:text-sm text-emerald-50 bg-[#059669]/25 border border-[#10B981]/30 rounded-lg px-3.5 py-2.5 mt-1.5">
                  {currentStep.sampleOutput}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
