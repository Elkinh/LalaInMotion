import React from 'react';
import { TESTIMONIALS } from '../data/portfolioData';
import { Quote, Star, Building2, User } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonios" className="py-20 bg-[#0F2A33] text-white border-t border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#183B44] text-[#76CBB0] text-xs font-bold uppercase tracking-widest mb-3 border border-[#76CBB0]/30">
            Impacto Comprobado
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Lo que dicen Empresas y Alumnos
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-[#132B33] p-8 rounded-3xl border border-[#1A4B54] shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <Quote className="w-8 h-8 text-[#76CBB0]" />
                  <div className="flex items-center gap-1 text-[#76CBB0]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                <p className="text-stone-200 text-sm italic leading-relaxed mb-6 font-serif">
                  "{item.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="font-display text-sm font-bold text-white">{item.author}</h4>
                  <span className="text-xs text-[#8ACBE3] font-semibold block">{item.role}</span>
                  <span className="text-[11px] text-stone-400 block">{item.companyOrContext}</span>
                </div>

                <span className="p-2 rounded-xl bg-[#183B44] text-[#76CBB0]">
                  {item.category === 'empresas' ? (
                    <Building2 className="w-4 h-4" />
                  ) : (
                    <User className="w-4 h-4" />
                  )}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
