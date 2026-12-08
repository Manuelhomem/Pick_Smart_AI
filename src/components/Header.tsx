import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NavSectionId } from '../types/picksmart';
import { PickSmartLogo } from './PickSmartLogo';

interface HeaderProps {
  activeSection: NavSectionId;
  onNavigate: (sectionId: NavSectionId) => void;
  onEarlyAccessClick: () => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'inicio', label: 'Plataforma' },
  { id: 'como-funciona', label: 'Como Funciona' },
  { id: 'planos', label: 'Solução & Planos' },
  { id: 'equipa', label: 'Sobre Nós & Equipa' },
  { id: 'faq', label: 'FAQ & Contactos' },
];

export function Header({
  activeSection,
  onNavigate,
  onEarlyAccessClick,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (sectionId: NavSectionId) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark + Custom SVG Logo */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('inicio');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] rounded-md py-1"
        >
          <PickSmartLogo className="w-7 h-7 shrink-0" />
          <span className="font-display text-lg font-bold tracking-tight text-[#0B253A] whitespace-nowrap shrink-0">
            PickSmart AI
          </span>
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] rounded ${
                  isActive
                    ? 'text-[#0B253A] font-semibold'
                    : 'text-slate-600 hover:text-[#0B253A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#059669] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onEarlyAccessClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0B253A] hover:bg-[#0F3452] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2"
          >
            Acesso Antecipado
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#0B253A] hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`block px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#F2F6FA] text-[#0B253A] font-semibold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-[#0B253A]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onEarlyAccessClick();
              }}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0B253A] hover:bg-[#0F3452] rounded-lg transition-colors cursor-pointer"
            >
              Entrar na Lista de Acesso Antecipado
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
