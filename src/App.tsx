import React, { useState } from 'react';
import { ActiveView, BookingModalState, VideoModalState, ReelItem } from './types';
import { LandingSelector } from './components/LandingSelector';
import { Header } from './components/Header';
import { B2BSection } from './components/B2BSection';
import { B2CSection } from './components/B2CSection';
import { PortfolioReels } from './components/PortfolioReels';
import { AboutCredentials } from './components/AboutCredentials';
import { ArtistProfile } from './components/ArtistProfile';
import { FilosofiaMovimiento } from './components/FilosofiaMovimiento';
import { BookSection } from './components/BookSection';
import { EnEscenaSection } from './components/EnEscenaSection';
import { ReelSection } from './components/ReelSection';
import { Footer } from './components/Footer';
import { WhatsAppModal } from './components/WhatsAppModal';
import { VideoModal } from './components/VideoModal';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('selector');

  const [bookingModal, setBookingModal] = useState<BookingModalState>({
    isOpen: false,
    serviceTitle: '',
    serviceCategory: 'general',
    prefilledMessage: '',
  });

  const [videoModal, setVideoModal] = useState<VideoModalState>({
    isOpen: false,
    reel: null,
  });

  const handleOpenBooking = (
    serviceTitle: string,
    category: 'empresas' | 'personas' | 'general'
  ) => {
    let prefilledMessage = '';
    if (category === 'empresas') {
      prefilledMessage = `Hola Lala, estoy interesado(a) en la propuesta para Empresas: "${serviceTitle}". Quisiera agendar una asesoría de exploración.`;
    } else if (category === 'personas') {
      prefilledMessage = `Hola Lala, estoy interesado(a) en las clases y programas para Personas: "${serviceTitle}". Quisiera consultar horarios y cupos disponibles.`;
    } else {
      prefilledMessage = `Hola Lala, ${serviceTitle}. Quisiera comunicarme directamente contigo.`;
    }

    setBookingModal({
      isOpen: true,
      serviceTitle,
      serviceCategory: category,
      prefilledMessage,
    });
  };

  const handleOpenVideo = (reel: ReelItem) => {
    setVideoModal({
      isOpen: true,
      reel,
    });
  };

  return (
    <div className="min-h-screen bg-[#F2F7F6] text-[#17282F] font-sans selection:bg-[#2E7D68] selection:text-white">
      {/* 1. INITIAL LANDING SELECTOR SCREEN (Dynamic Animated Gradient) */}
      {activeView === 'selector' && (
        <LandingSelector onSelectView={setActiveView} />
      )}

      {/* 2. PAGE VIEWS (Empresas, Personas, Portafolio, Acerca) */}
      {activeView !== 'selector' && (
        <>
          <Header
            activeView={activeView}
            setActiveView={setActiveView}
            onOpenBooking={handleOpenBooking}
          />

          <main className="pt-20">
            {activeView === 'empresas' && (
              <>
                <B2BSection onOpenBooking={handleOpenBooking} />
                <div className="bg-[#0F2A33] py-12 px-6 text-center border-t border-white/10">
                  <p className="text-stone-300 text-sm mb-4">
                    ¿Deseas explorar también las opciones de clases individuales y talleres?
                  </p>
                  <button
                    onClick={() => setActiveView('personas')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3B82A6] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#316F8F] transition-colors shadow-md"
                  >
                    <span>Ver Clases para Personas →</span>
                  </button>
                </div>
              </>
            )}

            {activeView === 'personas' && (
              <>
                <B2CSection onOpenBooking={handleOpenBooking} />
                <div className="bg-[#EEF6F4] py-12 px-6 text-center border-t border-[#2E7D68]/20">
                  <p className="text-stone-700 text-sm mb-4">
                    ¿Buscas soluciones corporativas para tu empresa o equipo de trabajo?
                  </p>
                  <button
                    onClick={() => setActiveView('empresas')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2E7D68] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#256655] transition-colors shadow-md"
                  >
                    <span>Ver Servicios Corporativos →</span>
                  </button>
                </div>
              </>
            )}

            {activeView === 'portafolio' && (
              <PortfolioReels onOpenVideo={handleOpenVideo} />
            )}

            {activeView === 'filosofia' && (
              <FilosofiaMovimiento />
            )}

            {activeView === 'artistico' && (
              <ArtistProfile />
            )}

            {activeView === 'acerca' && (
              <AboutCredentials />
            )}

            {activeView === 'book' && (
              <BookSection onOpenBooking={handleOpenBooking} />
            )}

            {activeView === 'en-escena' && (
              <EnEscenaSection onOpenBooking={handleOpenBooking} />
            )}

            {activeView === 'reel' && (
              <ReelSection onOpenBooking={handleOpenBooking} />
            )}
          </main>

          <Footer onOpenBooking={handleOpenBooking} />
        </>
      )}

      {/* Interactive WhatsApp Booking Modal */}
      <WhatsAppModal
        modalState={bookingModal}
        onClose={() => setBookingModal((prev) => ({ ...prev, isOpen: false }))}
      />

      {/* Reel Video Player Modal */}
      <VideoModal
        modalState={videoModal}
        onClose={() => setVideoModal({ isOpen: false, reel: null })}
        onOpenBooking={handleOpenBooking}
      />
    </div>
  );
}

