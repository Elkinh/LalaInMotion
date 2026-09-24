import React, { useState } from 'react';
import { B2C_SERVICES } from '../data/portfolioData';
import { ServiceCardB2C } from '../types';
import { TestimonialsSection } from './TestimonialsSection';
import { TopImageCarousel } from './TopImageCarousel';
import {
  User,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import { trackEvent } from '../lib/analytics';

interface B2CSectionProps {
  onOpenBooking: (serviceTitle: string, category: 'empresas' | 'personas') => void;
}

export const B2CSection: React.FC<B2CSectionProps> = ({ onOpenBooking }) => {
  const [selectedCard, setSelectedCard] = useState<ServiceCardB2C | null>(null);

  return (
    <section id="personas" className="relative py-24 bg-[#F2F7F6] text-[#17282F] overflow-hidden">
      {/* Decorative Subtle Background Glow */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 rounded-full bg-[#2E7D68]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 rounded-full bg-[#3B82A6]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Category Pill Tag above carousel */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2E7D68]/15 text-[#1F5A4B] font-bold text-xs uppercase tracking-widest border border-[#2E7D68]/30 shadow-sm">
            <User className="w-4 h-4" />
            <span>Ruta Individual</span>
          </div>
        </div>

        {/* Top Hero Crossfading Image Carousel */}
        <div className="mb-14">
          <TopImageCarousel variant="light" />
        </div>

        {/* Section Header */}
        <div className="w-full mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#17282F] mb-6 leading-tight">
            Encuentra tu Centro: Clases y Laboratorios
          </h2>

          <p className="text-stone-700 text-lg sm:text-xl leading-relaxed font-normal">
            Espacios diseñados para habitar el cuerpo desde la presencia viva, la fuerza expresiva y
            la biomecánica consciente. Prácticas regulares en grupo y mentorías privadas 1 a 1.
          </p>
        </div>

        {/* 3 Image-Rich Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {B2C_SERVICES.map((card) => (
            <div
              key={card.id}
              className="group relative bg-white rounded-3xl overflow-hidden border border-[#2E7D68]/20 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image Aspect Box */}
                <div className="relative h-64 overflow-hidden bg-stone-100">
                  <img
                    src={card.imageUrl}
                    alt={card.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    style={{
                      objectPosition:
                        card.id === 'laboratorio-danza'
                          ? 'center 60%'
                          : card.id === 'coaching-escenico'
                            ? 'center 90%'
                            : 'center',
                    }}
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8">
                  <h3 className="font-display text-2xl font-bold text-[#17282F] mb-2 leading-snug group-hover:text-[#2E7D68] transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-xs font-semibold text-[#2E7D68] mb-4 italic">
                    "{card.tagline}"
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-2.5 mb-6">
                    {card.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-stone-700">
                        <CheckCircle2 className="w-4 h-4 text-[#2E7D68] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 sm:p-8 pt-0">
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
                  className="w-full py-3.5 rounded-xl bg-[#2E7D68] hover:bg-[#256655] text-white font-bold text-xs uppercase tracking-wider transition-colors border border-[#2E7D68]/30 flex items-center justify-center gap-2 shadow-sm active:scale-98"
                >
                  <span>Detalles & Objetivos</span>
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-200" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mb-16">
          <button
            onClick={() => {
              trackEvent({
                eventType: 'button_click',
                elementId: 'b2c_cta_schedule_btn',
                elementText: 'Consultar y Agendar con Lala',
                category: 'b2c_section',
              });
              onOpenBooking('Consulta de Clases y Mentorías Individuales', 'personas');
            }}
            className="group inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl bg-[#2E7D68] hover:bg-[#256655] text-white font-extrabold text-sm uppercase tracking-wider shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 active:scale-95"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span>Consultar y Agendar con Lala</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Testimonials Section for Personas */}
        <div className="mt-8">
          <TestimonialsSection category="personas" variant="light" />
        </div>
      </div>

      {/* Class Details Modal */}
      {selectedCard && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedCard(null);
          }}
        >
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] sm:max-h-[85vh] flex flex-col shadow-2xl border border-[#2E7D68]/20 animate-in zoom-in-95 duration-200 overflow-hidden text-[#17282F]">
            {/* Modal Header */}
            <div className="px-6 sm:px-8 py-4 border-b border-stone-200 flex items-center justify-end bg-stone-50 shrink-0">
              <button
                onClick={() => setSelectedCard(null)}
                className="w-8 h-8 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-700 flex items-center justify-center transition-colors font-bold text-sm"
                aria-label="Cerrar ventana"
              >
                ✕
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-6 flex-1 divide-y divide-stone-100">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#17282F] mb-3 leading-snug">
                  {selectedCard.title}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">{selectedCard.description}</p>
              </div>

              <div className="pt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1F5A4B] mb-3">
                  Detalles de la Práctica:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="p-4 rounded-xl bg-[#EEF6F4] border border-[#2E7D68]/20">
                    <span className="text-[10px] uppercase font-bold text-[#1F5A4B] block mb-1">
                      Nivel Requerido
                    </span>
                    <span className="text-xs font-bold text-[#17282F]">{selectedCard.classDetails.level}</span>
                  </div>
                  <div className="p-4 rounded-xl bg-[#EEF6F4] border border-[#2E7D68]/20">
                    <span className="text-[10px] uppercase font-bold text-[#1F5A4B] block mb-1">
                      Ubicación & Modalidad
                    </span>
                    <span className="text-xs font-bold text-[#17282F]">
                      {selectedCard.classDetails.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#2E7D68] mb-3">
                  Objetivos de Aprendizaje:
                </h4>
                <ul className="space-y-2.5">
                  {selectedCard.classDetails.objectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-stone-700">
                      <CheckCircle2 className="w-4 h-4 text-[#2E7D68] shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sticky Footer */}
            <div className="px-6 sm:px-8 py-4 border-t border-stone-200 bg-stone-50 flex flex-col sm:flex-row gap-3 shrink-0">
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
                className="px-6 py-3.5 rounded-xl bg-stone-200 hover:bg-stone-300 text-stone-800 font-bold text-xs uppercase transition-colors"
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
