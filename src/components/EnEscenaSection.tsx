import React, { useState, useEffect } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight, MessageCircle, Film } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

export interface ScenicWork {
  id: string;
  credit: string;
  title: string;
  details: string;
  images: string[];
  year: string;
  description: string;
}

export const SCENIC_WORKS: ScenicWork[] = [
  {
    id: 'trimodias',
    credit: 'Ana María Benavides.',
    title: 'TRIMODIAS',
    details: 'Ensamble de Danza. 2025',
    images: [
      'https://lh3.googleusercontent.com/d/19VdHC5cB0GjSucM0j5_encinBrQjUEKv',
      'https://lh3.googleusercontent.com/d/1Ds-ngyIqRD12uDPWvCriu-1gerSJBT2y',
      'https://lh3.googleusercontent.com/d/12R5IRktCMOVkohWphUE06cp4vAjQqD7L',
      'https://lh3.googleusercontent.com/d/1Wy_VBA4ElxJfd9hNo54kCU3jOOuWoKy6',
      'https://lh3.googleusercontent.com/d/1BOSwWySa6-ANQPgVVJgJoGromQQQ2Qok',
      'https://lh3.googleusercontent.com/d/1X7OJAFKWoc-kdn1LAmppajreeaEM6xGn',
    ],
    year: '2025',
    description: 'Un ensamble que muestra lo que sucede detrás del escenario en las producciones artísticas. A través de la danza, explora las dinámicas, situaciones y esfuerzos del backstage, dando valor a los trabajos invisibles y al esfuerzo colectivo que hacen posible cada espectáculo.',
  },
  {
    id: 'air',
    credit: 'Leonardo Giron.',
    title: 'AIR',
    details: 'Ensamble Interdisciplinar. 2024',
    images: [
      'https://lh3.googleusercontent.com/d/1pQt9FN1pFoxf4XRa3YuZkGdjgEAGHIvd',
      'https://lh3.googleusercontent.com/d/1BFabeARZXs8jPO91TXHyChmsS3xFPnd-',
      'https://lh3.googleusercontent.com/d/1QZPy213sD1HKdcxVRDKp76iuCiduZLmU',
      'https://lh3.googleusercontent.com/d/1KgSoXpmLSwzq4DzIz5r1fxaVGEjRqC8X',
      'https://lh3.googleusercontent.com/d/1_76iTwKmXtD0_5dPw2NB4qunSlWgW4Je',
      'https://lh3.googleusercontent.com/d/1ftJSwiXxo2bxtYJNFX1uARgNh3rooZpC',
    ],
    year: '2024',
    description: 'Un ensamble interdisciplinar que desafía los límites físicos del cuerpo mediante la danza, la actuación y las técnicas circenses. A través de acrobacias, cargadas, deslizamientos y retos corporales, explora nuevas posibilidades de movimiento y formas de desafiar la gravedad.',
  },
  {
    id: 'residencia-misha',
    credit: 'Misha Gabriel Hamilton.',
    title: 'RESIDENCIA ARTÍSTICA CON MISHA GABRIEL',
    details: 'Show Michael Jackson. 2024',
    images: [
      'https://lh3.googleusercontent.com/d/1YDMv0WxZ8DIEzO-GlhRV_TS8t9XSB3K2',
      'https://lh3.googleusercontent.com/d/1v3LY8SPCOFHeRgTDnrgES04Yj0wF5KLw',
      'https://lh3.googleusercontent.com/d/1D88C5m1_Ze1CNuKDK44iyBITXXo3o-Ze',
      'https://lh3.googleusercontent.com/d/1xjv75t-r-ENnXMkVkPKm7cbhvlT9Y8gG',
      'https://lh3.googleusercontent.com/d/1IanQAoF2kcRJPgzB9Iem5mc-h-wIQyxS',
    ],
    year: '2024',
    description: 'Una residencia artística de cuatro días junto al coreógrafo Misha Gabriel, reconocido por su trabajo en el universo coreográfico de Michael Jackson. Un espacio intensivo de formación, creación y exploración a través de coreografías, música y nuevos aprendizajes, que culminó con una gran puesta en escena en teatro.',
  },
  {
    id: 'laboratorio-canessa',
    credit: 'Humberto Canessa.',
    title: 'LABORATORIO DE COMPOSICIÓN COREOGRÁFICA',
    details: '2024',
    images: [
      'https://lh3.googleusercontent.com/d/18KJzOuk0rdPPoDT6ZsDNAAy3S6y7ORv2',
      'https://lh3.googleusercontent.com/d/1hnMTp8tnTrsK3UQpTh5lrZqmMaTO9nH6',
      'https://lh3.googleusercontent.com/d/1x84wk0fu96nPCAjWB3ooZvcU92GzJ58P',
      'https://lh3.googleusercontent.com/d/1e17Ao-Q620ewaftCZPP8ktV6Iu3wGNbX',
    ],
    year: '2024',
    description: 'Un espacio de exploración y creación coreográfica desde la expresión personal. La pieza propone expresar la libertad a través de la esencia pura del movimiento, sin condicionarse por lo que está bien o mal, sino desde el simple hecho de ser, existir y moverse auténticamente.',
  },
  {
    id: 'las-palabras',
    credit: 'Marcia Cabrera.',
    title: 'LAS PALABRAS',
    details: 'Ensamble de Teatro. 2023',
    images: [
      'https://lh3.googleusercontent.com/d/1v-FGUH_CSMnjXT0a5Qlao6vl3z4xMvtS',
      'https://lh3.googleusercontent.com/d/1YlKS6y4sC-rzDP3d5GZhysKOnLOK0Oqf',
      'https://lh3.googleusercontent.com/d/1S5o1QbFac6MHgIzE9y-nI-bHYf4DWe3E',
    ],
    year: '2023',
    description: 'Un ensamble de rimas y versos que construye historias sobre el amor, la amistad, las relaciones y la cotidianidad. A través de la interpretación y la palabra, transforma experiencias y emociones comunes en relatos poéticos con los que todos podemos identificarnos.',
  },
  {
    id: 'animosidad',
    credit: 'JoseQfaces.',
    title: 'ANIMOSIDAD',
    details: 'Ensamble de danza Urbana. 2022',
    images: [
      'https://lh3.googleusercontent.com/d/11uZHyr0eOYlZQ_9nG1nMDxvnJBoAeo-q',
      'https://lh3.googleusercontent.com/d/1bKyShVUPhWy4SWH-lyMKMFGcJWjnrtXp',
      'https://lh3.googleusercontent.com/d/1yGpJ2hqZzJq7Gk91q5Lj7XQQPTG4iHXj',
      'https://lh3.googleusercontent.com/d/1zIw3zswB43CyUt23jHv-nIIfhOI1bgf5',
      'https://lh3.googleusercontent.com/d/1wYEb3NL4R-16P4hOUgcNvq_VoruCg9QI',
    ],
    year: '2022',
    description: 'Un ensamble que aborda situaciones de la vida cotidiana relacionadas con la discriminación y la violencia hacia comunidades negras, personas LGBT+ y mujeres. A través de la danza y la expresión corporal, explora problemáticas como el racismo y el feminicidio, invitando a reflexionar sobre las realidades y prejuicios presentes en la sociedad.',
  },
];

interface ScenicWorkCardProps {
  work: ScenicWork;
  workIndex: number;
  isImageLeft: boolean;
  onOpenLightbox: (workIndex: number, imageIndex: number) => void;
}

const ScenicWorkCard: React.FC<ScenicWorkCardProps> = ({
  work,
  workIndex,
  isImageLeft,
  onOpenLightbox,
}) => {
  const [currentImgIndex, setCurrentImgIndex] = useState<number>(0);

  // Auto-advance photos every 3 seconds
  useEffect(() => {
    if (work.images.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentImgIndex((prev) => (prev + 1) % work.images.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [work.images.length]);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev + 1) % work.images.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev === 0 ? work.images.length - 1 : prev - 1));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 w-full border-b border-white/10 bg-black min-h-[380px] sm:min-h-[460px] lg:min-h-[520px]">
      {/* Image Carousel Column */}
      <div
        onClick={() => onOpenLightbox(workIndex, currentImgIndex)}
        className={`relative group cursor-pointer overflow-hidden bg-stone-950 flex items-center justify-center min-h-[340px] sm:min-h-[420px] lg:min-h-full ${
          isImageLeft ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        {/* Layered Crossfading Images */}
        {work.images.map((imgUrl, imgIdx) => {
          const isActive = imgIdx === currentImgIndex;
          return (
            <div
              key={imgIdx}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={imgUrl}
                alt={`${work.title} - Foto ${imgIdx + 1}`}
                className="w-full h-full object-contain object-center transition-transform duration-700 brightness-95 group-hover:brightness-105"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          );
        })}

        {/* Subtle Gradient & Hover Overlay */}
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300 z-20 pointer-events-none" />

        {/* Mini Previous/Next Arrows on Hover */}
        {work.images.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white/90 backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 z-30 focus:outline-none hover:scale-110"
              aria-label="Foto previa"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white/90 backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 z-30 focus:outline-none hover:scale-110"
              aria-label="Foto siguiente"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* Floating Zoom Fullscreen Icon */}
        <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 p-2.5 sm:p-3 rounded-full bg-black/60 backdrop-blur-md text-white/80 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 z-30">
          <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5" />
        </div>
      </div>

      {/* Text Column (Pure Black, Crisp Typography matching reference) */}
      <div
        className={`flex flex-col justify-center p-8 sm:p-12 lg:p-16 xl:p-20 bg-black ${
          isImageLeft ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        {/* Small Author/Director/Credits header with period */}
        <span className="text-stone-400 text-sm sm:text-base font-normal tracking-wide mb-3 block">
          {work.credit}
        </span>

        {/* Big Bold Clean Title */}
        <h2 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-3 leading-tight">
          {work.title}
        </h2>

        {/* Subtitle / Details info */}
        <p className="text-stone-300 text-base sm:text-lg font-normal mb-6 leading-relaxed">
          {work.details}
        </p>

        {/* Brief Artistic Description */}
        {work.description && (
          <p className="text-stone-500 text-sm sm:text-base font-light leading-relaxed max-w-xl">
            {work.description}
          </p>
        )}
      </div>
    </div>
  );
};

interface EnEscenaSectionProps {
  onOpenBooking?: (serviceTitle: string, category: 'empresas' | 'personas' | 'general') => void;
}

export const EnEscenaSection: React.FC<EnEscenaSectionProps> = ({ onOpenBooking }) => {
  const [lightboxState, setLightboxState] = useState<{ workIndex: number; imageIndex: number } | null>(null);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxState) return;
      if (e.key === 'Escape') {
        setLightboxState(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxState((prev) => {
          if (!prev) return null;
          const currentWork = SCENIC_WORKS[prev.workIndex];
          const nextImageIndex = (prev.imageIndex + 1) % currentWork.images.length;
          return { ...prev, imageIndex: nextImageIndex };
        });
      } else if (e.key === 'ArrowLeft') {
        setLightboxState((prev) => {
          if (!prev) return null;
          const currentWork = SCENIC_WORKS[prev.workIndex];
          const prevImageIndex = prev.imageIndex === 0 ? currentWork.images.length - 1 : prev.imageIndex - 1;
          return { ...prev, imageIndex: prevImageIndex };
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxState]);

  const openLightbox = (workIndex: number, imageIndex: number) => {
    trackEvent({
      eventType: 'button_click',
      elementId: `scenic_work_${SCENIC_WORKS[workIndex].id}`,
      elementText: SCENIC_WORKS[workIndex].title,
      category: 'en_escena',
    });
    setLightboxState({ workIndex, imageIndex });
  };

  const nextLightboxImage = () => {
    if (!lightboxState) return;
    const currentWork = SCENIC_WORKS[lightboxState.workIndex];
    setLightboxState({
      ...lightboxState,
      imageIndex: (lightboxState.imageIndex + 1) % currentWork.images.length,
    });
  };

  const prevLightboxImage = () => {
    if (!lightboxState) return;
    const currentWork = SCENIC_WORKS[lightboxState.workIndex];
    setLightboxState({
      ...lightboxState,
      imageIndex: lightboxState.imageIndex === 0 ? currentWork.images.length - 1 : lightboxState.imageIndex - 1,
    });
  };

  const activeLightboxWork = lightboxState !== null ? SCENIC_WORKS[lightboxState.workIndex] : null;
  const activeLightboxImage = activeLightboxWork && lightboxState ? activeLightboxWork.images[lightboxState.imageIndex] : null;

  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#76CBB0] selection:text-black">
      {/* Top Banner / Minimalist Header */}
      <div className="border-b border-white/10 bg-[#050505] py-14 sm:py-20 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#8ACBE3] text-xs font-bold uppercase tracking-widest mb-4 border border-white/15">
            <Film className="w-3.5 h-3.5" />
            <span>Trayectoria & obras</span>
          </div>
          <h1 className="font-sans text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-4">
            En escena
          </h1>
          <p className="text-stone-400 text-sm sm:text-base md:text-lg max-w-3xl mx-auto font-light leading-relaxed px-4 text-balance">
            Registro de montajes teatrales, ensambles de danza, residencias y producciones artísticas con la participación de <strong className="text-white font-medium whitespace-nowrap">Laura Valentina Hernández García</strong>.
          </p>
        </div>
      </div>

      {/* Alternating Split Checkerboard Layout with Automatic 3-Second Carousels */}
      <div className="w-full">
        {SCENIC_WORKS.map((work, index) => (
          <ScenicWorkCard
            key={work.id}
            work={work}
            workIndex={index}
            isImageLeft={index % 2 === 0}
            onOpenLightbox={openLightbox}
          />
        ))}
      </div>

      {/* Bottom CTA for Artistic Inquiries / Staging */}
      <div className="border-t border-white/10 bg-[#080E11] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto relative z-10">
          <h3 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            ¿Proyectos escénicos o dirección de movimiento?
          </h3>
          <p className="text-stone-400 text-base sm:text-lg mb-8 max-w-2xl mx-auto font-light leading-relaxed">
            Laura Valentina colabora activamente con compañías de danza, producciones audiovisuales, colectivos teatrales y festivales culturales a nivel nacional e internacional.
          </p>
          <button
            onClick={() => {
              trackEvent({
                eventType: 'contact_click',
                elementId: 'en_escena_cta_whatsapp',
                elementText: 'Escribir a Lala por WhatsApp',
                category: 'en_escena',
              });
              if (onOpenBooking) {
                onOpenBooking('Participación Artística / En Escena', 'general');
              }
            }}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#2E7D68] hover:bg-[#256655] text-white font-bold text-xs uppercase tracking-wider shadow-xl transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Contactar para Obras y Castings</span>
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxState !== null && activeLightboxWork && activeLightboxImage && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          {/* Close Button */}
          <button
            onClick={() => setLightboxState(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors z-50 focus:outline-none"
            aria-label="Cerrar"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Arrows */}
          {activeLightboxWork.images.length > 1 && (
            <>
              <button
                onClick={prevLightboxImage}
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all hover:scale-110 active:scale-95 z-50 focus:outline-none"
                aria-label="Foto anterior"
              >
                <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
              </button>

              <button
                onClick={nextLightboxImage}
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all hover:scale-110 active:scale-95 z-50 focus:outline-none"
                aria-label="Siguiente foto"
              >
                <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
              </button>
            </>
          )}

          {/* Main Photo Display */}
          <div className="relative max-w-5xl max-h-[85vh] w-full h-full flex flex-col items-center justify-center">
            <img
              src={activeLightboxImage}
              alt={`${activeLightboxWork.title} - ${lightboxState.imageIndex + 1}`}
              className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
              referrerPolicy="no-referrer"
            />

            {/* Bottom Caption & Counter */}
            <div className="mt-4 text-center text-white">
              <span className="text-xs text-stone-400 font-normal tracking-wide block mb-1">
                {activeLightboxWork.credit} • Foto {lightboxState.imageIndex + 1} de {activeLightboxWork.images.length}
              </span>
              <h4 className="text-xl sm:text-2xl font-sans font-bold text-white">
                {activeLightboxWork.title}
              </h4>
              <p className="text-sm text-stone-300 font-light mt-1">
                {activeLightboxWork.details}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
