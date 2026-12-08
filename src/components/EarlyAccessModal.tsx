import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { PickSmartLogo } from './PickSmartLogo';

interface EarlyAccessModalProps {
  isOpen: boolean;
  initialPlan: string | null;
  onClose: () => void;
  onGoToContactSection: () => void;
}

export function EarlyAccessModal({
  isOpen,
  initialPlan,
  onClose,
  onGoToContactSection,
}: EarlyAccessModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [profile, setProfile] = useState<
    'Comprador' | 'Parceiro / Retalhista' | 'Investidor / ISCTE'
  >('Comprador');
  const [selectedPlan, setSelectedPlan] = useState(
    'PickSmart Essencial (Gratuito)'
  );
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialPlan) {
      setSelectedPlan(
        initialPlan.includes('Premium')
          ? 'PickSmart Premium (2,99 €/mês)'
          : 'PickSmart Essencial (Gratuito)'
      );
      setSubmitted(false);
    }
  }, [initialPlan]);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg(null);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (trimmedName.length < 2) {
      setErrorMsg('Por favor, indique o seu nome completo.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setErrorMsg('Por favor, introduza um endereço de e-mail válido.');
      return;
    }

    setErrorMsg(null);
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B253A]/65 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="early-access-modal-title"
    >
      <div
        className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-6 sm:p-8 shadow-xl max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <PickSmartLogo className="w-7 h-7 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-[#059669]">
                PickSmart AI · Fase Piloto
              </p>
              <h2
                id="early-access-modal-title"
                className="font-display text-lg sm:text-xl font-bold text-[#0B253A]"
              >
                Acesso Antecipado & Lista de Espera
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de acesso antecipado"
            className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#0B253A] hover:bg-slate-50 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6">
            <div className="p-5 rounded-xl bg-[#ECFDF5] border border-[#10B981]/30 flex items-start gap-3">
              <CheckCircle2
                className="w-5 h-5 text-[#059669] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-base font-bold text-[#0B253A]">
                  Inscrição confirmada na lista prioritária
                </h3>
                <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">
                  Obrigado, <span className="font-semibold">{fullName}</span>.
                  Registámos o seu pedido com o e-mail{' '}
                  <span className="font-mono text-xs">{email}</span> no perfil{' '}
                  <span className="font-semibold">{profile}</span> (
                  {selectedPlan}).
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFullName('');
                  setEmail('');
                  setNotes('');
                }}
                className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#0B253A] cursor-pointer"
              >
                Nova inscrição
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B253A] hover:bg-[#0F3452] rounded-xl transition-colors cursor-pointer"
              >
                Concluir
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Garanta acesso prioritário à demonstração funcional da PickSmart
              AI ou agende contacto com a equipa do Grupo B20 (ISCTE).
            </p>

            <div>
              <label
                htmlFor="modal-name"
                className="block text-xs font-semibold text-[#0B253A] mb-1.5"
              >
                Nome completo
              </label>
              <input
                id="modal-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ex.: Beatriz Carvalho"
                className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-slate-400 focus:outline-none focus:border-[#0B253A] focus:ring-2 focus:ring-[#0B253A]/10"
              />
            </div>

            <div>
              <label
                htmlFor="modal-email"
                className="block text-xs font-semibold text-[#0B253A] mb-1.5"
              >
                E-mail
              </label>
              <input
                id="modal-email"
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
                  htmlFor="modal-profile"
                  className="block text-xs font-semibold text-[#0B253A] mb-1.5"
                >
                  Perfil
                </label>
                <select
                  id="modal-profile"
                  value={profile}
                  onChange={(e) =>
                    setProfile(
                      e.target.value as
                        | 'Comprador'
                        | 'Parceiro / Retalhista'
                        | 'Investidor / ISCTE'
                    )
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#0B192C] focus:outline-none focus:border-[#0B253A]"
                >
                  <option value="Comprador">Comprador</option>
                  <option value="Parceiro / Retalhista">
                    Parceiro / Retalhista
                  </option>
                  <option value="Investidor / ISCTE">Investidor / ISCTE</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="modal-plan"
                  className="block text-xs font-semibold text-[#0B253A] mb-1.5"
                >
                  Plano pretendido
                </label>
                <select
                  id="modal-plan"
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
                htmlFor="modal-notes"
                className="block text-xs font-semibold text-[#0B253A] mb-1.5"
              >
                Nota ou interesse específico (opcional)
              </label>
              <textarea
                id="modal-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex.: Interesse em testar alertas de preço ou validar o projeto piloto."
                className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-slate-400 focus:outline-none focus:border-[#0B253A] resize-none"
              />
            </div>

            {errorMsg && (
              <p className="text-xs font-medium text-red-700" role="alert">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl text-sm font-semibold text-white bg-[#059669] hover:bg-[#047857] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B253A] focus-visible:ring-offset-2"
            >
              Confirmar Acesso Antecipado
            </button>

            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToContactSection();
                }}
                className="text-xs font-medium text-slate-500 hover:text-[#0B253A] underline underline-offset-4 cursor-pointer"
              >
                Ir para a secção completa de FAQ & Contactos
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
