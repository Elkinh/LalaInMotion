import React, { useState, useEffect } from 'react';
import { ActiveView } from '../types';
import { Menu, X, ArrowUpRight, MessageCircle, ArrowLeft } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

interface HeaderProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  onOpenBooking: (serviceTitle: string, category: 'empresas' | 'personas' | 'general') => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  setActiveView,
  onOpenBooking,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (view: ActiveView) => {
    trackEvent({
      eventType: 'nav_click',
      elementId: `header_nav_${view}`,
      elementText: view,
      category: 'navigation',
    });
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0F383B]/95 backdrop-blur-md shadow-lg py-3 border-b border-[#1A5357]'
          : 'bg-gradient-to-b from-[#0F383B]/90 via-[#0F383B]/60 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand & Return Button */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => handleNav('selector')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-stone-200 hover:text-white text-xs font-medium border border-white/15 transition-all"
            title="Volver a la selección de perfil"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#E5A823]" />
            <span className="hidden sm:inline">Cambiar Perfil</span>
          </button>

          <button
            onClick={() => handleNav('selector')}
            className="group flex items-center gap-2 text-white font-display text-xl sm:text-2xl font-bold tracking-tight"
          >
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#E5A823] text-[#0F383B] flex items-center justify-center font-black text-base sm:text-lg group-hover:scale-105 transition-transform">
              L
            </span>
            <span className="tracking-wide">
              Lala<span className="text-[#E5A823] font-light italic">InMotion</span>
            </span>
          </button>
        </div>

        {/* Navigation Links (Desktop: Portafolio & Sobre Mí) */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-200">
          <button
            onClick={() => handleNav('portafolio')}
            className={`hover:text-[#E5A823] transition-colors ${
              activeView === 'portafolio' ? 'text-[#E5A823] font-bold border-b-2 border-[#E5A823] pb-0.5' : ''
            }`}
          >
            Portafolio
          </button>
          <button
            onClick={() => handleNav('acerca')}
            className={`hover:text-[#E5A823] transition-colors ${
              activeView === 'acerca' ? 'text-[#E5A823] font-bold border-b-2 border-[#E5A823] pb-0.5' : ''
            }`}
          >
            Sobre Mí
          </button>
        </nav>

        {/* Primary CTA (WhatsApp) */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => {
              trackEvent({
                eventType: 'contact_click',
                elementId: 'header_whatsapp_desktop',
                elementText: 'Contacto Directo',
                category: 'header_contact',
              });
              onOpenBooking('Asesoría Directa por WhatsApp', 'general');
            }}
            className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E5A823] hover:bg-[#D99B26] text-[#0F383B] font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-xl transition-all duration-300 active:scale-95"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Contacto Directo</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => {
            trackEvent({
              eventType: 'button_click',
              elementId: 'header_mobile_menu_toggle',
              elementText: mobileMenuOpen ? 'close' : 'open',
              category: 'mobile_navigation',
            });
            setMobileMenuOpen(!mobileMenuOpen);
          }}
          className="md:hidden p-2 text-stone-200 hover:text-white rounded-lg focus:outline-none"
          aria-label="Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A2E31] border-b border-[#1A5357] px-6 py-6 space-y-4 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-3 text-stone-200 font-medium">
            <button
              onClick={() => handleNav('portafolio')}
              className={`text-left py-2 hover:text-[#E5A823] ${
                activeView === 'portafolio' ? 'text-[#E5A823] font-bold' : ''
              }`}
            >
              Portafolio
            </button>
            <button
              onClick={() => handleNav('acerca')}
              className={`text-left py-2 hover:text-[#E5A823] ${
                activeView === 'acerca' ? 'text-[#E5A823] font-bold' : ''
              }`}
            >
              Sobre Mí
            </button>
            <button
              onClick={() => handleNav('selector')}
              className="text-left py-2 text-[#E5A823] font-bold pt-2 border-t border-white/10"
            >
              ← Cambiar de Perfil
            </button>
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                trackEvent({
                  eventType: 'contact_click',
                  elementId: 'header_whatsapp_mobile',
                  elementText: 'Contacto Directo Mobile',
                  category: 'header_contact',
                });
                setMobileMenuOpen(false);
                onOpenBooking('Agendar por WhatsApp', 'general');
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#E5A823] text-[#0F383B] font-bold text-xs uppercase tracking-wider shadow-lg"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Contacto Directo</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

