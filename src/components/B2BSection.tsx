import React, { useState } from 'react';
import { B2B_SERVICES } from '../data/portfolioData';
import { ServiceCardB2B } from '../types';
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
        return <Theater className="w-7 h-7 text-[#C86D51]" />;
      case 'HeartPulse':
        return <HeartPulse className="w-7 h-7 text-[#C86D51]" />;
      case 'Sparkles':
        return <Sparkles className="w-7 h-7 text-[#C86D51]" />;
      default:
        return <Building2 className="w-7 h-7 text-[#C86D51]" />;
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
    <section id="empresas" className="relative py-24 bg-[#F5EBE1] text-[#2A2421] overflow-hidden">
      {/* Decorative Subtle Background Texture */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 rounded-full bg-[#C86D51]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 rounded-full bg-[#E5A823]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C86D51]/15 text-[#C86D51] font-bold text-xs uppercase tracking-widest mb-4 border border-[#C86D51]/30">
            <Building2 className="w-4 h-4" />
            <span>Soluciones Corporativas</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#2A2421] mb-6 leading-tight">
            Movimiento y escena al servicio de tu bienestar y el de tu empresa
          </h2>

          <p className="text-stone-700 text-lg leading-relaxed font-normal">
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
              className="group relative bg-white rounded-2xl p-8 border border-[#C86D51]/20 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-xl bg-[#F5EBE1] border border-[#C86D51]/20">
                    {getIcon(card.iconName)}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-stone-100 text-stone-600 border border-stone-200">
                    {card.category}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#2A2421] mb-3 leading-snug group-hover:text-[#C86D51] transition-colors">
                  {card.title}
                </h3>

                <p className="text-xs font-semibold text-[#C86D51] mb-4 italic">
                  "{card.tagline}"
                </p>

                <p className="text-stone-600 text-sm leading-relaxed mb-6">
                  {card.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2.5 mb-6">
                  {card.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-stone-700">
                      <CheckCircle className="w-4 h-4 text-[#C86D51] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer & Impact Metric */}
              <div className="pt-6 border-t border-stone-100 mt-4">
                <div className="bg-[#F5EBE1]/80 rounded-xl p-3 mb-6 flex items-center gap-3">
                  <ShieldAlert className="w-5 h-5 text-[#C86D51] shrink-0" />
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block">
                      Resultado Clave
                    </span>
                    <span className="text-xs font-extrabold text-[#2A2421]">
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
                  className="w-full py-3 rounded-xl bg-stone-900 hover:bg-[#C86D51] text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                >
                  <span>Ver Ficha Técnica y Modalidad</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner with Mustard Yellow Button */}
        <div className="bg-[#0F383B] text-white rounded-3xl p-8 sm:p-12 border border-[#1A5357] shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <div className="inline-block px-3 py-1 rounded-full bg-[#E5A823]/20 text-[#E5A823] text-xs font-bold uppercase tracking-wider mb-3">
              Atención Directa a COPASST & Recursos Humanos
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold mb-3">
              ¿Requieres un plan a medida para la semana de la salud de tu empresa?
            </h3>
            <p className="text-stone-300 text-sm leading-relaxed">
              Agenda una llamada de exploración de 15 minutos. Diseñaremos una propuesta con presupuesto,
              cronograma e indicadores de impacto para la SST de tu organización.
            </p>
          </div>

          <div className="shrink-0 w-full sm:w-auto">
            <button
              onClick={() => {
                trackEvent({
                  eventType: 'button_click',
                  elementId: 'b2b_cta_banner_btn',
                  elementText: 'Agenda Asesoría Corporativa',
                  category: 'b2b_banner',
                });
                onOpenBooking('Agenda Asesoría Corporativa', 'empresas');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-5 rounded-2xl bg-[#E5A823] hover:bg-[#D99B26] text-[#0F383B] font-extrabold text-sm uppercase tracking-wider shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-95 transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>Agenda Asesoría Corporativa</span>
            </button>
          </div>
        </div>

        {/* Interactive B2B Proposal Calculator Widget */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#C86D51]/30 shadow-lg">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-[#F5EBE1] text-[#C86D51]">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-[#2A2421]">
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
                className="w-full p-3.5 rounded-xl bg-stone-50 border border-stone-200 text-sm font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-[#C86D51]"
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
                        ? 'bg-[#C86D51] text-white shadow-md'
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
                        ? 'bg-[#0F383B] text-white shadow-md'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {freq}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#F5EBE1] border border-[#C86D51]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-stone-700">
              <span className="font-bold">Resumen de solicitud: </span>
              {B2B_SERVICES.find((s) => s.id === selectedServiceType)?.title} para{' '}
              <span className="font-bold text-[#C86D51]">{teamSize} personas</span> ({sessionFrequency}).
            </div>
            <button
              onClick={handleEstimateProposal}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#E5A823] hover:bg-[#D99B26] text-[#0F383B] font-extrabold text-xs uppercase tracking-wider shadow-md shrink-0 transition-transform active:scale-95"
            >
              Enviar Cotización a WhatsApp
            </button>
          </div>
        </div>
      </div>

      {/* Technical Detail Modal */}
      {selectedCard && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-8 relative shadow-2xl animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedCard(null)}
              className="absolute top-6 right-6 text-stone-400 hover:text-stone-800 text-xl font-bold"
            >
              ✕
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C86D51]/15 text-[#C86D51] font-bold text-xs uppercase mb-4">
              Ficha Técnica Corporativa
            </div>

            <h3 className="font-display text-2xl font-extrabold text-[#2A2421] mb-2">
              {selectedCard.title}
            </h3>
            <p className="text-stone-600 text-sm mb-6">{selectedCard.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                <Clock className="w-5 h-5 text-[#C86D51] mb-1" />
                <span className="text-[10px] uppercase font-bold text-stone-400 block">Duración</span>
                <span className="text-xs font-bold text-stone-800">
                  {selectedCard.technicalDetails.duration}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                <Briefcase className="w-5 h-5 text-[#C86D51] mb-1" />
                <span className="text-[10px] uppercase font-bold text-stone-400 block">Modalidad</span>
                <span className="text-xs font-bold text-stone-800">
                  {selectedCard.technicalDetails.modality}
                </span>
              </div>
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                <Users className="w-5 h-5 text-[#C86D51] mb-1" />
                <span className="text-[10px] uppercase font-bold text-stone-400 block">Capacidad</span>
                <span className="text-xs font-bold text-stone-800">
                  {selectedCard.technicalDetails.teamSize}
                </span>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-600 mb-3">
                Entregables Incluidos:
              </h4>
              <ul className="space-y-2">
                {selectedCard.technicalDetails.deliverables.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-stone-700">
                    <CheckCircle className="w-4 h-4 text-[#C86D51]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-stone-100 flex gap-4">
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
                className="flex-1 py-3.5 rounded-xl bg-[#E5A823] hover:bg-[#D99B26] text-[#0F383B] font-extrabold text-xs uppercase tracking-wider shadow-md"
              >
                Solicitar Cotización Directa
              </button>
              <button
                onClick={() => setSelectedCard(null)}
                className="px-6 py-3.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs uppercase"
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
