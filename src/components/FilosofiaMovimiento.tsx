import React from 'react';
import { ExternalLink, Sparkles, Disc, Flame, ArrowUpRight } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

// Images imported from assets and Google Drive
import imageHeroSplit from '../assets/images/lala_hero_split_1785338811390.jpg';
import imageAboutPortrait from '../assets/images/lala_about_portrait_1785346977059.jpg';
import imagePortraitNew from '../assets/images/lala_portrait_new_1785346842861.jpg';
import imageSstSketch from '../assets/images/b2b_sst_sketch_1785338838365.jpg';

// Google Drive Direct Image Links
const imageYoSuperior = 'https://lh3.googleusercontent.com/d/1nD7Bf3LeYfb_NXT2K24Mw00h75pQTuUj';
const imageHouseFeeling = 'https://lh3.googleusercontent.com/d/145PNfRBATE68M0MRT1YRtsZDRlWF7swt';

const galleryImage1 = 'https://lh3.googleusercontent.com/d/1oZ-iUoOc2R6iHfRt3XQGuHRXTRKOYVqL';
const galleryImage2 = 'https://lh3.googleusercontent.com/d/1YfHOPhsAGjWvIz5K7ZVZoZQEXHnl5bUm';
const galleryImage3 = 'https://lh3.googleusercontent.com/d/1WQKVddLgq87rVSAp2iVbCnFpVCm6j_ky';

interface GalleryItem {
  id: string;
  image: string;
  title: string;
  tag: string;
}

const galleryPhotos: GalleryItem[] = [
  {
    id: 'photo-1',
    image: galleryImage1,
    title: 'Movimiento & Presencia',
    tag: 'Laboratorio Escénico',
  },
  {
    id: 'photo-2',
    image: galleryImage2,
    title: 'Cultura House & Ritual',
    tag: 'House Is A Feeling',
  },
  {
    id: 'photo-3',
    image: galleryImage3,
    title: 'Conexión & Yo Superior',
    tag: 'Artist Statement',
  },
];

export const FilosofiaMovimiento: React.FC = () => {
  const linkYoSuperior = 'https://drive.google.com/file/d/1vueY_ynzW5lt_lDHqI_pXWZvkfCpA_R3/view?usp=sharing';
  const linkHouseFeeling = 'https://drive.google.com/file/d/1Qc7avHI80BNj6Mv4u8-BUI7Cry8GnorI/view?usp=sharing';

  const handleOpenLink = (title: string, url: string) => {
    trackEvent({
      eventType: 'button_click',
      elementId: `filosofia_link_${title.toLowerCase().replace(/\s+/g, '_')}`,
      elementText: title,
      category: 'filosofia_movimiento',
      metadata: { url },
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative min-h-screen w-full bg-[#0B1A20] text-stone-200 pt-24 pb-16 px-4 sm:px-6 lg:px-8 flex flex-col justify-between overflow-x-hidden">
      {/* Background Subtle Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#8ACBE3]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#76CBB0]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Info */}
      <div className="relative z-10 max-w-5xl mx-auto text-center mb-8 sm:mb-10 space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#8ACBE3] bg-white/5 px-4 py-2 rounded-full border border-white/10 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-[#76CBB0]" />
          <span>Esencia & Manifiesto Escénico</span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
          Filosofía Del Movimiento
        </h1>

        <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
          Explora la esencia de Laura Valentina y haz clic en cualquiera de los manifiestos para profundizar en su visión artística.
        </p>
      </div>

      {/* PHOTO STRIP: Tira continua de fotos horizontales sin textos (Estilo filmstrip horizontal) */}
      <div className="relative z-10 max-w-6xl mx-auto w-full mb-12">
        <div className="rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl bg-black/40 backdrop-blur-md">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-white/20 sm:divide-white/30 w-full">
            {galleryPhotos.map((photo) => (
              <div
                key={photo.id}
                className="relative w-full aspect-[16/10] sm:aspect-[16/10] lg:aspect-[16/9] overflow-hidden group select-none"
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 brightness-95 group-hover:brightness-105"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Split Visual Container: 2 Interactive Full Images with Identical Size and Centered Layout */}
      <div className="relative z-10 max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 justify-items-center my-auto">
        
        {/* IMAGE 1: Mi yo superior */}
        <div
          onClick={() => handleOpenLink('Mi yo superior', linkYoSuperior)}
          className="group relative w-full max-w-md md:max-w-none h-[480px] sm:h-[540px] lg:h-[580px] rounded-3xl overflow-hidden border-2 border-white/20 hover:border-[#8ACBE3] transition-all duration-500 cursor-pointer shadow-2xl flex flex-col justify-between p-6 sm:p-8 lg:p-10 transform hover:-translate-y-2 bg-[#0F2A33]"
        >
          {/* Image Centered and lowered focal point */}
          <img
            src={imageYoSuperior}
            alt="Mi yo superior - Laura Valentina"
            className="absolute inset-0 w-full h-full object-cover object-[center_15%] sm:object-[center_top] group-hover:scale-105 transition-transform duration-700 brightness-90 group-hover:brightness-100"
            referrerPolicy="no-referrer"
          />

          {/* Gradients to contrast text */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/20 group-hover:from-black/90 transition-opacity duration-300 pointer-events-none" />

          {/* Top Badge */}
          <div className="relative z-10 mb-auto flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 border border-white/20 text-[#8ACBE3] text-xs font-bold uppercase tracking-widest backdrop-blur-md">
              <Flame className="w-3.5 h-3.5 text-[#76CBB0]" />
              Manifiesto 01
            </span>
            <div className="w-10 h-10 rounded-full bg-white/10 group-hover:bg-[#8ACBE3] text-white group-hover:text-[#0F2A33] border border-white/20 flex items-center justify-center transition-all duration-300 shadow-lg">
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          {/* Bottom Content & Title */}
          <div className="relative z-10 space-y-3 pt-12 sm:pt-16">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white group-hover:text-[#8ACBE3] transition-colors leading-tight drop-shadow-md">
              Mi yo superior
            </h2>
            <p className="text-stone-200 text-xs sm:text-sm font-normal leading-relaxed max-w-md line-clamp-3 sm:line-clamp-none">
              Conexión interna, conciencia corporal y la voz del espíritu que guía la danza como ritual sagrado de transmutación.
            </p>
            <div className="inline-flex items-center gap-2 pt-2 text-xs font-bold uppercase tracking-wider text-[#76CBB0] group-hover:text-white transition-colors">
              <span>Ver documento en Google Drive</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        {/* IMAGE 2: House Is A Feeling */}
        <div
          onClick={() => handleOpenLink('House Is A Feeling', linkHouseFeeling)}
          className="group relative w-full max-w-md md:max-w-none h-[480px] sm:h-[540px] lg:h-[580px] rounded-3xl overflow-hidden border-2 border-white/20 hover:border-[#76CBB0] transition-all duration-500 cursor-pointer shadow-2xl flex flex-col justify-between p-6 sm:p-8 lg:p-10 transform hover:-translate-y-2 bg-[#16241E]"
        >
          {/* Image Centered */}
          <img
            src={imageHouseFeeling}
            alt="House Is A Feeling - Laboratorio de Danza"
            className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-90 group-hover:brightness-100"
            referrerPolicy="no-referrer"
          />

          {/* Gradients to contrast text */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/20 group-hover:from-black/90 transition-opacity duration-300 pointer-events-none" />

          {/* Top Badge */}
          <div className="relative z-10 mb-auto flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 border border-white/20 text-[#76CBB0] text-xs font-bold uppercase tracking-widest backdrop-blur-md">
              <Disc className="w-3.5 h-3.5 text-[#8ACBE3] animate-spin-slow" />
              Manifiesto 02
            </span>
            <div className="w-10 h-10 rounded-full bg-white/10 group-hover:bg-[#76CBB0] text-white group-hover:text-[#0F2A33] border border-white/20 flex items-center justify-center transition-all duration-300 shadow-lg">
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          {/* Bottom Content & Title */}
          <div className="relative z-10 space-y-3 pt-12 sm:pt-16">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white group-hover:text-[#76CBB0] transition-colors leading-tight drop-shadow-md">
              House Is A Feeling
            </h2>
            <p className="text-stone-200 text-xs sm:text-sm font-normal leading-relaxed max-w-md line-clamp-3 sm:line-clamp-none">
              Ritmo, comunidad, improvisación y la cultura de la danza House como impulso vital de expresión pura.
            </p>
            <div className="inline-flex items-center gap-2 pt-2 text-xs font-bold uppercase tracking-wider text-[#8ACBE3] group-hover:text-white transition-colors">
              <span>Ver documento en Google Drive</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

      </div>

      {/* Footer text */}
      <div className="relative z-10 text-center mt-12 text-stone-400 text-xs">
        <p>LalaInMotion • Exploración pedagógica, escénica y humana</p>
      </div>
    </section>
  );
};

