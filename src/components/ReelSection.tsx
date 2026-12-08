import React, { useState } from 'react';
import { Play, Sparkles, Zap, Heart, ExternalLink, MessageCircle, Share2, Film } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

const reelBackgroundImage = 'https://lh3.googleusercontent.com/d/1S5o1QbFac6MHgIzE9y-nI-bHYf4DWe3E';

interface ReelSectionProps {
  onOpenBooking?: (serviceTitle: string, category: 'empresas' | 'personas' | 'general') => void;
}

export const ReelSection: React.FC<ReelSectionProps> = ({ onOpenBooking }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const videoUrl = 'https://www.youtube.com/watch?v=7smF5GhZVlg&t=4s';
  const embedUrl = 'https://www.youtube-nocookie.com/embed/7smF5GhZVlg?autoplay=1&rel=0';

  const handleShare = () => {
    navigator.clipboard.writeText(videoUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
    trackEvent({
      eventType: 'button_click',
      elementId: 'reel_share_button',
      elementText: 'Compartir Reel',
      category: 'reel',
    });
  };

  return (
    <div className="relative min-h-screen w-full bg-[#050A0E] text-white overflow-hidden selection:bg-[#8ACBE3] selection:text-black">
      {/* Background Ambience: Left Portrait & Right Mirrored Profile */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex justify-between items-center opacity-65 sm:opacity-75 md:opacity-85">
        {/* Left Profile Portrait */}
        <div className="relative w-2/5 sm:w-1/3 md:w-5/12 h-full overflow-hidden">
          <img
            src={reelBackgroundImage}
            alt="Laura Valentina Hernández García - Perfil Escénico Izquierdo"
            className="w-full h-full object-cover object-center scale-105 brightness-95 contrast-120 filter"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#050A0E]/30 to-[#050A0E]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050A0E] via-transparent to-[#050A0E]/70" />
        </div>

        {/* Center Atmospheric Gradient */}
        <div className="flex-1 h-full bg-[#050A0E]/80 backdrop-blur-[2px]" />

        {/* Right Mirrored Profile Portrait */}
        <div className="relative w-2/5 sm:w-1/3 md:w-5/12 h-full overflow-hidden">
          <img
            src={reelBackgroundImage}
            alt="Laura Valentina Hernández García - Perfil Escénico Derecho Reflejado"
            className="w-full h-full object-cover object-center scale-105 scale-x-[-1] brightness-95 contrast-120 filter"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#050A0E]/30 to-[#050A0E]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050A0E] via-transparent to-[#050A0E]/70" />
        </div>
      </div>

      {/* Subtle radial lighting on center stage */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-radial from-[#8ACBE3]/10 via-transparent to-[#050A0E]/60" />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 sm:pt-12 sm:pb-28 flex flex-col items-center">
        
        {/* Header Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/50 text-[#8ACBE3] text-xs font-bold uppercase tracking-widest mb-3 sm:mb-5 border border-white/20 backdrop-blur-md shadow-xl">
          <Film className="w-3.5 h-3.5 text-[#76CBB0]" />
          <span>Showreel & proyectos escénicos</span>
        </div>

        {/* Page Title */}
        <h1 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-3 text-center drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
          Reel artístico
        </h1>

        {/* Description highlighting Versatilidad, Dinamismo y Autenticidad */}
        <p className="text-stone-200 text-xs sm:text-sm md:text-base max-w-2xl text-center font-light leading-relaxed mb-6 sm:mb-8 text-balance drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          Una recopilación de los proyectos escénicos de <strong className="text-white font-semibold">Laura Valentina Hernández García (Lala)</strong>, reflejando su <span className="text-[#8ACBE3] font-semibold">versatilidad</span> de lenguajes, <span className="text-[#76CBB0] font-semibold">dinamismo</span> rítmico y <span className="text-[#E7A685] font-semibold">autenticidad</span> en escena.
        </p>

        {/* Main Video Frame (Compact & scaled to reveal background stage) */}
        <div className="w-full max-w-2xl sm:max-w-3xl rounded-2xl sm:rounded-3xl overflow-hidden border border-white/30 bg-black/85 backdrop-blur-md shadow-[0_15px_50px_rgba(0,0,0,0.9)] relative group transition-all duration-300">
          <div className="relative aspect-video w-full bg-black flex items-center justify-center">
            {isPlaying ? (
              <iframe
                src={embedUrl}
                title="Reel Artístico Laura Valentina Hernandez Garcias"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <div
                onClick={() => setIsPlaying(true)}
                className="relative w-full h-full cursor-pointer flex items-center justify-center group/cover"
              >
                {/* Fallback YouTube HQ Thumbnail */}
                <img
                  src="https://img.youtube.com/vi/7smF5GhZVlg/maxresdefault.jpg"
                  alt="Miniatura Reel Artístico Laura Valentina"
                  className="w-full h-full object-cover brightness-90 group-hover/cover:brightness-100 group-hover/cover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-black/30 group-hover/cover:bg-black/10 transition-colors" />

                {/* Big Red YouTube Play Button Icon */}
                <div className="relative z-10 w-14 h-10 sm:w-18 sm:h-12 bg-red-600 group-hover/cover:bg-red-500 rounded-2xl flex items-center justify-center shadow-2xl transition-transform transform group-hover/cover:scale-110">
                  <Play className="w-5 h-5 sm:w-7 sm:h-7 text-white fill-white translate-x-0.5" />
                </div>
              </div>
            )}
          </div>

          {/* Video Control & Info Bar */}
          <div className="bg-[#09151C]/90 border-t border-white/10 p-3.5 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-center sm:text-left">
              <h3 className="text-sm sm:text-base font-bold text-white tracking-wide">
                Reel artístico Laura Valentina Hernández García
              </h3>
              <p className="text-[11px] sm:text-xs text-stone-300 font-light mt-0.5">
                Danza Urbana, Teatro Físico, Danza Contemporánea & Improvisación
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-stone-200 hover:text-white transition-colors border border-white/10"
                title="Copiar enlace del Reel"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{copiedLink ? '¡Copiado!' : 'Compartir'}</span>
              </button>

              <a
                href={videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackEvent({
                    eventType: 'button_click',
                    elementId: 'reel_youtube_external',
                    elementText: 'Ver en YouTube',
                    category: 'reel',
                  });
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-xs font-bold text-white shadow-md transition-colors"
              >
                <span>YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* 3 Core Pillars: Versatilidad, Dinamismo, Autenticidad */}
        <div className="w-full max-w-4xl mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {/* Pillar 1: Versatilidad */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#09151C]/85 border border-[#163E48] backdrop-blur-md flex flex-col justify-between shadow-lg">
            <div>
              <div className="w-9 h-9 rounded-xl bg-[#8ACBE3]/15 border border-[#8ACBE3]/30 flex items-center justify-center text-[#8ACBE3] mb-3">
                <Sparkles className="w-4 h-4" />
              </div>
              <h4 className="text-base font-bold text-white mb-1.5">Versatilidad Escénica</h4>
              <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-light">
                Adaptación orgánica a múltiples códigos: desde la potencia de la danza urbana (House, Hip Hop) hasta la sutileza del teatro contemporáneo y ensambles.
              </p>
            </div>
            <div className="mt-3 pt-2.5 border-t border-white/10 text-[10px] font-mono text-[#8ACBE3] uppercase tracking-wider">
              Multidisciplinar
            </div>
          </div>

          {/* Pillar 2: Dinamismo */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#09151C]/85 border border-[#163E48] backdrop-blur-md flex flex-col justify-between shadow-lg">
            <div>
              <div className="w-9 h-9 rounded-xl bg-[#76CBB0]/15 border border-[#76CBB0]/30 flex items-center justify-center text-[#76CBB0] mb-3">
                <Zap className="w-4 h-4" />
              </div>
              <h4 className="text-base font-bold text-white mb-1.5">Dinamismo & Precisión</h4>
              <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-light">
                Manejo del pulso rítmico, aceleraciones, suspensión en el espacio y energía escénica de alto impacto con técnica y flow orgánico.
              </p>
            </div>
            <div className="mt-3 pt-2.5 border-t border-white/10 text-[10px] font-mono text-[#76CBB0] uppercase tracking-wider">
              Energía & Flow
            </div>
          </div>

          {/* Pillar 3: Autenticidad */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#09151C]/85 border border-[#163E48] backdrop-blur-md flex flex-col justify-between shadow-lg">
            <div>
              <div className="w-9 h-9 rounded-xl bg-[#E7A685]/15 border border-[#E7A685]/30 flex items-center justify-center text-[#E7A685] mb-3">
                <Heart className="w-4 h-4" />
              </div>
              <h4 className="text-base font-bold text-white mb-1.5">Autenticidad & Sensibilidad</h4>
              <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-light">
                Un lenguaje corporal fiel a la esencia emocional, la empatía y la capacidad de transmitir relatos profundos mediante el gesto honesto.
              </p>
            </div>
            <div className="mt-3 pt-2.5 border-t border-white/10 text-[10px] font-mono text-[#E7A685] uppercase tracking-wider">
              Esencia & Emoción
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 sm:mt-16 text-center">
          <button
            onClick={() => {
              trackEvent({
                eventType: 'contact_click',
                elementId: 'reel_cta_whatsapp',
                elementText: 'Contactar a Lala para Montajes y Castings',
                category: 'reel',
              });
              if (onOpenBooking) {
                onOpenBooking('Participación Artística / Reel Escénico', 'general');
              }
            }}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#2E7D68] hover:bg-[#256655] text-white font-bold text-xs uppercase tracking-wider shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Contactar para Castings y Proyectos Escénicos</span>
          </button>
        </div>

      </div>
    </div>
  );
};

