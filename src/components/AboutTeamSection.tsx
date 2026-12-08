import { useState } from 'react';
import { Camera, UserRound } from 'lucide-react';
import { CORE_VALUES, TEAM_AREA_GROUPS } from '../data/picksmartData';

type AreaFilter = 'ALL' | 'MATD' | 'DSA' | 'TDA';

export function AboutTeamSection() {
  const [areaFilter, setAreaFilter] = useState<AreaFilter>('ALL');

  const visibleGroups =
    areaFilter === 'ALL'
      ? TEAM_AREA_GROUPS
      : TEAM_AREA_GROUPS.filter((group) => group.trackCode === areaFilter);

  return (
    <section
      id="equipa"
      className="py-16 sm:py-24 bg-white border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* History, Purpose, Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-slate-200">
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-semibold text-[#059669] tracking-wide mb-2">
              Sobre Nós & Equipa · Grupo B20
            </p>
            <h2
              className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B253A]"
              style={{ textWrap: 'balance' }}
            >
              Da frustração de comprar online à decisão clara e auditada.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-4 leading-relaxed">
              A PickSmart AI nasceu no âmbito da unidade curricular de{' '}
              <span className="font-semibold text-[#0B253A]">
                Empreendedorismo e Inovação I no ISCTE
              </span>
              , quando o Grupo B20 identificou um padrão comum: horas perdidas
              entre dezenas de lojas, surpresas com portes na finalização da
              compra e dificuldade em distinguir avaliações genuínas de ruído
              manipulado.
            </p>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              O nosso propósito é devolver tempo, poupança e confiança aos
              consumidores através de uma arquitetura que cruza modelação
              matemática, ciência de dados e engenharia web num único ponto de
              decisão.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 content-start">
            <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200 h-full">
              <p className="text-xs font-semibold text-[#0F3452]">Missão</p>
              <h3 className="font-display text-lg font-bold text-[#0B253A] mt-2">
                Simplificar a decisão de compra com dados auditados
              </h3>
              <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                Eliminar a paralisia de escolha revelando o preço total real com
                portes, a autenticidade das avaliações e a fiabilidade verificada
                de cada loja em segundos.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200 h-full">
              <p className="text-xs font-semibold text-[#059669]">Visão</p>
              <h3 className="font-display text-lg font-bold text-[#0B253A] mt-2">
                Tornar-se a referência de confiança no e-commerce ibérico
              </h3>
              <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                Estabelecer um padrão transparente entre compradores e lojas
                online, onde a qualidade real do produto e o rigor pós-venda
                prevalecem sobre o investimento publicitário.
              </p>
            </div>
          </div>
        </div>

        {/* 4 Core Values */}
        <div className="py-12 border-b border-slate-200">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B253A] mb-6">
            Os nossos valores
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((value, idx) => (
              <div
                key={value.title}
                className="p-5 rounded-xl bg-white border border-slate-200"
              >
                <p className="font-mono text-xs font-semibold text-[#059669] tabular-nums">
                  0{idx + 1}.
                </p>
                <h4 className="font-display text-base font-bold text-[#0B253A] mt-1.5">
                  {value.title}
                </h4>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Multidisciplinary Team Grupo B20 Grouped by Area */}
        <div className="pt-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B253A]">
                Equipa Multidisciplinar · Grupo B20 (ISCTE)
              </h3>
              <p className="text-sm sm:text-base text-slate-600 mt-1.5">
                Sete estudantes organizados por especialidade técnica entre MATD,
                DSA e TDA.
              </p>
            </div>

            {/* Interactive Area Filter */}
            <div
              role="group"
              aria-label="Filtrar equipa por área de curso"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl self-start md:self-auto max-w-full"
            >
              {(['ALL', 'MATD', 'DSA', 'TDA'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setAreaFilter(code)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] ${
                    areaFilter === code
                      ? 'bg-white text-[#0B253A] shadow-sm'
                      : 'text-slate-600 hover:text-[#0B253A]'
                  }`}
                >
                  {code === 'ALL' ? 'Todas as Áreas (7)' : code}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            {visibleGroups.map((group) => (
              <div
                key={group.trackCode}
                className="p-6 sm:p-8 rounded-2xl bg-[#F8FAFC] border border-slate-200"
              >
                <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-2 pb-5 border-b border-slate-200">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-[#059669]">
                        {group.trackCode}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>ISCTE-IUL</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {group.members.length} elementos
                      </span>
                    </div>
                    <h4 className="font-display text-lg sm:text-xl font-bold text-[#0B253A] mt-1">
                      {group.trackFullName}
                    </h4>
                  </div>
                  <p className="text-sm text-slate-600 max-w-xl">
                    {group.areaResponsibility}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {group.members.map((member) => (
                    <article
                      key={member.id}
                      className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col"
                    >
                      {/* Clean Portrait Photography Placeholder Frame */}
                      <div
                        className="relative aspect-[4/3] bg-gradient-to-br from-[#F2F6FA] to-[#E6EEF5] border-b border-slate-200 flex flex-col items-center justify-center p-5 text-center"
                        role="img"
                        aria-label={`Moldura preparada para fotografia de ${member.name}`}
                      >
                        <div className="w-16 h-16 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-xs">
                          <UserRound
                            className="w-7 h-7 text-[#0B253A]/75"
                            aria-hidden="true"
                          />
                        </div>
                        <div className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                          <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Fotografia · {member.initials}</span>
                        </div>
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                            <span className="font-mono font-semibold text-[#059669]">
                              {member.trackCode}
                            </span>
                            <span className="font-mono tabular-nums text-slate-600">
                              {member.studentNumber}
                            </span>
                          </div>
                          <h5 className="font-display text-base sm:text-lg font-bold text-[#0B253A] mt-1.5">
                            {member.name}
                          </h5>
                          <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                            {member.role}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
