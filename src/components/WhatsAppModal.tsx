import React, { useState, useEffect } from 'react';
import { BookingModalState } from '../types';
import { WHATSAPP_PHONE } from '../data/portfolioData';
import { MessageCircle, X, CheckCircle, ArrowRight, Building2, User, Send } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

interface WhatsAppModalProps {
  modalState: BookingModalState;
  onClose: () => void;
}

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({ modalState, onClose }) => {
  const [userName, setUserName] = useState('');
  const [userRoleOrCompany, setUserRoleOrCompany] = useState('');
  const [customMessage, setCustomMessage] = useState('');

  useEffect(() => {
    setCustomMessage(modalState.prefilledMessage || '');
  }, [modalState]);

  if (!modalState.isOpen) return null;

  const handleSendToWhatsApp = () => {
    trackEvent({
      eventType: 'lead_form_submit',
      elementId: 'whatsapp_modal_send',
      elementText: 'Abrir WhatsApp con este Mensaje',
      category: 'booking_lead',
      metadata: {
        serviceTitle: modalState.serviceTitle,
        category: modalState.category,
        hasName: Boolean(userName.trim()),
        hasRole: Boolean(userRoleOrCompany.trim()),
      },
    });

    const namePart = userName.trim() ? `\n• Nombre: ${userName.trim()}` : '';
    const companyPart = userRoleOrCompany.trim() ? `\n• Empresa/Rol: ${userRoleOrCompany.trim()}` : '';
    const mainText = customMessage || modalState.prefilledMessage || 'Hola Lala, deseo solicitar información sobre tus clases y servicios corporativos.';

    const fullText = `Hola Lala! 👋\n\n${mainText}${namePart}${companyPart}\n\nQuedo atento(a) a tu respuesta para coordinar.`;

    const encodedText = encodeURIComponent(fullText);
    const waUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodedText}`;

    // Open in new tab simulating WhatsApp redirection
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-8 relative shadow-2xl animate-in zoom-in-95 duration-200 border border-stone-200">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-stone-400 hover:text-stone-800 text-xl font-bold p-1 rounded-full hover:bg-stone-100"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Icon Badge */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-sm">
            <MessageCircle className="w-6 h-6 fill-current" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 inline-block mb-0.5">
              Redirección a WhatsApp
            </span>
            <h3 className="font-display text-xl font-extrabold text-[#2A2421]">
              Agendar Asesoría o Clase
            </h3>
          </div>
        </div>

        {/* Context Header */}
        <div className="p-4 rounded-2xl bg-[#F5EBE1] border border-[#C86D51]/20 mb-6">
          <span className="text-[10px] uppercase font-extrabold tracking-wider text-stone-500 block mb-1">
            Asunto Seleccionado
          </span>
          <span className="text-xs font-bold text-[#2A2421]">
            {modalState.serviceTitle || 'Contacto General LalaInMotion'}
          </span>
        </div>

        {/* Input Form */}
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1">
              Tu Nombre Completo
            </label>
            <input
              type="text"
              placeholder="Ej. Maria Fernanda Gómez"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-sm font-medium text-stone-800 focus:outline-none focus:ring-2 focus:ring-[#C86D51]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1">
              Empresa / Rol (Opcional)
            </label>
            <input
              type="text"
              placeholder="Ej. Directora SST en Tech Corp / Bailarina"
              value={userRoleOrCompany}
              onChange={(e) => setUserRoleOrCompany(e.target.value)}
              className="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-sm font-medium text-stone-800 focus:outline-none focus:ring-2 focus:ring-[#C86D51]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1">
              Mensaje Predefinido
            </label>
            <textarea
              rows={3}
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              className="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs font-medium text-stone-800 focus:outline-none focus:ring-2 focus:ring-[#C86D51]"
            />
          </div>
        </div>

        {/* Action Button */}
        <div className="space-y-3">
          <button
            onClick={handleSendToWhatsApp}
            className="w-full py-4 rounded-xl bg-[#E5A823] hover:bg-[#D99B26] text-[#0F383B] font-extrabold text-sm uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <Send className="w-4 h-4 fill-current" />
            <span>Abrir WhatsApp con este Mensaje</span>
          </button>

          <p className="text-[11px] text-center text-stone-400">
            Serás redirigido directamente al chat de WhatsApp oficial de LalaInMotion.
          </p>
        </div>
      </div>
    </div>
  );
};
