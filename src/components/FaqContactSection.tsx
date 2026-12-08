import { FormEvent, useEffect, useState } from 'react';
import { Building2, CheckCircle2, ChevronDown, Mail } from 'lucide-react';
import { FAQ_ITEMS } from '../data/picksmartData';

interface FaqContactSectionProps {
  preselectedPlan: string | null;
}

export function FaqContactSection({ preselectedPlan }: FaqContactSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [profile, setProfile] = useState<'Comprador' | 'Parceiro / Investidor'>(
    'Comprador'
  );
  const [selectedPlan, setSelectedPlan] = useState(
    'PickSmart Essencial (Gratuito)'
  );
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedPlan) {
      setSelectedPlan(
        preselectedPlan.includes('Premium')
          ? 'PickSmart Premium (2,99 €/mês)'
          : 'PickSmart Essencial (Gratuito)'
      );
      setSubmitted(false);
    }
  }, [preselectedPlan]);

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? '' : id));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (trimmedName.length < 2) {
      setFormError('Por favor, indique o seu nome completo.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setFormError('Por favor, introduza um endereço de e-mail válido.');
      return;
    }

    setFormError(null);
    setSubmitted(true);
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Objective FAQ Accordion + Institutional Context */}
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-semibold text-[#059669] tracking-wide mb-2">
              FAQ & Contactos
            </p>
            <h2
              className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B253A]"
              style={{ textWrap: 'balance' }}
            >
              Perguntas frequentes sobre rigor, segurança e transparência.
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              Tudo o que precisa de saber sobre o cálculo de portes, os
              indicadores de segurança de loja, o resumo de avaliações e a
              independência do nosso modelo de negócio.
            </p>

            <div className="mt-8 space-y-3">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => handleToggleFaq(item.id)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
                    >
                      <div>
                        <span className="text-xs font-medium text-[#059669] block mb-0.5">
                          {item.category}
                        </span>
                        <span className="font-display text-sm sm:text-base font-bold text-[#0B253A]">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#0B253A]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Institutional Contact Details */}
            <div className="mt-8 p-6 rounded-2xl bg-white border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <Building2
                  className="w-5 h-5 text-[#0B253A] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0B253A]">
                    Projeto Académico ISCTE
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    Empreendedorismo e Inovação I · Grupo B20 · Av. das Forças
                    Armadas, Lisboa
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="w-5 h-5 text-[#059669] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0B253A]">
                    Contacto Institucional
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    Equipa B20 para parcerias piloto, validação académica ou
                    investidores.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Early Access Waitlist & Contact Form */}
          <div
            id="lista-acesso"
            className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm"
          >
            <p className="text-xs font-semibold text-[#059669] tracking-wide">
              Contactos & Lista de Acesso Antecipado
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B253A] mt-1.5">
              Fale connosco ou peça acesso antecipado
            </h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Quer testar a plataforma em primeira mão ou explorar uma parceria
              com o Grupo B20? Deixe os seus dados abaixo.
            </p>

            {submitted ? (
              <div className="mt-6 p-5 rounded-xl bg-[#ECFDF5] border border-[#10B981]/30">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#059669] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-display text-base font-bold text-[#0B253A]">
                      Mensagem e registo recebidos
                    </h4>
                    <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">
                      Obrigado, <span className="font-semibold">{fullName}</span>.
                      O contacto{' '}
                      <span className="font-mono text-xs">{email}</span> ficou
                      registado com o perfil{' '}
                      <span className="font-semibold">{profile}</span> (
                      {selectedPlan}).
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFullName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="mt-4 text-xs font-semibold text-[#0B253A] underline underline-offset-4 hover:text-[#059669] cursor-pointer"
                    >
                      Enviar nova mensagem
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="waitlist-name"
                    className="block text-xs font-semibold text-[#0B253A] mb-1.5"
                  >
                    Nome
                  </label>
                  <input
                    id="waitlist-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ex.: Mariana Almeida"
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-slate-400 focus:outline-none focus:border-[#0B253A] focus:ring-2 focus:ring-[#0B253A]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="waitlist-email"
                    className="block text-xs font-semibold text-[#0B253A] mb-1.5"
                  >
                    E-mail
                  </label>
                  <input
                    id="waitlist-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nome@exemplo.pt"
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-slate-400 focus:outline-none focus:border-[#0B253A] focus:ring-2 focus:ring-[#0B253A]/10"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="waitlist-profile"
                      className="block text-xs font-semibold text-[#0B253A] mb-1.5"
                    >
                      Perfil
                    </label>
                    <select
                      id="waitlist-profile"
                      value={profile}
                      onChange={(e) =>
                        setProfile(
                          e.target.value as 'Comprador' | 'Parceiro / Investidor'
                        )
                      }
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#0B192C] focus:outline-none focus:border-[#0B253A]"
                    >
                      <option value="Comprador">Comprador</option>
                      <option value="Parceiro / Investidor">
                        Parceiro / Investidor
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="waitlist-plan"
                      className="block text-xs font-semibold text-[#0B253A] mb-1.5"
                    >
                      Plano de interesse
                    </label>
                    <select
                      id="waitlist-plan"
                      value={selectedPlan}
                      onChange={(e) => setSelectedPlan(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#0B253A] focus:outline-none focus:border-[#0B253A]"
                    >
                      <option value="PickSmart Essencial (Gratuito)">
                        Essencial (Gratuito)
                      </option>
                      <option value="PickSmart Premium (2,99 €/mês)">
                        Premium (2,99 €/mês)
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="waitlist-message"
                    className="block text-xs font-semibold text-[#0B253A] mb-1.5"
                  >
                    Mensagem
                  </label>
                  <textarea
                    id="waitlist-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Partilhe dúvidas, categorias prioritárias ou propostas de parceria..."
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-slate-400 focus:outline-none focus:border-[#0B253A] focus:ring-2 focus:ring-[#0B253A]/10 resize-none"
                  />
                </div>

                {formError && (
                  <p className="text-xs font-medium text-red-700" role="alert">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl text-sm font-semibold text-white bg-[#059669] hover:bg-[#047857] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B253A] focus-visible:ring-offset-2"
                >
                  Enviar Pedido de Acesso Antecipado
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
