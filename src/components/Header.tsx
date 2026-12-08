import React, { useState, useEffect } from 'react';
import { ActiveView } from '../types';
import { Menu, X, ArrowUpRight, MessageCircle, ChevronDown } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { ASSETS } from '../data/portfolioData';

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
  const [proyectosDropdownOpen, setProyectosDropdownOpen] = useState(false);
  const [artistDropdownOpen, setArtistDropdownOpen] = useState(false);
  const [rutasDropdownOpen, setRutasDropdownOpen] = useState(false);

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
    setProyectosDropdownOpen(false);
    setArtistDropdownOpen(false);
    setRutasDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0F2A33]/95 backdrop-blur-md shadow-lg py-3 border-b border-[#163E48]'
          : 'bg-gradient-to-b from-[#0F2A33]/90 via-[#0F2A33]/60 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => handleNav('selector')}
            className="group flex items-center gap-3 text-white font-display text-xl sm:text-2xl font-bold tracking-tight"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white shadow-md flex items-center justify-center shrink-0 border-2 border-white/30 group-hover:scale-105 transition-transform overflow-hidden">
              <img
                src={ASSETS.logo}
                alt="Lala In Motion Logo"
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="tracking-wide">
              Lala<span className="text-[#8ACBE3] font-light italic">InMotion</span>
            </span>
          </button>
        </div>

        {/* Navigation Links (Desktop: Book, Proyectos [Dropdown], Perfil Artístico [Dropdown], Sobre Mí) */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-stone-200">
          {/* Submenu Dropdown for Rutas */}
          <div
            className="relative py-2"
            onMouseEnter={() => setRutasDropdownOpen(true)}
            onMouseLeave={() => setRutasDropdownOpen(false)}
          >
            <button
              onClick={() => setRutasDropdownOpen(!rutasDropdownOpen)}
              className={`flex items-center gap-1.5 hover:text-[#8ACBE3] transition-colors ${
                activeView === 'empresas' || activeView === 'personas'
                  ? 'text-[#8ACBE3] font-bold border-b-2 border-[#8ACBE3] pb-0.5'
                  : ''
              }`}
            >
              <span>Rutas</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${rutasDropdownOpen ? 'rotate-180 text-[#8ACBE3]' : 'text-stone-400'}`} />
            </button>

            {rutasDropdownOpen && (
              <div className="absolute top-full left-0 w-48 bg-[#0F2A33] border border-[#163E48] rounded-xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <button
                  onClick={() => handleNav('empresas')}
                  className={`w-full text-left px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-white/10 ${
                    activeView === 'empresas' ? 'text-[#8ACBE3] bg-white/5 font-bold' : 'text-stone-200 hover:text-white'
                  }`}
                >
                  Empresas
                </button>
                <button
                  onClick={() => handleNav('personas')}
                  className={`w-full text-left px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-white/10 ${
                    activeView === 'personas' ? 'text-[#8ACBE3] bg-white/5 font-bold' : 'text-stone-200 hover:text-white'
                  }`}
                >
                  Personas
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => handleNav('book')}
            className={`hover:text-[#8ACBE3] transition-colors ${
              activeView === 'book' ? 'text-[#8ACBE3] font-bold border-b-2 border-[#8ACBE3] pb-0.5' : ''
            }`}
          >
            Book
          </button>

          {/* Submenu Dropdown for Proyectos (Reel, En Escena) */}
          <div
            className="relative py-2"
            onMouseEnter={() => setProyectosDropdownOpen(true)}
            onMouseLeave={() => setProyectosDropdownOpen(false)}
          >
            <button
              onClick={() => setProyectosDropdownOpen(!proyectosDropdownOpen)}
              className={`flex items-center gap-1.5 hover:text-[#8ACBE3] transition-colors ${
                activeView === 'reel' || activeView === 'en-escena'
                  ? 'text-[#8ACBE3] font-bold border-b-2 border-[#8ACBE3] pb-0.5'
                  : ''
              }`}
            >
              <span>Proyectos</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${proyectosDropdownOpen ? 'rotate-180 text-[#8ACBE3]' : 'text-stone-400'}`} />
            </button>

            {/* Proyectos Submenu Card */}
            {proyectosDropdownOpen && (
              <div className="absolute top-full left-0 w-56 bg-[#0F2A33] border border-[#163E48] rounded-xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <button
                  onClick={() => handleNav('reel')}
                  className={`w-full text-left px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-white/10 flex items-center justify-between ${
                    activeView === 'reel' ? 'text-[#8ACBE3] bg-white/5 font-bold' : 'text-stone-200 hover:text-white'
                  }`}
                >
                  <span>Reel</span>
                  {activeView === 'reel' && <span className="w-1.5 h-1.5 rounded-full bg-[#8ACBE3]" />}
                </button>

                <button
                  onClick={() => handleNav('en-escena')}
                  className={`w-full text-left px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-white/10 flex items-center justify-between ${
                    activeView === 'en-escena' ? 'text-[#8ACBE3] bg-white/5 font-bold' : 'text-stone-200 hover:text-white'
                  }`}
                >
                  <span>En Escena</span>
                  {activeView === 'en-escena' && <span className="w-1.5 h-1.5 rounded-full bg-[#8ACBE3]" />}
                </button>
              </div>
            )}
          </div>

          {/* Submenu Dropdown for Perfil Artístico (Artist Statement, Filosofía Del Movimiento) */}
          <div
            className="relative py-2"
            onMouseEnter={() => setArtistDropdownOpen(true)}
            onMouseLeave={() => setArtistDropdownOpen(false)}
          >
            <button
              onClick={() => setArtistDropdownOpen(!artistDropdownOpen)}
              className={`flex items-center gap-1.5 hover:text-[#8ACBE3] transition-colors ${
                activeView === 'artistico' || activeView === 'filosofia'
                  ? 'text-[#8ACBE3] font-bold border-b-2 border-[#8ACBE3] pb-0.5'
                  : ''
              }`}
            >
              <span>Perfil Artístico</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${artistDropdownOpen ? 'rotate-180 text-[#8ACBE3]' : 'text-stone-400'}`} />
            </button>

            {/* Perfil Artístico Submenu Card */}
            {artistDropdownOpen && (
              <div className="absolute top-full left-0 w-64 bg-[#0F2A33] border border-[#163E48] rounded-xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <button
                  onClick={() => handleNav('artistico')}
                  className={`w-full text-left px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-white/10 flex items-center justify-between ${
                    activeView === 'artistico' ? 'text-[#8ACBE3] bg-white/5 font-bold' : 'text-stone-200 hover:text-white'
                  }`}
                >
                  <span>Artist statement</span>
                  {activeView === 'artistico' && <span className="w-1.5 h-1.5 rounded-full bg-[#8ACBE3]" />}
                </button>

                <button
                  onClick={() => handleNav('filosofia')}
                  className={`w-full text-left px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-white/10 flex items-center justify-between ${
                    activeView === 'filosofia' ? 'text-[#8ACBE3] bg-white/5 font-bold' : 'text-stone-200 hover:text-white'
                  }`}
                >
                  <span>Filosofía del movimiento</span>
                  {activeView === 'filosofia' && <span className="w-1.5 h-1.5 rounded-full bg-[#76CBB0]" />}
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => handleNav('acerca')}
            className={`hover:text-[#8ACBE3] transition-colors ${
              activeView === 'acerca' ? 'text-[#8ACBE3] font-bold border-b-2 border-[#8ACBE3] pb-0.5' : ''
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
            className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2E7D68] hover:bg-[#256655] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-xl transition-all duration-300 active:scale-95"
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
        <div className="md:hidden bg-[#0F2A33] border-b border-[#163E48] px-6 py-6 space-y-4 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-3 text-stone-200 font-medium">
            <div className="border-b border-white/10 pb-3 pt-1 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#8ACBE3] flex items-center gap-1.5">
                <span>Rutas</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#8ACBE3]" />
              </div>
              <div className="pl-3 flex flex-col gap-2 pt-1">
                <button
                  onClick={() => handleNav('empresas')}
                  className={`text-left py-1 text-sm hover:text-[#8ACBE3] ${
                    activeView === 'empresas' ? 'text-[#8ACBE3] font-bold' : 'text-stone-300'
                  }`}
                >
                  Empresas
                </button>
                <button
                  onClick={() => handleNav('personas')}
                  className={`text-left py-1 text-sm hover:text-[#8ACBE3] ${
                    activeView === 'personas' ? 'text-[#8ACBE3] font-bold' : 'text-stone-300'
                  }`}
                >
                  Personas
                </button>
              </div>
            </div>

            <button
              onClick={() => handleNav('book')}
              className={`text-left py-2 hover:text-[#8ACBE3] border-b border-white/10 ${
                activeView === 'book' ? 'text-[#8ACBE3] font-bold' : ''
              }`}
            >
              Book
            </button>

            {/* Proyectos Submenu Group */}
            <div className="border-b border-white/10 pb-3 pt-1 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#8ACBE3] flex items-center gap-1.5">
                <span>Proyectos</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#8ACBE3]" />
              </div>
              <div className="pl-3 flex flex-col gap-2 pt-1">
                <button
                  onClick={() => handleNav('reel')}
                  className={`text-left py-1 text-sm hover:text-[#8ACBE3] flex items-center gap-2 ${
                    activeView === 'reel' ? 'text-[#8ACBE3] font-bold' : 'text-stone-300'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8ACBE3]/60" />
                  <span>Reel</span>
                </button>
                <button
                  onClick={() => handleNav('en-escena')}
                  className={`text-left py-1 text-sm hover:text-[#8ACBE3] flex items-center gap-2 ${
                    activeView === 'en-escena' ? 'text-[#8ACBE3] font-bold' : 'text-stone-300'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8ACBE3]/60" />
                  <span>En Escena</span>
                </button>
              </div>
            </div>

            {/* Perfil Artístico Submenu Group */}
            <div className="border-b border-white/10 pb-3 pt-1 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#8ACBE3] flex items-center gap-1.5">
                <span>Perfil Artístico</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#8ACBE3]" />
              </div>
              <div className="pl-3 flex flex-col gap-2 pt-1">
                <button
                  onClick={() => handleNav('artistico')}
                  className={`text-left py-1 text-sm hover:text-[#8ACBE3] flex items-center gap-2 ${
                    activeView === 'artistico' ? 'text-[#8ACBE3] font-bold' : 'text-stone-300'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8ACBE3]/60" />
                  <span>Artist statement</span>
                </button>
                <button
                  onClick={() => handleNav('filosofia')}
                  className={`text-left py-1 text-sm hover:text-[#8ACBE3] flex items-center gap-2 ${
                    activeView === 'filosofia' ? 'text-[#8ACBE3] font-bold' : 'text-stone-300'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#76CBB0]/60" />
                  <span>Filosofía del movimiento</span>
                </button>
              </div>
            </div>

            <button
              onClick={() => handleNav('acerca')}
              className={`text-left py-2 hover:text-[#8ACBE3] ${
                activeView === 'acerca' ? 'text-[#8ACBE3] font-bold' : ''
              }`}
            >
              Sobre Mí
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
              className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#2E7D68] text-white font-bold text-xs uppercase tracking-wider shadow-lg"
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

