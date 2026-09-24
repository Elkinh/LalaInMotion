import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, MessageCircle, Camera } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

export interface BookPhoto {
  id: string;
  url: string;
  category: 'artistico' | 'bienestar';
}

export const BOOK_PHOTOS: BookPhoto[] = [
  {
    id: 'book-artistico-13',
    url: 'https://lh3.googleusercontent.com/d/1Q3o0NgON1NeDpBmhowYJprsg8kJzGifc',
    category: 'artistico',
  },
  {
    id: 'book-artistico-14',
    url: 'https://lh3.googleusercontent.com/d/16hH74IG-zv7RPVp9NAdDYXITnEoLFZSs',
    category: 'artistico',
  },
  {
    id: 'book-artistico-15',
    url: 'https://lh3.googleusercontent.com/d/1e68ugJzXmidoNed1lAsYiDduHwy0dylg',
    category: 'artistico',
  },
  {
    id: 'book-artistico-16',
    url: 'https://lh3.googleusercontent.com/d/1dRVliNAKI2iDdHF2fPIXPwT4lKheHw1S',
    category: 'artistico',
  },
  {
    id: 'book-artistico-17',
    url: 'https://lh3.googleusercontent.com/d/1yfGTL2_4UH7ev9fyFPHtD6swMOWFZ1oW',
    category: 'artistico',
  },
  {
    id: 'book-artistico-18',
    url: 'https://lh3.googleusercontent.com/d/199R-tMEjRnFTPWqGWlQlfjFfi_xnHO0G',
    category: 'artistico',
  },
  {
    id: 'book-artistico-19',
    url: 'https://lh3.googleusercontent.com/d/19rF8h2eb6f8B-8ANSfyWvmzoX9_CLrQr',
    category: 'artistico',
  },
  {
    id: 'book-artistico-20',
    url: 'https://lh3.googleusercontent.com/d/1krFPorf34eaynpEF_RNCBYbsflXB4v6V',
    category: 'artistico',
  },
  {
    id: 'book-artistico-21',
    url: 'https://lh3.googleusercontent.com/d/1OjrjddTf4n756-oB92_sA3B_aawfqiUR',
    category: 'artistico',
  },
  {
    id: 'book-artistico-22',
    url: 'https://lh3.googleusercontent.com/d/1Ol6n2OcMpoDVYGQdJSz2ApHaHztVLXlM',
    category: 'artistico',
  },
    {
    id: 'book-artistico-1',
    url: 'https://lh3.googleusercontent.com/d/16RIvC3oR2x2Yk-iNsQGrV4PyIEBqjZky',
    category: 'artistico',
  },
  {
    id: 'book-artistico-2',
    url: 'https://lh3.googleusercontent.com/d/15Livb5trnbHw7NZiD2Iy4jW-7V2GDp8L',
    category: 'artistico',
  },
  {
    id: 'book-artistico-3',
    url: 'https://lh3.googleusercontent.com/d/1TLUADKd4_Lh8Trki_z549SfNmS6r3Kig',
    category: 'artistico',
  },
  {
    id: 'book-artistico-4',
    url: 'https://lh3.googleusercontent.com/d/1sFWRCZvTR82U7NL__4j7_XcNZZSnLMk4',
    category: 'artistico',
  },
  {
    id: 'book-artistico-5',
    url: 'https://lh3.googleusercontent.com/d/1aEGtpJBWxTqzEjcfAEjWfWuWkkS9sWlh',
    category: 'artistico',
  },
  {
    id: 'book-artistico-6',
    url: 'https://lh3.googleusercontent.com/d/1kPpearMvm55Px1UAKo7azEh8NGg8IF6v',
    category: 'artistico',
  },
  {
    id: 'book-artistico-7',
    url: 'https://lh3.googleusercontent.com/d/1uGP1NDb3f9euRpsiOA3SUVo8HaFYcnwY',
    category: 'artistico',
  },
  {
    id: 'book-artistico-8',
    url: 'https://lh3.googleusercontent.com/d/145PNfRBATE68M0MRT1YRtsZDRlWF7swt',
    category: 'artistico',
  },
  {
    id: 'book-artistico-9',
    url: 'https://lh3.googleusercontent.com/d/12rr77jkvSiQDFuFdErHso0RPg7VRC_3S',
    category: 'artistico',
  },
  {
    id: 'book-artistico-10',
    url: 'https://lh3.googleusercontent.com/d/1DJYujVVFChQmB3PGo-u-rbK_wzc4eTdx',
    category: 'artistico',
  },
  {
    id: 'book-artistico-11',
    url: 'https://lh3.googleusercontent.com/d/1ayL9vAafjLAzSLwsbn3Qw_YbF-i31G8f',
    category: 'artistico',
  },
  {
    id: 'book-artistico-12',
    url: 'https://lh3.googleusercontent.com/d/1LjIDxwh3BSQ-0DKY6jmgxnPrZPHI1wZu',
    category: 'artistico',
  },
  {
    id: 'book-bienestar-1',
    url: 'https://lh3.googleusercontent.com/d/1sGsFOtpHGKkNAhZlgb3onuau3F8BYkC2',
    category: 'bienestar',
  },
  {
    id: 'book-bienestar-2',
    url: 'https://lh3.googleusercontent.com/d/1Ils6PsmeFcpqTYoCT-aO3ofJYrO4veLy',
    category: 'bienestar',
  },
  {
    id: 'book-bienestar-3',
    url: 'https://lh3.googleusercontent.com/d/18uPrOYDutXegQ12cHDEyj9k8TL9D_QmM',
    category: 'bienestar',
  },
  {
    id: 'book-bienestar-4',
    url: 'https://lh3.googleusercontent.com/d/1e1O-aAVamBbj9T9f_MqDE4Nper8hju_z',
    category: 'bienestar',
  },
  {
    id: 'book-bienestar-5',
    url: 'https://lh3.googleusercontent.com/d/17nN3BJkIVDxC1wSGBStAvv7k2O-eC5w-',
    category: 'bienestar',
  },
  {
    id: 'book-bienestar-6',
    url: 'https://lh3.googleusercontent.com/d/1Lv4_jfItrFLriR6AoSa6hLo3wXUKwfbI',
    category: 'bienestar',
  },
  {
    id: 'book-bienestar-7',
    url: 'https://lh3.googleusercontent.com/d/1bIuQvne0SUxK7xuNRsXw7N9dWGRMOUn5',
    category: 'bienestar',
  }
];

interface BookSectionProps {
  onOpenBooking?: (serviceTitle: string, category: 'empresas' | 'personas' | 'general') => void;
}

export const BookSection: React.FC<BookSectionProps> = ({ onOpenBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState<'todos' | 'artistico' | 'bienestar'>('todos');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = selectedCategory === 'todos'
    ? BOOK_PHOTOS
    : BOOK_PHOTOS.filter((p) => p.category === selectedCategory);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev !== null ? (prev + 1) % filteredPhotos.length : null));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev !== null ? (prev === 0 ? filteredPhotos.length - 1 : prev - 1) : null
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const openLightbox = (index: number) => {
    trackEvent({
      eventType: 'button_click',
      elementId: `book_photo_${filteredPhotos[index].id}`,
      elementText: `Foto ${index + 1}`,
      category: 'book_gallery',
    });
    setLightboxIndex(index);
  };

  const nextPhoto = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length);
  };

  const prevPhoto = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === 0 ? filteredPhotos.length - 1 : lightboxIndex - 1);
  };

  return (
    <div className="min-h-screen bg-[#FAFCFB] text-[#17282F] py-10 sm:py-14 lg:py-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Section */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#17282F] mb-6">
            Book
          </h1>

          {/* Filter Categories: Solo Artístico y Bienestar Corporativo */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 p-1.5 bg-stone-100/90 rounded-full border border-stone-200/60 shadow-inner">
            <button
              onClick={() => {
                setSelectedCategory('todos');
                trackEvent({
                  eventType: 'filter_change',
                  elementId: 'book_filter_todos',
                  elementText: 'Todas',
                  category: 'book_page',
                });
              }}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                selectedCategory === 'todos'
                  ? 'bg-[#17282F] text-white shadow-sm'
                  : 'text-stone-600 hover:text-[#17282F] hover:bg-stone-200/60'
              }`}
            >
              Todas ({BOOK_PHOTOS.length})
            </button>
            <button
              onClick={() => {
                setSelectedCategory('artistico');
                trackEvent({
                  eventType: 'filter_change',
                  elementId: 'book_filter_artistico',
                  elementText: 'Artístico',
                  category: 'book_page',
                });
              }}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                selectedCategory === 'artistico'
                  ? 'bg-[#17282F] text-white shadow-sm'
                  : 'text-stone-600 hover:text-[#17282F] hover:bg-stone-200/60'
              }`}
            >
              Artístico
            </button>
            <button
              onClick={() => {
                setSelectedCategory('bienestar');
                trackEvent({
                  eventType: 'filter_change',
                  elementId: 'book_filter_bienestar',
                  elementText: 'Bienestar Corporativo',
                  category: 'book_page',
                });
              }}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                selectedCategory === 'bienestar'
                  ? 'bg-[#17282F] text-white shadow-sm'
                  : 'text-stone-600 hover:text-[#17282F] hover:bg-stone-200/60'
              }`}
            >
              Bienestar Corporativo
            </button>
          </div>
        </div>

        {/* Pure Clean 3-Column Grid Layout with tighter spacing and subtle corners matching editorial contact sheet */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5 sm:gap-2.5 lg:gap-3">
          {filteredPhotos.map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => openLightbox(index)}
              className="group relative bg-stone-100 rounded-sm overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 cursor-pointer aspect-[4/5]"
            >
              <img
                src={photo.url}
                alt={`Lala in Motion - Book ${index + 1}`}
                className="w-full h-full object-cover object-center group-hover:scale-[1.01] transition-transform duration-500"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>

        {/* Bottom Booking / Contact Call to Action */}
        <div className="mt-16 sm:mt-20 max-w-3xl mx-auto bg-gradient-to-br from-[#0F2A33] to-[#1A4B54] rounded-3xl p-8 sm:p-12 text-center text-white shadow-2xl relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#76CBB0]/20 blur-3xl pointer-events-none" />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-[#8ACBE3] text-xs font-bold uppercase tracking-widest mb-4 border border-white/15">
              <Camera className="w-3.5 h-3.5" />
              <span>Colaboraciones & Proyectos</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-4 leading-tight">
              ¿Deseas contar con Lala para castings, sesiones escénicas o talleres?
            </h2>
            <p className="text-stone-300 text-sm sm:text-base mb-8 max-w-xl mx-auto font-normal leading-relaxed">
              Disponible para proyectos artísticos, dirección de movimiento, sesiones de entrenamiento somático e intervenciones en vivo.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => {
                  trackEvent({
                    eventType: 'contact_click',
                    elementId: 'book_contact_cta',
                    elementText: 'Contactar por WhatsApp',
                    category: 'book_page',
                  });
                  if (onOpenBooking) {
                    onOpenBooking('Contacto sobre Book & Proyectos Artísticos', 'general');
                  }
                }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2E7D68] hover:bg-[#256655] text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Escribir directamente a Lala</span>
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          {/* Close Button */}
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors z-50 focus:outline-none"
            aria-label="Cerrar"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Arrows */}
          <button
            onClick={prevPhoto}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all hover:scale-110 active:scale-95 z-50 focus:outline-none"
            aria-label="Foto anterior"
          >
            <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>

          <button
            onClick={nextPhoto}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all hover:scale-110 active:scale-95 z-50 focus:outline-none"
            aria-label="Siguiente foto"
          >
            <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>

          {/* Main Photo Display */}
          <div className="relative max-w-5xl max-h-[85vh] w-full h-full flex flex-col items-center justify-center">
            <img
              src={filteredPhotos[lightboxIndex].url}
              alt={`Lala in Motion - ${lightboxIndex + 1}`}
              className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl"
              referrerPolicy="no-referrer"
            />

            {/* Simple Counter */}
            <div className="mt-3 text-center text-stone-400 text-xs font-medium">
              {lightboxIndex + 1} de {filteredPhotos.length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
