import React, { useState } from 'react';
import { PORTFOLIO_REELS } from '../data/portfolioData';
import { ReelItem } from '../types';
import { Play, Video, Sparkles, Clock, CheckCircle } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

interface PortfolioReelsProps {
  onOpenVideo: (reel: ReelItem) => void;
}

export const PortfolioReels: React.FC<PortfolioReelsProps> = ({ onOpenVideo }) => {
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<'all' | 'b2b' | 'b2c' | 'escena'>('all');

  const handleFilter = (category: 'all' | 'b2b' | 'b2c' | 'escena') => {
    trackEvent({
      eventType: 'filter_change',
      elementId: `portfolio_filter_${category}`,
      elementText: category,
      category: 'portfolio_reels',
    });
    setActiveCategoryFilter(category);
  };

  const handleVideoClick = (reel: ReelItem) => {
    trackEvent({
      eventType: 'video_play',
      elementId: `portfolio_reel_${reel.id}`,
      elementText: reel.title,
      category: 'portfolio_reels',
      metadata: { duration: reel.duration, typeLabel: reel.typeLabel },
    });
    onOpenVideo(reel);
  };

  const filteredReels = PORTFOLIO_REELS.filter((reel) => {
    if (activeCategoryFilter === 'all') return true;
    return reel.category === activeCategoryFilter;
  });

  return (
    <section id="portafolio" className="relative py-24 bg-[#082022] text-white overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full bg-radial from-[#155256]/30 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#155256] text-[#E5A823] font-bold text-xs uppercase tracking-widest mb-4 border border-[#E5A823]/30">
              <Video className="w-4 h-4" />
              <span>Contenido Audiovisual</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
              Portafolio Visual
            </h2>

            <p className="text-stone-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Explora en video las intervenciones de teatro corporativo SST, las puestas en escena de danza
              contemporánea y las cápsulas de respiración y movimiento consciente.
            </p>
          </div>

          {/* Filter Pills - Positioned below description */}
          <div className="flex flex-wrap items-center gap-2 bg-[#0A2E31] p-1.5 rounded-2xl border border-white/10 w-fit">
            <button
              onClick={() => handleFilter('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeCategoryFilter === 'all'
                  ? 'bg-[#E5A823] text-[#0F383B] shadow-md'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              Todos los Reels
            </button>
            <button
              onClick={() => handleFilter('b2b')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeCategoryFilter === 'b2b'
                  ? 'bg-[#C86D51] text-white shadow-md'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              Corporativo (SST)
            </button>
            <button
              onClick={() => handleFilter('escena')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeCategoryFilter === 'escena'
                  ? 'bg-[#E5A823] text-[#0F383B] shadow-md'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              Escénico y Danza
            </button>
            <button
              onClick={() => handleFilter('b2c')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeCategoryFilter === 'b2c'
                  ? 'bg-[#155256] text-[#E5A823] shadow-md'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              Cápsula Yoga
            </button>
          </div>
        </div>

        {/* 3 Video Grid (YouTube/Vimeo Embed Style) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredReels.map((reel) => (
            <div
              key={reel.id}
              className="group bg-[#0A2E31] rounded-3xl overflow-hidden border border-[#1A5357] shadow-2xl hover:border-[#E5A823]/60 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* YouTube/Vimeo Style Embed Header Frame */}
                <div className="relative aspect-video overflow-hidden bg-black cursor-pointer" onClick={() => handleVideoClick(reel)}>
                  <img
                    src={reel.thumbnailUrl}
                    alt={reel.title}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A2E31] via-black/20 to-black/40" />

                  {/* Play Overlay Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-[#E5A823] text-[#0F383B] flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform group-hover:bg-white">
                      <Play className="w-7 h-7 fill-current translate-x-0.5" />
                    </div>
                  </div>

                  {/* Player Top Badges */}
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-stone-200 text-[10px] font-bold uppercase tracking-wider border border-white/20">
                    {reel.typeLabel}
                  </span>

                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-black/80 text-white text-[11px] font-mono font-bold flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-[#E5A823]" />
                    <span>{reel.duration}</span>
                  </span>
                </div>

                {/* Video Content Summary */}
                <div className="p-8">
                  <h3 className="font-display text-2xl font-bold text-white mb-3 group-hover:text-[#E5A823] transition-colors">
                    {reel.title}
                  </h3>

                  <p className="text-stone-300 text-xs leading-relaxed mb-6">
                    {reel.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    {reel.keyHighlights.map((hl, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-stone-300">
                        <CheckCircle className="w-3.5 h-3.5 text-[#E5A823] shrink-0" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Trigger */}
              <div className="p-8 pt-0">
                <button
                  onClick={() => handleVideoClick(reel)}
                  className="w-full py-3 rounded-xl bg-[#155256] hover:bg-[#1E6B71] text-white font-bold text-xs uppercase tracking-wider border border-[#E5A823]/30 flex items-center justify-center gap-2 transition-colors"
                >
                  <Play className="w-4 h-4 fill-current text-[#E5A823]" />
                  <span>Reproducir Reel Completo</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
