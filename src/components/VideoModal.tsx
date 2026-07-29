import React from 'react';
import { VideoModalState } from '../types';
import { X, Play, Clock, CheckCircle, Video } from 'lucide-react';

interface VideoModalProps {
  modalState: VideoModalState;
  onClose: () => void;
  onOpenBooking: (serviceTitle: string, category: 'empresas' | 'personas' | 'general') => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ modalState, onClose, onOpenBooking }) => {
  if (!modalState.isOpen || !modalState.reel) return null;

  const { reel } = modalState;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0A2E31] rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#E5A823]/40 relative animate-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-[#E5A823] hover:text-[#0F383B] flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Video Player Header Frame */}
        <div className="relative aspect-video bg-black">
          <video
            src={reel.videoUrl}
            controls
            autoPlay
            playsInline
            className="w-full h-full object-contain"
          >
            Tu navegador no soporta reproducción de video.
          </video>
        </div>

        {/* Video Info Body */}
        <div className="p-8 text-white">
          <div className="flex items-center gap-3 mb-3">
            <span className="px-3 py-1 rounded-full bg-[#155256] text-[#E5A823] font-bold text-xs uppercase tracking-wider border border-[#E5A823]/30">
              {reel.typeLabel}
            </span>
            <span className="text-xs font-mono text-stone-300 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#E5A823]" />
              <span>{reel.duration}</span>
            </span>
          </div>

          <h3 className="font-display text-2xl font-extrabold text-white mb-3">
            {reel.title}
          </h3>

          <p className="text-stone-300 text-sm leading-relaxed mb-6">
            {reel.description}
          </p>

          <div className="mb-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#E5A823] mb-2">
              Puntos Destacados del Carrete:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {reel.keyHighlights.map((hl, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-stone-200">
                  <CheckCircle className="w-4 h-4 text-[#E5A823] shrink-0" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                onClose();
                onOpenBooking(`Interés en servicio tras ver: ${reel.title}`, reel.category === 'b2b' ? 'empresas' : 'personas');
              }}
              className="flex-1 py-3.5 rounded-xl bg-[#E5A823] hover:bg-[#D99B26] text-[#0F383B] font-extrabold text-xs uppercase tracking-wider shadow-lg"
            >
              Consultar sobre este Proyecto por WhatsApp
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3.5 rounded-xl bg-[#155256] hover:bg-[#1A6267] text-white font-bold text-xs uppercase"
            >
              Cerrar Player
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
