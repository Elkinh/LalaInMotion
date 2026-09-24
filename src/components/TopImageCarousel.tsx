import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface CarouselSlide {
  url: string;
  alt: string;
}

export const CAROUSEL_IMAGES: CarouselSlide[] = [
  {
    url: 'https://lh3.googleusercontent.com/d/18uPrOYDutXegQ12cHDEyj9k8TL9D_QmM',
    alt: 'Lala in Motion - Dinámicas escénicas y movimiento en equipo',
  },
  {
    url: 'https://lh3.googleusercontent.com/d/1w5vvhecYREKsxSuFUOo-gtPk2d3kzk4_',
    alt: 'Lala in Motion - Bienestar y expresión corporal',
  },
  {
    url: 'https://lh3.googleusercontent.com/d/12SNYlboHbtPkyTnvVT9Q9uDf7Muy30N3',
    alt: 'Lala in Motion - Creación escénica y performance',
  },
  {
    url: 'https://lh3.googleusercontent.com/d/1suiH3-nEhLDvxsuXMHKy3mkupr_0GiwA',
    alt: 'Lala in Motion - Pedagogía lúdica en SST',
  },
  {
    url: 'https://lh3.googleusercontent.com/d/1BFabeARZXs8jPO91TXHyChmsS3xFPnd-',
    alt: 'Lala in Motion - Clases regulares de yoga y danza',
  },
  {
    url: 'https://lh3.googleusercontent.com/d/1Ds-ngyIqRD12uDPWvCriu-1gerSJBT2y',
    alt: 'Lala in Motion - Impacto humano y bienestar corporativo',
  },
];

interface TopImageCarouselProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const TopImageCarousel: React.FC<TopImageCarouselProps> = ({
  variant = 'light',
  className = '',
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % CAROUSEL_IMAGES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? CAROUSEL_IMAGES.length - 1 : prevIndex - 1
    );
  }, []);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 4500);

    return () => clearInterval(interval);
  }, [nextSlide, isPaused]);

  const isDark = variant === 'dark';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-3xl shadow-xl transition-all duration-300 ${
        isDark
          ? 'bg-[#0A1C22] border border-[#1A4B54]'
          : 'bg-white border border-[#2E7D68]/20'
      } ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Aspect Ratio Container for Responsive Height */}
      <div className="relative w-full h-[320px] sm:h-[440px] md:h-[540px] lg:h-[620px] xl:h-[680px] overflow-hidden bg-stone-900">
        {/* Render all slides stacked with absolute positioning and fade transition without zoom */}
        {CAROUSEL_IMAGES.map((slide, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={slide.url}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.url}
                alt={slide.alt}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
          );
        })}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          aria-label="Imagen anterior"
          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md border border-white/20 transition-all active:scale-95 shadow-lg focus:outline-none"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <button
          onClick={nextSlide}
          aria-label="Siguiente imagen"
          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md border border-white/20 transition-all active:scale-95 shadow-lg focus:outline-none"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Bottom Pagination Dots / Indicators */}
        <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-8 z-30 flex items-center gap-1.5 sm:gap-2 bg-black/45 backdrop-blur-md px-3.5 py-2 rounded-full border border-white/20 shadow-md">
          {CAROUSEL_IMAGES.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              aria-label={`Ir a imagen ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 focus:outline-none ${
                index === currentIndex
                  ? 'w-7 sm:w-8 bg-[#76CBB0]'
                  : 'w-2 bg-white/50 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
