import React from 'react';
import { Building2, User, ArrowRight, Sparkles } from 'lucide-react';
import { ActiveView } from '../types';
import { trackEvent } from '../lib/analytics';

interface LandingSelectorProps {
  onSelectView: (view: ActiveView) => void;
}

export const LandingSelector: React.FC<LandingSelectorProps> = ({ onSelectView }) => {
  const handleSelect = (view: ActiveView, label: string) => {
    trackEvent({
      eventType: 'button_click',
      elementId: `landing_selector_${view}`,
      elementText: label,
      category: 'landing_selector',
    });
    onSelectView(view);
  };

  return (
    <div className="relative min-h-screen w-full bg-dynamic-gradient flex flex-col justify-between p-6 sm:p-10 lg:p-16 text-white overflow-hidden select-none">
      {/* Background Subtle Overlay Pattern */}
      <div className="absolute inset-0 bg-black/25 backdrop-blur-[2px] pointer-events-none" />

      {/* Top Header Logo */}
      <header className="relative z-10 flex items-center justify-between w-full max-w-6xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#E5A823] text-[#0F383B] flex items-center justify-center font-black text-xl shadow-lg">
            L
          </div>
          <span className="font-display font-extrabold text-2xl tracking-tight text-white">
            Lala<span className="text-[#E5A823] font-light italic">InMotion</span>
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-stone-200/80 bg-white/10 px-4 py-2 rounded-full border border-white/15 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-[#E5A823]" />
          <span>Bogotá & Presencia Internacional</span>
        </div>
      </header>

      {/* Center Selector Hero */}
      <main className="relative z-10 my-auto w-full max-w-5xl mx-auto text-center py-12">
        <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#E5A823] text-xs font-bold uppercase tracking-[0.25em] mb-6 backdrop-blur-md">
          Bienvenido / Welcome
        </span>

        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none mb-6 text-white drop-shadow-sm">
          ¿Cómo deseas explorar?
        </h1>

        <p className="text-stone-200 text-base sm:text-xl font-light max-w-2xl mx-auto mb-12 sm:mb-16 leading-relaxed">
          Selecciona tu perfil para ingresar a la experiencia diseñada a tu medida.
        </p>

        {/* The Two Minimalist Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto text-left">
          {/* Card 1: EMPRESAS */}
          <div
            onClick={() => handleSelect('empresas', 'Ruta Corporativa - Empresas')}
            className="group relative p-8 sm:p-10 rounded-3xl bg-white/10 hover:bg-white/15 border border-white/20 hover:border-[#E5A823]/60 transition-all duration-500 cursor-pointer backdrop-blur-xl shadow-2xl flex flex-col justify-between min-h-[280px] sm:min-h-[320px] transform hover:-translate-y-1.5"
          >
            {/* Top Badge */}
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#C86D51] text-white flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform">
                <Building2 className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#E5A823] block mb-2">
                Ruta Corporativa
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-3">
                Empresas
              </h2>
              <p className="text-stone-200 text-sm font-normal leading-relaxed">
                Pausas activas somáticas, sketches teatrales de seguridad y salud en el trabajo, bienestar organizacional y prevención de riesgo psicosocial.
              </p>
            </div>

            {/* Action Bar */}
            <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#E5A823] group-hover:text-white transition-colors">
              <span>Ingresar como Empresa</span>
              <div className="w-8 h-8 rounded-full bg-[#E5A823] text-[#0F383B] flex items-center justify-center group-hover:translate-x-1.5 transition-transform shadow-md">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Card 2: PERSONAS */}
          <div
            onClick={() => handleSelect('personas', 'Ruta Individual - Personas')}
            className="group relative p-8 sm:p-10 rounded-3xl bg-[#0F383B]/60 hover:bg-[#0F383B]/80 border border-white/20 hover:border-[#E5A823]/60 transition-all duration-500 cursor-pointer backdrop-blur-xl shadow-2xl flex flex-col justify-between min-h-[280px] sm:min-h-[320px] transform hover:-translate-y-1.5"
          >
            {/* Top Badge */}
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#155256] text-[#E5A823] flex items-center justify-center mb-6 shadow-md border border-[#E5A823]/30 group-hover:scale-110 transition-transform">
                <User className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#E5A823] block mb-2">
                Ruta Individual
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-3">
                Personas
              </h2>
              <p className="text-stone-200 text-sm font-normal leading-relaxed">
                Yoga somático consciente, laboratorios de danza urbana y contemporánea, y coaching de alineación escénica 1 a 1.
              </p>
            </div>

            {/* Action Bar */}
            <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#E5A823] group-hover:text-white transition-colors">
              <span>Ingresar como Persona</span>
              <div className="w-8 h-8 rounded-full bg-[#E5A823] text-[#0F383B] flex items-center justify-center group-hover:translate-x-1.5 transition-transform shadow-md">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* Direct Option to Browse All */}
        <div className="mt-10 sm:mt-12">
          <button
            onClick={() => handleSelect('empresas', 'Ver sitio completo directamente')}
            className="text-stone-300 hover:text-white text-xs font-medium uppercase tracking-widest transition-colors hover:underline underline-offset-4"
          >
            Ver sitio completo directamente →
          </button>
        </div>
      </main>

      {/* Footer minimal info */}
      <footer className="relative z-10 w-full max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-stone-300/80 pt-6 border-t border-white/10 gap-2">
        <span>© {new Date().getFullYear()} LalaInMotion — Arte, Movimiento & Bienestar.</span>
        <div className="flex gap-4">
          <span>Bogotá, Colombia</span>
          <span>•</span>
          <span>Atención Directa WhatsApp</span>
        </div>
      </footer>
    </div>
  );
};
