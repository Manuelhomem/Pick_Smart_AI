import { NavSectionId } from '../types/picksmart';
import { PickSmartLogo } from './PickSmartLogo';

interface FooterProps {
  onNavigate: (sectionId: NavSectionId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0B253A] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          {/* Brand & Academic Institutional Summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <div className="bg-white rounded-lg p-1.5">
                <PickSmartLogo className="w-6 h-6" />
              </div>
              <span className="font-display text-lg font-bold text-white tracking-tight">
                PickSmart AI
              </span>
            </div>
            <p className="text-sm text-slate-300 mt-4 leading-relaxed max-w-md">
              Este website representa o projeto académico{' '}
              <span className="text-white font-semibold">PickSmart AI</span>,
              desenvolvido no âmbito da unidade curricular{' '}
              <span className="text-white font-medium">
                Empreendedorismo e Inovação I — ISCTE, Grupo B20
              </span>
              .
            </p>
            <p className="text-xs text-slate-400 mt-3">
              ISCTE — Instituto Universitário de Lisboa · Áreas MATD, DSA e TDA
            </p>
          </div>

          {/* Complete Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Mapa do Website
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li>
                <a
                  href="#inicio"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('inicio');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Início / Plataforma
                </a>
              </li>
              <li>
                <a
                  href="#como-funciona"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('como-funciona');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Como Funciona
                </a>
              </li>
              <li>
                <a
                  href="#planos"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('planos');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Solução, Diferenciação & Planos
                </a>
              </li>
              <li>
                <a
                  href="#equipa"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('equipa');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Sobre Nós & Equipa (Grupo B20)
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('faq');
                  }}
                  className="hover:text-white transition-colors"
                >
                  FAQ & Contactos
                </a>
              </li>
            </ul>
          </div>

          {/* Transparency & Data Governance Notice */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white">
              Nota de Transparência
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-3.5 leading-relaxed">
              As recomendações da PickSmart AI são ordenadas exclusivamente pelo
              custo total com portes incluídos, autenticidade das avaliações e
              segurança verificada da loja. Nenhuma marca ou retalhista pode
              comprar posicionamento preferencial. Eventuais ligações de
              afiliação são assinaladas de forma clara e nunca influenciam o
              algoritmo de recomendação.
            </p>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © 2026 PickSmart AI · Empreendedorismo e Inovação I — ISCTE, Grupo
            B20. Todos os direitos reservados.
          </p>
          <p>Português (PT-PT) · Preços indicativos com IVA incluído</p>
        </div>
      </div>
    </footer>
  );
}
