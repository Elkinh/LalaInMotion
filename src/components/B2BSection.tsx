import React, { useState } from 'react';
import { B2B_SERVICES } from '../data/portfolioData';
import { ServiceCardB2B } from '../types';
import { CommentsSection } from './CommentsSection';
import { TopImageCarousel } from './TopImageCarousel';
import {
  Building2,
  Theater,
  HeartPulse,
  Sparkles,
  CheckCircle,
  ArrowRight,
  ShieldAlert,
  Users,
  Clock,
  Briefcase,
  Calculator,
  MessageCircle,
} from 'lucide-react';
import { trackEvent } from '../lib/analytics';

interface B2BSectionProps {
  onOpenBooking: (serviceTitle: string, category: 'empresas' | 'personas') => void;
}

export const B2BSection: React.FC<B2BSectionProps> = ({ onOpenBooking }) => {
  const [selectedCard, setSelectedCard] = useState<ServiceCardB2B | null>(null);

  // Interactive B2B Estimator State
  const [teamSize, setTeamSize] = useState<'10-30' | '31-100' | '101-300' | '300+'>('31-100');
  const [selectedServiceType, setSelectedServiceType] = useState<string>('sst-sketches');
  const [sessionFrequency, setSessionFrequency] = useState<'Puntual' | 'Mensual' | 'Trimestral'>('Puntual');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Theater':
        return <Theater className="w-7 h-7 text-[#2E7D68]" />;
      case 'HeartPulse':
        return <HeartPulse className="w-7 h-7 text-[#2E7D68]" />;
      case 'Sparkles':
        return <Sparkles className="w-7 h-7 text-[#2E7D68]" />;
      default:
        return <Building2 className="w-7 h-7 text-[#2E7D68]" />;
    }
  };

  const handleEstimateProposal = () => {
    const serviceObj = B2B_SERVICES.find((s) => s.id === selectedServiceType);
    const serviceName = serviceObj ? serviceObj.title : 'Solución Corporativa';
    trackEvent({
      eventType: 'button_click',
      elementId: 'b2b_calculator_proposal',
      elementText: 'Enviar Cotización a WhatsApp',
      category: 'b2b_estimator',
      metadata: { serviceName, teamSize, sessionFrequency },
    });
    const message = `Hola Lala, solicito propuesta corporativa para:\n• Servicio: ${serviceName}\n• Tamaño del equipo: ${teamSize} colaboradores\n• Frecuencia: ${sessionFrequency}`;
    onOpenBooking(message, 'empresas');
  };

  return (
    <section id="empresas" className="relative py-24 bg-[#F2F7F6] text-[#17282F] overflow-hidden">
      {/* Decorative Subtle Background Texture */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 rounded-full bg-[#2E7D68]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 rounded-full bg-[#3B82A6]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Category Pill Tag above carousel */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2E7D68]/15 text-[#1F5A4B] font-bold text-xs uppercase tracking-widest border border-[#2E7D68]/30 shadow-sm">
            <Building2 className="w-4 h-4" />
            <span>Soluciones Corporativas</span>
          </div>
        </div>

        {/* Top Hero Crossfading Image Carousel */}
        <div className="mb-14">
          <TopImageCarousel variant="light" />
        </div>

        {/* Section Header */}
        <div className="w-full mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#17282F] mb-6 leading-tight">
            Movimiento y escena al servicio de tu bienestar y el de tu empresa
          </h2>

          <p className="text-stone-700 text-lg sm:text-xl leading-relaxed font-normal">
            Metodologías activas diseñadas para comités de SST, áreas de Talento Humano y líderes
            organizacionales que buscan reducir el ausentismo, cultivar espacios de trabajo saludables
            y enriquecer sus eventos corporativos.
          </p>
        </div>

        {/* 3 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {B2B_SERVICES.map((card) => (
            <div
              key={card.id}
              className="group relative bg-white rounded-3xl overflow-hidden border border-[#2E7D68]/20 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image Header */}
                {card.imageUrl && (
                  <div className="relative w-full h-48 sm:h-52 overflow-hidden bg-stone-100">
                    <img
                      src={card.imageUrl}
                      alt={card.title}
                      className="w-full h-full object-cover object-center"
                      referrerPolicy="no-referrer"
                    />

                    <div className="absolute bottom-3 right-3 p-2.5 rounded-xl bg-white/95 backdrop-blur-md text-[#2E7D68] shadow-md border border-white/40">
                      {getIcon(card.iconName)}
                    </div>
                  </div>
                )}

                {/* Card Content Body */}
                <div className="p-6 sm:p-8">
                  <h3 className="font-display text-2xl font-bold text-[#17282F] mb-3 leading-snug group-hover:text-[#2E7D68] transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-xs font-semibold text-[#2E7D68] mb-4 italic">
                    "{card.tagline}"
                  </p>

                  <p className="text-stone-600 text-sm leading-relaxed mb-6">
                    {card.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-2.5 mb-6">
                    {card.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-stone-700">
                        <CheckCircle className="w-4 h-4 text-[#2E7D68] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer & Impact Metric */}
              <div className="p-6 sm:p-8 pt-0">
                <div className="bg-[#EEF6F4]/90 rounded-xl p-3 mb-6 flex items-center gap-3">
                  <ShieldAlert className="w-5 h-5 text-[#2E7D68] shrink-0" />
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block">
                      Resultado Clave
                    </span>
                    <span className="text-xs font-extrabold text-[#17282F]">
                      {card.impactMetric}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    trackEvent({
                      eventType: 'button_click',
                      elementId: `b2b_service_card_${card.id}`,
                      elementText: card.title,
                      category: 'b2b_services',
                    });
                    setSelectedCard(card);
                  }}
                  className="w-full py-3.5 rounded-xl bg-stone-900 hover:bg-[#2E7D68] text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Ver Ficha Técnica y Modalidad</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive B2B Proposal Calculator Widget */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#2E7D68]/30 shadow-lg mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-[#EEF6F4] text-[#2E7D68]">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-[#17282F]">
                Cotizador Exprés de Propuestas Corporativas
              </h3>
              <p className="text-xs text-stone-500">
                Selecciona tus requerimientos y genera el borrador para enviar directamente a WhatsApp
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Step 1: Service */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
                1. Tipo de Servicio
              </label>
              <select
                value={selectedServiceType}
                onChange={(e) => setSelectedServiceType(e.target.value)}
                className="w-full p-3.5 rounded-xl bg-stone-50 border border-stone-200 text-sm font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-[#2E7D68]"
              >
                {B2B_SERVICES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 2: Colaboradores */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
                2. Número de Colaboradores
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {(['10-30', '31-100', '101-300', '300+'] as const).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setTeamSize(size)}
                    className={`py-3 rounded-lg text-xs font-bold transition-all ${
                      teamSize === size
                        ? 'bg-[#2E7D68] text-white shadow-md'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Frecuencia */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
                3. Frecuencia Deseada
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Puntual', 'Mensual', 'Trimestral'] as const).map((freq) => (
                  <button
                    key={freq}
                    type="button"
                    onClick={() => setSessionFrequency(freq)}
                    className={`py-3 rounded-lg text-xs font-bold transition-all ${
                      sessionFrequency === freq
                        ? 'bg-[#0F2A33] text-white shadow-md'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {freq}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#EEF6F4] border border-[#2E7D68]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-stone-700">
              <span className="font-bold">Resumen de solicitud: </span>
              {B2B_SERVICES.find((s) => s.id === selectedServiceType)?.title} para{' '}
              <span className="font-bold text-[#2E7D68]">{teamSize} personas</span> ({sessionFrequency}).
            </div>
            <button
              onClick={handleEstimateProposal}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#2E7D68] hover:bg-[#256655] text-white font-extrabold text-xs uppercase tracking-wider shadow-md shrink-0 transition-transform active:scale-95"
            >
              Enviar Cotización a WhatsApp
            </button>
          </div>
        </div>

        {/* Realtime Database Comments Section */}
        <CommentsSection section="empresas" />
      </div>

      {/* Technical Detail Modal */}
      {selectedCard && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedCard(null);
          }}
        >
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] sm:max-h-[85vh] flex flex-col shadow-2xl animate-in zoom-in-95 duration-200 border border-stone-200 overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 sm:px-8 py-4 border-b border-stone-100 flex items-center justify-between bg-white shrink-0">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2E7D68]/15 text-[#1F5A4B] font-bold text-xs uppercase">
                Ficha Técnica Corporativa
              </div>
              <button
                onClick={() => setSelectedCard(null)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-500 hover:text-stone-900 flex items-center justify-center transition-colors font-bold text-sm"
                aria-label="Cerrar ventana"
              >
                ✕
              </button>
            </div>

            {/* Scrollable Content Body with custom scrollbar */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-6 flex-1 divide-y divide-stone-100">
              <div>
                {selectedCard.imageUrl && (
                  <div className="relative w-full h-48 sm:h-56 rounded-2xl overflow-hidden mb-5 border border-stone-200 shadow-sm">
                    <img
                      src={selectedCard.imageUrl}
                      alt={selectedCard.title}
                      className="w-full h-full object-cover object-center"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#17282F] mb-3 leading-snug">
                  {selectedCard.title}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">{selectedCard.description}</p>
              </div>

              <div className="pt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">
                  Parámetros de Ejecución:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                    <Clock className="w-5 h-5 text-[#2E7D68] mb-1.5" />
                    <span className="text-[10px] uppercase font-bold text-stone-400 block">Duración</span>
                    <span className="text-xs font-bold text-stone-800">
                      {selectedCard.technicalDetails.duration}
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                    <Briefcase className="w-5 h-5 text-[#2E7D68] mb-1.5" />
                    <span className="text-[10px] uppercase font-bold text-stone-400 block">Modalidad</span>
                    <span className="text-xs font-bold text-stone-800">
                      {selectedCard.technicalDetails.modality}
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                    <Users className="w-5 h-5 text-[#2E7D68] mb-1.5" />
                    <span className="text-[10px] uppercase font-bold text-stone-400 block">Capacidad</span>
                    <span className="text-xs font-bold text-stone-800">
                      {selectedCard.technicalDetails.teamSize}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-3">
                  Entregables Incluidos en la Propuesta:
                </h4>
                <ul className="space-y-2.5">
                  {selectedCard.technicalDetails.deliverables.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-stone-700">
                      <CheckCircle className="w-4 h-4 text-[#2E7D68] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sticky Action Footer */}
            <div className="px-6 sm:px-8 py-4 border-t border-stone-100 bg-stone-50/90 backdrop-blur-md flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                onClick={() => {
                  trackEvent({
                    eventType: 'button_click',
                    elementId: 'b2b_modal_quote_btn',
                    elementText: selectedCard.title,
                    category: 'b2b_technical_modal',
                  });
                  setSelectedCard(null);
                  onOpenBooking(`Solicitud de ${selectedCard.title}`, 'empresas');
                }}
                className="flex-1 py-3.5 rounded-xl bg-[#2E7D68] hover:bg-[#256655] text-white font-extrabold text-xs uppercase tracking-wider shadow-md active:scale-98 transition-all flex items-center justify-center gap-2"
              >
                <span>Solicitar Cotización Directa</span>
              </button>
              <button
                onClick={() => setSelectedCard(null)}
                className="px-6 py-3.5 rounded-xl bg-white hover:bg-stone-200 text-stone-800 font-bold text-xs uppercase border border-stone-200 transition-colors"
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
