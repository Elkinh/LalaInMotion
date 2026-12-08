import React, { useState, useRef, useEffect } from 'react';
import { Building2, User, ArrowRight, Menu, X, ChevronDown, Volume2, VolumeX } from 'lucide-react';
import { ActiveView } from '../types';
import { trackEvent } from '../lib/analytics';
import { ASSETS } from '../data/portfolioData';
import landingBackgroundVideo from '../assets/videos/landing-background.mp4';

interface LandingSelectorProps {
  onSelectView: (view: ActiveView) => void;
}

export const LandingSelector: React.FC<LandingSelectorProps> = ({ onSelectView }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [proyectosDropdownOpen, setProyectosDropdownOpen] = useState(false);
  const [artistDropdownOpen, setArtistDropdownOpen] = useState(false);
  const [rutasDropdownOpen, setRutasDropdownOpen] = useState(false);
  const [useIframeFallback, setUseIframeFallback] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const driveFileId = '155XIl6zyP7Ud8ELk_AWh-4fV1eun5-fQ';

  // Ensure seamless continuous looping on HTML5 video without visible controls
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const playVideo = () => {
      video.muted = !soundEnabled;
      video.play().catch(() => {});
    };

    const handleEnded = () => {
      video.currentTime = 0;
      playVideo();
    };

    const handlePause = () => {
      if (!video.ended) {
        playVideo();
      }
    };

    video.addEventListener('ended', handleEnded);
    video.addEventListener('pause', handlePause);
    video.addEventListener('loadeddata', playVideo);
    video.addEventListener('canplay', playVideo);

    // Try immediately and again when the remote source is ready.
    playVideo();

    return () => {
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('pause', handlePause);
      video.removeEventListener('loadeddata', playVideo);
      video.removeEventListener('canplay', playVideo);
    };
  }, [soundEnabled, useIframeFallback]);

  // If iframe fallback is triggered, ensure periodic refresh to loop seamlessly
  useEffect(() => {
    if (!useIframeFallback) return;
    const interval = setInterval(() => {
      setIframeKey((prev) => prev + 1);
    }, 25900);
    return () => clearInterval(interval);
  }, [useIframeFallback]);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;

    const nextSoundEnabled = !soundEnabled;
    video.muted = !nextSoundEnabled;
    video.volume = 1;
    setSoundEnabled(nextSoundEnabled);
    video.play().catch(() => {});
  };

  const handleSelect = (view: ActiveView, label: string) => {
    trackEvent({
      eventType: 'button_click',
      elementId: `landing_selector_${view}`,
      elementText: label,
      category: 'landing_selector',
    });
    setMobileMenuOpen(false);
    setProyectosDropdownOpen(false);
    setArtistDropdownOpen(false);
    setRutasDropdownOpen(false);
    onSelectView(view);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#0F2A33] flex flex-col justify-between p-6 sm:p-10 lg:p-16 text-white overflow-hidden select-none">
      {/* Background Horizontal Looping Video from Google Drive - Clean & No Controls */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {useIframeFallback ? (
          <iframe
            key={iframeKey}
            src={`https://drive.google.com/file/d/${driveFileId}/preview?autoplay=1&mute=1&loop=1&controls=0`}
            allow="autoplay; fullscreen"
            className="w-[160vw] h-[160vh] -top-[30vh] -left-[30vw] absolute object-cover filter brightness-85 contrast-105 pointer-events-none border-0 select-none"
            title="Lala In Motion Video de Fondo"
          />
        ) : (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            controls={false}
            disablePictureInPicture
            disableRemotePlayback
            onEnded={() => {
              if (videoRef.current) {
                videoRef.current.currentTime = 0;
                videoRef.current.muted = !soundEnabled;
                videoRef.current.play().catch(() => {});
              }
            }}
            onError={() => setUseIframeFallback(true)}
            className="w-full h-full object-cover object-center transform scale-105 filter brightness-85 contrast-105 transition-opacity duration-700 pointer-events-none"
          >
            {/* Local MP4 avoids Drive's attachment response and viewer autoplay restrictions. */}
            <source
              src={landingBackgroundVideo}
              type="video/mp4"
            />
            {/* Fallback stage stream */}
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-female-dancer-performing-a-routine-on-stage-41525-large.mp4"
              type="video/mp4"
            />
          </video>
        )}
        {/* Subtle crystal-clear overlay: reduced blur and soft gradient for high video sharpness & text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1A20]/50 via-[#0F2A33]/35 to-[#0B1A20]/65 pointer-events-none" />
      </div>

      {/* Top Header Logo & Navigation Menu matching Header.tsx */}
      <header className="relative z-20 w-full max-w-6xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white shadow-xl flex items-center justify-center shrink-0 border-2 border-white/40 overflow-hidden">
            <img
              src={ASSETS.logo}
              alt="Lala In Motion Logo"
              className="w-full h-full object-cover rounded-full"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-display font-extrabold text-xl sm:text-3xl tracking-tight text-white">
            Lala<span className="text-[#8ACBE3] font-light italic">InMotion</span>
          </span>
        </div>

        {/* Desktop Page Selector Menu (matching Header.tsx styling) */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-stone-200">
          <div
            className="relative py-2"
            onMouseEnter={() => setRutasDropdownOpen(true)}
            onMouseLeave={() => setRutasDropdownOpen(false)}
          >
            <button
              onClick={() => setRutasDropdownOpen(!rutasDropdownOpen)}
              className="flex items-center gap-1.5 hover:text-[#8ACBE3] transition-colors"
            >
              <span>Rutas</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${rutasDropdownOpen ? 'rotate-180 text-[#8ACBE3]' : 'text-stone-400'}`} />
            </button>

            {rutasDropdownOpen && (
              <div className="absolute top-full left-0 w-48 bg-[#0F2A33] border border-[#163E48] rounded-xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <button
                  onClick={() => handleSelect('empresas', 'Menú Empresas')}
                  className="w-full text-left px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-stone-200 hover:text-white hover:bg-white/10 transition-colors"
                >
                  Empresas
                </button>
                <button
                  onClick={() => handleSelect('personas', 'Menú Personas')}
                  className="w-full text-left px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-stone-200 hover:text-white hover:bg-white/10 transition-colors"
                >
                  Personas
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => handleSelect('book', 'Menú Book')}
            className="hover:text-[#8ACBE3] transition-colors"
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
              className="flex items-center gap-1.5 hover:text-[#8ACBE3] transition-colors"
            >
              <span>Proyectos</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${proyectosDropdownOpen ? 'rotate-180 text-[#8ACBE3]' : 'text-stone-400'}`} />
            </button>

            {/* Proyectos Submenu Card */}
            {proyectosDropdownOpen && (
              <div className="absolute top-full left-0 w-56 bg-[#0F2A33] border border-[#163E48] rounded-xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <button
                  onClick={() => handleSelect('reel', 'Menú Reel')}
                  className="w-full text-left px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-stone-200 hover:text-white hover:bg-white/10 transition-colors"
                >
                  Reel
                </button>

                <button
                  onClick={() => handleSelect('en-escena', 'Menú En Escena')}
                  className="w-full text-left px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-stone-200 hover:text-white hover:bg-white/10 transition-colors"
                >
                  En Escena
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
              className="flex items-center gap-1.5 hover:text-[#8ACBE3] transition-colors"
            >
              <span>Perfil Artístico</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${artistDropdownOpen ? 'rotate-180 text-[#8ACBE3]' : 'text-stone-400'}`} />
            </button>

            {/* Submenu Card */}
            {artistDropdownOpen && (
              <div className="absolute top-full left-0 w-64 bg-[#0F2A33] border border-[#163E48] rounded-xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <button
                  onClick={() => handleSelect('artistico', 'Menú Artist Statement')}
                  className="w-full text-left px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-stone-200 hover:text-white hover:bg-white/10 transition-colors"
                >
                  Artist Statement
                </button>

                <button
                  onClick={() => handleSelect('filosofia', 'Menú Filosofía del Movimiento')}
                  className="w-full text-left px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-stone-200 hover:text-white hover:bg-white/10 transition-colors"
                >
                  Filosofía Del Movimiento
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => handleSelect('acerca', 'Menú Sobre Mí')}
            className="hover:text-[#8ACBE3] transition-colors"
          >
            Sobre Mí
          </button>
        </nav>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-stone-200 hover:text-white rounded-lg focus:outline-none"
          aria-label="Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Drawer Menu (matching Header.tsx styling) */}
        {mobileMenuOpen && (
          <div className="absolute top-16 left-0 right-0 z-30 bg-[#0F2A33]/95 border border-[#163E48] rounded-2xl px-6 py-5 space-y-3 animate-in slide-in-from-top duration-200 shadow-2xl md:hidden">
            <div className="flex flex-col gap-3 text-stone-200 font-medium text-sm">
              <div className="border-b border-white/10 pb-3 pt-1 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#8ACBE3] flex items-center gap-1.5">
                  <span>Rutas</span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#8ACBE3]" />
                </div>
                <div className="pl-3 flex flex-col gap-2 pt-1">
                  <button
                    onClick={() => handleSelect('empresas', 'Menú Móvil Empresas')}
                    className="text-left py-1 text-sm text-stone-300 hover:text-[#8ACBE3]"
                  >
                    Empresas
                  </button>
                  <button
                    onClick={() => handleSelect('personas', 'Menú Móvil Personas')}
                    className="text-left py-1 text-sm text-stone-300 hover:text-[#8ACBE3]"
                  >
                    Personas
                  </button>
                </div>
              </div>

              <button
                onClick={() => handleSelect('book', 'Menú Móvil Book')}
                className="text-left py-2 hover:text-[#8ACBE3] border-b border-white/10"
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
                    onClick={() => handleSelect('reel', 'Menú Móvil Reel')}
                    className="text-left py-1 text-sm text-stone-300 hover:text-[#8ACBE3] flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8ACBE3]/60" />
                    <span>Reel</span>
                  </button>
                  <button
                    onClick={() => handleSelect('en-escena', 'Menú Móvil En Escena')}
                    className="text-left py-1 text-sm text-stone-300 hover:text-[#8ACBE3] flex items-center gap-2"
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
                    onClick={() => handleSelect('artistico', 'Menú Móvil Artist Statement')}
                    className="text-left py-1 text-sm text-stone-300 hover:text-[#8ACBE3] flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8ACBE3]/60" />
                    <span>Artist Statement</span>
                  </button>
                  <button
                    onClick={() => handleSelect('filosofia', 'Menú Móvil Filosofía del Movimiento')}
                    className="text-left py-1 text-sm text-stone-300 hover:text-[#8ACBE3] flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#76CBB0]/60" />
                    <span>Filosofía Del Movimiento</span>
                  </button>
                </div>
              </div>

              <button
                onClick={() => handleSelect('acerca', 'Menú Móvil Sobre Mí')}
                className="text-left py-2 hover:text-[#8ACBE3]"
              >
                Sobre Mí
              </button>
            </div>
          </div>
        )}
      </header>

      <button
        type="button"
        onClick={toggleSound}
        disabled={useIframeFallback}
        aria-label={soundEnabled ? 'Silenciar música' : 'Activar música'}
        title={soundEnabled ? 'Silenciar música' : 'Activar música'}
        className="fixed right-6 bottom-6 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#0F2A33]/75 text-white shadow-xl backdrop-blur-md transition-colors hover:bg-[#0F2A33] disabled:cursor-not-allowed disabled:opacity-50 sm:right-10 lg:right-16"
      >
        {soundEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
      </button>

      {/* Center Selector Hero */}
      <main className="relative z-10 my-auto w-full max-w-6xl mx-auto text-center py-8 sm:py-12">
        <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#8ACBE3] text-xs font-bold uppercase tracking-[0.25em] mb-6 backdrop-blur-md">
          Bienvenido / welcome
        </span>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none mb-6 text-white drop-shadow-sm">
          ¿Cómo deseas explorar?
        </h1>

        <p className="text-stone-200 text-base sm:text-lg font-light max-w-2xl mx-auto mb-10 sm:mb-14 leading-relaxed">
          Selecciona tu perfil para ingresar a la experiencia diseñada a tu medida.
        </p>

        {/* The Two Minimalist Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto text-left">
          {/* Card 1: EMPRESAS */}
          <div
            onClick={() => handleSelect('empresas', 'Ruta Corporativa - Empresas')}
            className="group relative p-8 sm:p-10 rounded-3xl bg-white/10 hover:bg-white/15 border border-white/20 hover:border-[#76CBB0]/60 transition-all duration-500 cursor-pointer backdrop-blur-xl shadow-2xl flex flex-col justify-between min-h-[280px] sm:min-h-[320px] transform hover:-translate-y-1.5"
          >
            {/* Top Badge */}
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#2E7D68] text-white flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform">
                <Building2 className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#76CBB0] block mb-2">
                Ruta corporativa
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-3">
                Empresas
              </h2>
              <p className="text-stone-200 text-sm font-normal leading-relaxed">
                Pausas activas somáticas, sketches teatrales de seguridad y salud en el trabajo, bienestar organizacional y prevención de riesgo psicosocial.
              </p>
            </div>

            {/* Action Bar */}
            <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#76CBB0] group-hover:text-white transition-colors">
              <span>Ingresar como empresa</span>
              <div className="w-8 h-8 rounded-full bg-[#76CBB0] text-[#0F2A33] flex items-center justify-center group-hover:translate-x-1.5 transition-transform shadow-md">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Card 2: PERSONAS */}
          <div
            onClick={() => handleSelect('personas', 'Ruta Individual - Personas')}
            className="group relative p-8 sm:p-10 rounded-3xl bg-[#0F2A33]/70 hover:bg-[#0F2A33]/90 border border-white/20 hover:border-[#8ACBE3]/60 transition-all duration-500 cursor-pointer backdrop-blur-xl shadow-2xl flex flex-col justify-between min-h-[280px] sm:min-h-[320px] transform hover:-translate-y-1.5"
          >
            {/* Top Badge */}
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#1A4550] text-[#8ACBE3] flex items-center justify-center mb-6 shadow-md border border-[#8ACBE3]/30 group-hover:scale-110 transition-transform">
                <User className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#8ACBE3] block mb-2">
                Ruta individual
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-3">
                Personas
              </h2>
              <p className="text-stone-200 text-sm font-normal leading-relaxed">
                Yoga somático consciente, laboratorios de danza urbana y contemporánea, y coaching de alineación escénica 1 a 1.
              </p>
            </div>

            {/* Action Bar */}
            <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#8ACBE3] group-hover:text-white transition-colors">
              <span>Ingresar como persona</span>
              <div className="w-8 h-8 rounded-full bg-[#8ACBE3] text-[#0F2A33] flex items-center justify-center group-hover:translate-x-1.5 transition-transform shadow-md">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer minimal info */}
      <footer className="relative z-10 w-full max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-stone-300/80 pt-6 border-t border-white/10 gap-3">
        <span>© {new Date().getFullYear()} LalaInMotion — Arte, Movimiento & Bienestar.</span>
        
        <div className="flex items-center gap-2">
          <span>Bogotá, Colombia</span>
          <span>•</span>
          <span>Atención Directa WhatsApp</span>
        </div>
      </footer>
    </div>
  );
};
