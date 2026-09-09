import React from 'react';
import { Quote, Star, Building2, User, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

interface TestimonialsSectionProps {
  category: 'empresas' | 'personas';
  title?: string;
  subtitle?: string;
  variant?: 'light' | 'dark';
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  category,
  title,
  subtitle,
  variant = 'light',
}) => {
  const filteredTestimonials = TESTIMONIALS.filter((t) => t.category === category);

  const isLight = variant === 'light';
  const isB2B = category === 'empresas';

  return (
    <div className={`py-16 sm:py-20 border-t ${isLight ? 'bg-[#EEF6F4]/60 border-[#2E7D68]/20 text-[#17282F]' : 'bg-[#0A1C22] border-[#1A4B54] text-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4 border ${
            isLight
              ? 'bg-[#2E7D68]/15 text-[#1F5A4B] border-[#2E7D68]/30'
              : 'bg-[#183B44] text-[#8ACBE3] border-[#8ACBE3]/30'
          }`}>
            {isB2B ? <Building2 className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
            <span>{isB2B ? 'Experiencias Corporativas' : 'Testimonios & Vivencias'}</span>
          </div>

          <h3 className={`font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-4 leading-tight ${isLight ? 'text-[#17282F]' : 'text-white'}`}>
            {title || (isB2B ? 'Lo que dicen las organizaciones que confían en Lala' : 'Impacto real en cuerpos y vidas')}
          </h3>

          <p className={`text-sm sm:text-base font-light max-w-2xl mx-auto leading-relaxed ${isLight ? 'text-stone-600' : 'text-stone-300'}`}>
            {subtitle || (isB2B
              ? 'Resultados tangibles en clima laboral, salud ocupacional y dinámicas de equipo.'
              : 'Voces de la comunidad de alumnos, bailarines y profesionales que entrenan y crean con Lala.')}
          </p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {filteredTestimonials.map((item) => (
            <div
              key={item.id}
              className={`relative rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                isLight
                  ? 'bg-white border border-[#2E7D68]/20 shadow-md hover:shadow-xl'
                  : 'bg-[#0F2A33] border border-[#1A4B54] shadow-xl hover:border-[#8ACBE3]/40'
              }`}
            >
              {/* Quote Icon Background Accent */}
              <div className="absolute top-6 right-6 opacity-15 pointer-events-none">
                <Quote className={`w-12 h-12 ${isLight ? 'text-[#2E7D68]' : 'text-[#8ACBE3]'}`} />
              </div>

              <div>
                {/* 5 Stars Rating */}
                <div className="flex items-center gap-1 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 fill-current ${isLight ? 'text-amber-500' : 'text-[#8ACBE3]'}`}
                    />
                  ))}
                </div>

                {/* Quote Text */}
                <p className={`text-sm sm:text-base leading-relaxed italic mb-8 ${isLight ? 'text-stone-700' : 'text-stone-200'}`}>
                  "{item.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className={`pt-4 border-t flex items-center gap-3.5 ${isLight ? 'border-stone-100' : 'border-white/10'}`}>
                {/* Author Avatar/Initial Circle */}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 border ${
                  isLight
                    ? 'bg-[#EEF6F4] text-[#1F5A4B] border-[#2E7D68]/30'
                    : 'bg-[#183B44] text-[#8ACBE3] border-[#8ACBE3]/30'
                }`}>
                  {item.author.charAt(0)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h4 className={`font-bold text-sm truncate ${isLight ? 'text-[#17282F]' : 'text-white'}`}>
                      {item.author}
                    </h4>
                    <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${isLight ? 'text-[#2E7D68]' : 'text-[#76CBB0]'}`} />
                  </div>
                  <p className={`text-xs truncate font-medium ${isLight ? 'text-stone-500' : 'text-stone-400'}`}>
                    {item.role}
                  </p>
                  <p className={`text-[11px] truncate font-bold uppercase tracking-wider mt-0.5 ${isLight ? 'text-[#2E7D68]' : 'text-[#8ACBE3]'}`}>
                    {item.companyOrContext}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
