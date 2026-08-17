import React, { useState } from 'react';
import { B2C_SERVICES, CLASS_SCHEDULES } from '../data/portfolioData';
import { ServiceCardB2C, ClassScheduleItem } from '../types';
import { TestimonialsSection } from './TestimonialsSection';
import { CommentsSection } from './CommentsSection';
import { TopImageCarousel } from './TopImageCarousel';
import {
  User,
  Sparkles,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Filter,
  MessageCircle,
} from 'lucide-react';
import { trackEvent } from '../lib/analytics';

interface B2CSectionProps {
  onOpenBooking: (serviceTitle: string, category: 'empresas' | 'personas') => void;
}

export const B2CSection: React.FC<B2CSectionProps> = ({ onOpenBooking }) => {
  const [selectedCard, setSelectedCard] = useState<ServiceCardB2C | null>(null);
  const [filterMode, setFilterMode] = useState<'Todos' | 'Presencial' | 'Online'>('Todos');

  const handleFilterChange = (mode: 'Todos' | 'Presencial' | 'Online') => {
    trackEvent({
      eventType: 'filter_change',
      elementId: `b2c_schedule_filter_${mode}`,
      elementText: mode,
      category: 'b2c_schedules',
    });
    setFilterMode(mode);
  };

  const filteredSchedules = CLASS_SCHEDULES.filter((item) => {
    if (filterMode === 'Todos') return true;
    if (filterMode === 'Presencial') return item.mode === 'Presencial';
    if (filterMode === 'Online') return item.mode === 'Online' || item.mode === 'Híbrido';
    return true;
  });

  return (
    <section id="personas" className="relative py-24 bg-[#0F2A33] text-white overflow-hidden">
      {/* Decorative Gradient Highlights */}
      <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-[#3B82A6]/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 rounded-full bg-[#1A4B54]/60 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Hero Crossfading Image Carousel */}
        <div className="mb-14">
          <TopImageCarousel variant="dark" />
        </div>

        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#183B44] text-[#8ACBE3] font-bold text-xs uppercase tracking-widest mb-4 border border-[#8ACBE3]/30">
            <User className="w-4 h-4" />
            <span>Ruta Individual</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Encuentra tu Centro: Clases y Laboratorios
          </h2>

          <p className="text-stone-300 text-lg leading-relaxed font-normal">
            Espacios diseñados para habitar el cuerpo desde la presencia viva, la fuerza expresiva y
            la biomecánica consciente. Prácticas regulares en grupo y mentorías privadas 1 a 1.
          </p>
        </div>

        {/* 3 Image-Rich Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {B2C_SERVICES.map((card) => (
            <div
              key={card.id}
              className="group bg-[#0A1C22] rounded-3xl overflow-hidden border border-[#1A4B54] shadow-xl hover:shadow-2xl hover:border-[#8ACBE3]/50 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image Aspect Box with Overlay */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={card.imageUrl}
                    alt={card.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1C22] via-[#0A1C22]/30 to-transparent" />

                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0F2A33]/90 backdrop-blur-md text-[#8ACBE3] text-[11px] font-bold uppercase tracking-wider border border-[#8ACBE3]/30">
                    {card.category}
                  </span>

                  <span className="absolute bottom-4 left-4 right-4 text-xs font-semibold text-stone-200 bg-[#08151A]/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-[#76CBB0]" />
                    <span>{card.scheduleBadge}</span>
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-8">
                  <h3 className="font-display text-2xl font-bold text-white mb-2 leading-snug group-hover:text-[#76CBB0] transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-xs font-semibold text-[#76CBB0] mb-4 italic">
                    "{card.tagline}"
                  </p>

                  <p className="text-stone-300 text-sm leading-relaxed mb-6">
                    {card.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-2.5 mb-6">
                    {card.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-stone-200">
                        <CheckCircle2 className="w-4 h-4 text-[#76CBB0] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-8 pt-0">
                <button
                  onClick={() => {
                    trackEvent({
                      eventType: 'button_click',
                      elementId: `b2c_service_card_${card.id}`,
                      elementText: card.title,
                      category: 'b2c_services',
                    });
                    setSelectedCard(card);
                  }}
                  className="w-full py-3.5 rounded-xl bg-[#2E7D68] hover:bg-[#256655] text-white font-bold text-xs uppercase tracking-wider transition-colors border border-[#76CBB0]/30 flex items-center justify-center gap-2"
                >
                  <span>Detalles & Objetivos</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#76CBB0]" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mb-20">
          <button
            onClick={() => {
              trackEvent({
                eventType: 'button_click',
                elementId: 'b2c_cta_schedule_btn',
                elementText: 'Ver Horarios y Agendar',
                category: 'b2c_section',
              });
              onOpenBooking('Consulta de Horarios y Reservas', 'personas');
            }}
            className="group inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl bg-[#2E7D68] hover:bg-[#256655] text-white font-extrabold text-sm uppercase tracking-wider shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 active:scale-95"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span>Ver Horarios y Agendar</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Interactive Weekly Class Schedule Table */}
        <div className="bg-[#0A1C22] rounded-3xl p-8 border border-[#1A4B54] shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 text-[#8ACBE3] text-xs font-bold uppercase tracking-widest mb-1">
                <Calendar className="w-4 h-4" />
                <span>Horarios Semanales & Cupos</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                Programación de Clases y Ensayos
              </h3>
            </div>

            {/* Modality Filter */}
            <div className="flex items-center gap-2 bg-[#08151A] p-1.5 rounded-xl border border-white/10">
              <Filter className="w-4 h-4 text-stone-400 ml-2" />
              {(['Todos', 'Presencial', 'Online'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => handleFilterChange(mode)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    filterMode === mode
                      ? 'bg-[#3B82A6] text-white'
                      : 'text-stone-300 hover:text-white'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredSchedules.map((item) => (
              <div
                key={item.id}
                className="bg-[#132B33] p-6 rounded-2xl border border-white/10 hover:border-[#8ACBE3]/40 transition-colors flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <span className="inline-block px-2.5 py-1 rounded-md bg-[#183B44] text-[#8ACBE3] font-bold text-[10px] uppercase tracking-wider mb-2">
                      {item.day}
                    </span>
                    <h4 className="font-display text-lg font-bold text-white">{item.className}</h4>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/30">
                    {item.spotsAvailable} cupos
                  </span>
                </div>

                <div className="space-y-1.5 text-xs text-stone-300 mb-6">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#76CBB0]" />
                    <span>{item.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#76CBB0]" />
                    <span>{item.location} ({item.mode})</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    trackEvent({
                      eventType: 'button_click',
                      elementId: `b2c_reserve_spot_${item.id}`,
                      elementText: item.className,
                      category: 'b2c_schedule_reserve',
                      metadata: { day: item.day, time: item.time },
                    });
                    onOpenBooking(
                      `Reserva de cupo: ${item.className} (${item.day} ${item.time})`,
                      'personas'
                    );
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#2E7D68] hover:bg-[#256655] text-white font-extrabold text-xs uppercase tracking-wider transition-transform active:scale-95"
                >
                  Reservar Cupo
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Section for Personas */}
        <div className="mt-16">
          <TestimonialsSection category="personas" />
        </div>

        {/* Realtime Database Comments Section */}
        <CommentsSection section="personas" />
      </div>

      {/* Class Details Modal */}
      {selectedCard && (
        <div 
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedCard(null);
          }}
        >
          <div className="bg-[#0F2A33] rounded-3xl max-w-2xl w-full max-h-[90vh] sm:max-h-[85vh] flex flex-col shadow-2xl border border-[#76CBB0]/40 animate-in zoom-in-95 duration-200 overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 sm:px-8 py-4 border-b border-white/10 flex items-center justify-between bg-[#0F2A33] shrink-0">
              <span className="inline-block px-3 py-1 rounded-full bg-[#183B44] text-[#8ACBE3] font-bold text-xs uppercase">
                {selectedCard.category}
              </span>
              <button
                onClick={() => setSelectedCard(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-stone-300 hover:text-white flex items-center justify-center transition-colors font-bold text-sm"
                aria-label="Cerrar ventana"
              >
                ✕
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-6 flex-1 divide-y divide-white/10">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-3 leading-snug">
                  {selectedCard.title}
                </h3>
                <p className="text-stone-300 text-sm leading-relaxed">{selectedCard.description}</p>
              </div>

              <div className="pt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#8ACBE3] mb-3">
                  Detalles de la Práctica:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="p-4 rounded-xl bg-[#08151A] border border-white/10">
                    <span className="text-[10px] uppercase font-bold text-[#8ACBE3] block mb-1">
                      Nivel Requerido
                    </span>
                    <span className="text-xs font-bold text-white">{selectedCard.classDetails.level}</span>
                  </div>
                  <div className="p-4 rounded-xl bg-[#08151A] border border-white/10">
                    <span className="text-[10px] uppercase font-bold text-[#8ACBE3] block mb-1">
                      Ubicación & Modalidad
                    </span>
                    <span className="text-xs font-bold text-white">
                      {selectedCard.classDetails.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#76CBB0] mb-3">
                  Objetivos de Aprendizaje:
                </h4>
                <ul className="space-y-2.5">
                  {selectedCard.classDetails.objectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-stone-200">
                      <CheckCircle2 className="w-4 h-4 text-[#76CBB0] shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sticky Footer */}
            <div className="px-6 sm:px-8 py-4 border-t border-white/10 bg-[#0A1C22]/90 backdrop-blur-md flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                onClick={() => {
                  trackEvent({
                    eventType: 'button_click',
                    elementId: 'b2c_modal_signup_btn',
                    elementText: selectedCard.title,
                    category: 'b2c_details_modal',
                  });
                  setSelectedCard(null);
                  onOpenBooking(`Inscripción en: ${selectedCard.title}`, 'personas');
                }}
                className="flex-1 py-3.5 rounded-xl bg-[#2E7D68] hover:bg-[#256655] text-white font-extrabold text-xs uppercase tracking-wider shadow-md active:scale-98 transition-all flex items-center justify-center gap-2"
              >
                <span>Inscribirme Vía WhatsApp</span>
              </button>
              <button
                onClick={() => setSelectedCard(null)}
                className="px-6 py-3.5 rounded-xl bg-[#183B44] hover:bg-[#224A54] text-white font-bold text-xs uppercase transition-colors"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
