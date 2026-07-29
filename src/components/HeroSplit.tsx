import React, { useState } from 'react';
import { Building2, User, ArrowRight, ShieldCheck, HeartPulse, Sparkles, CheckCircle2 } from 'lucide-react';
import { ActiveFunnel } from '../types';
import { ASSETS } from '../data/portfolioData';
import { trackEvent } from '../lib/analytics';

interface HeroSplitProps {
  onSelectRoute: (route: ActiveFunnel) => void;
  onOpenBooking: (serviceTitle: string, category: 'empresas' | 'personas') => void;
}

export const HeroSplit: React.FC<HeroSplitProps> = ({ onSelectRoute, onOpenBooking }) => {
  const [hoveredSide, setHoveredSide] = useState<'empresas' | 'personas' | null>(null);

  const handleNavigate = (route: ActiveFunnel, elementId: string) => {
    trackEvent({
      eventType: 'nav_click',
      elementId: `hero_split_nav_${route}`,
      elementText: route === 'empresas' ? 'Ver Soluciones Corporativas' : 'Ver Horarios y Agendar',
      category: 'hero_split',
    });
    onSelectRoute(route);
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen pt-20 flex flex-col justify-between overflow-hidden">
      {/* Ambient Hero Banner Background Split overlay */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
        <img
          src={ASSETS.heroSplit}
          alt="LalaInMotion Arte y Bienestar"
          className="w-full h-full object-cover object-center filter grayscale contrast-125"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A2E31] via-transparent to-[#0A2E31]" />
      </div>

      {/* Main Split Container */}
      <div className="relative z-10 w-full flex-1 flex flex-col lg:flex-row items-stretch">
        {/* ================= LEFT SIDE: EMPRESAS (B2B) ================= */}
        <div
          onMouseEnter={() => setHoveredSide('empresas')}
          onMouseLeave={() => setHoveredSide(null)}
          className={`flex-1 relative p-8 sm:p-12 lg:p-16 flex flex-col justify-between transition-all duration-500 border-b lg:border-b-0 lg:border-r border-[#C86D51]/30 ${
            hoveredSide === 'empresas'
              ? 'lg:flex-[1.25] bg-[#F5EBE1] text-[#2A2421]'
              : 'bg-[#F5EBE1]/95 text-[#2A2421] hover:bg-[#F5EBE1]'
          }`}
        >
          {/* Terracotta Top Accent Bar */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-[#C86D51]" />

          {/* Top Badge & Category */}
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C86D51]/15 text-[#C86D51] font-bold text-xs uppercase tracking-widest mb-6 border border-[#C86D51]/30">
              <Building2 className="w-4 h-4" />
              <span>Ruta Corporativa B2B</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight mb-6 text-[#2A2421]">
              Movimiento y escena al servicio de tu bienestar y el de tu empresa
            </h1>

            <p className="text-stone-700 text-base sm:text-lg max-w-xl leading-relaxed mb-8 font-normal">
              Estrategias somáticas, pausas activas dramatizadas en SST y experiencias escénicas
              diseñadas para mitigar el burnout, reducir el riesgo psicosocial e inspirar a tus equipos.
            </p>

            {/* Feature Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10 max-w-xl">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/70 border border-[#C86D51]/20 shadow-sm">
                <ShieldCheck className="w-5 h-5 text-[#C86D51] shrink-0" />
                <span className="text-xs font-bold text-stone-800">Sketches SST Didácticos</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/70 border border-[#C86D51]/20 shadow-sm">
                <HeartPulse className="w-5 h-5 text-[#C86D51] shrink-0" />
                <span className="text-xs font-bold text-stone-800">Yoga & Pausas Activas</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/70 border border-[#C86D51]/20 shadow-sm">
                <Sparkles className="w-5 h-5 text-[#C86D51] shrink-0" />
                <span className="text-xs font-bold text-stone-800">Dirección Escénica</span>
              </div>
            </div>
          </div>

          {/* Bottom Actions for B2B */}
          <div className="pt-6 border-t border-[#C86D51]/20 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              onClick={() => handleNavigate('empresas', 'empresas')}
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-[#E5A823] hover:bg-[#D99B26] text-[#0F383B] font-extrabold text-sm uppercase tracking-wider shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95"
            >
              <span>Ver Soluciones Corporativas</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => {
                trackEvent({
                  eventType: 'button_click',
                  elementId: 'hero_b2b_quick_consult_btn',
                  elementText: 'Agenda Asesoría Rápida',
                  category: 'hero_split',
                });
                onOpenBooking('Asesoría Corporativa B2B', 'empresas');
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white hover:bg-stone-50 text-stone-800 font-bold text-xs uppercase tracking-wider border border-stone-300 transition-colors"
            >
              <span>Agenda Asesoría Rápida</span>
            </button>
          </div>
        </div>

        {/* ================= RIGHT SIDE: PERSONAS (B2C) ================= */}
        <div
          onMouseEnter={() => setHoveredSide('personas')}
          onMouseLeave={() => setHoveredSide(null)}
          className={`flex-1 relative p-8 sm:p-12 lg:p-16 flex flex-col justify-between transition-all duration-500 ${
            hoveredSide === 'personas'
              ? 'lg:flex-[1.25] bg-[#0F383B] text-white'
              : 'bg-[#0A2E31] text-stone-100 hover:bg-[#0F383B]'
          }`}
        >
          {/* Deep Teal Top Accent Bar */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-[#E5A823]" />

          {/* Top Badge & Category */}
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#155256] text-[#E5A823] font-bold text-xs uppercase tracking-widest mb-6 border border-[#E5A823]/30">
              <User className="w-4 h-4" />
              <span>Ruta Individual B2C</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight mb-6 text-white">
              Encuentra tu Centro: Clases y Laboratorios
            </h2>

            <p className="text-stone-300 text-base sm:text-lg max-w-xl leading-relaxed mb-8 font-normal">
              Entrena tu cuerpo con rigor y libertad. Clases de yoga consciente, laboratorios de
              danza contemporánea y urbana, y coaching escénico personalizado 1 a 1.
            </p>

            {/* Feature Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10 max-w-xl">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#134E4A]/60 border border-[#E5A823]/20 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-[#E5A823] shrink-0" />
                <span className="text-xs font-bold text-white">Yoga Somático</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#134E4A]/60 border border-[#E5A823]/20 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-[#E5A823] shrink-0" />
                <span className="text-xs font-bold text-white">Lab de Danza</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#134E4A]/60 border border-[#E5A823]/20 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-[#E5A823] shrink-0" />
                <span className="text-xs font-bold text-white">Coaching Escénico 1a1</span>
              </div>
            </div>
          </div>

          {/* Bottom Actions for B2C */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              onClick={() => handleNavigate('personas', 'personas')}
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-[#E5A823] hover:bg-[#D99B26] text-[#0F383B] font-extrabold text-sm uppercase tracking-wider shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95"
            >
              <span>Ver Horarios y Agendar</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => {
                trackEvent({
                  eventType: 'button_click',
                  elementId: 'hero_b2c_trial_class_btn',
                  elementText: 'Reservar Clase de Prueba',
                  category: 'hero_split',
                });
                onOpenBooking('Clases B2C - Consulta de Horarios', 'personas');
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#155256] hover:bg-[#1A6267] text-white font-bold text-xs uppercase tracking-wider border border-[#E5A823]/30 transition-colors"
            >
              <span>Reservar Clase de Prueba</span>
            </button>
          </div>
        </div>
      </div>

      {/* Floating Trust Bar Bottom */}
      <div className="relative z-10 bg-[#082022] py-4 px-6 border-t border-white/10 flex flex-wrap items-center justify-between text-xs text-stone-300 gap-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-semibold text-white">Atención Inmediata B2B & B2C</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-stone-400">
          <span>🎓 Pontificia Universidad Javeriana</span>
          <span>🧘 Certificación RYT-200 Yoga Alliance</span>
          <span>🎭 Especialista en Teatro Aplicado SST</span>
        </div>
        <div className="font-semibold text-[#E5A823]">
          LalaInMotion — Bogotá & Internacional
        </div>
      </div>
    </section>
  );
};
