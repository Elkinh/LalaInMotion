import React from 'react';
import { ACADEMIC_CREDENTIALS, ASSETS } from '../data/portfolioData';
import { GraduationCap, Award, ShieldCheck, CheckCircle2, Sparkles, BookOpen } from 'lucide-react';

export const AboutCredentials: React.FC = () => {
  return (
    <section id="credenciales" className="relative py-24 bg-[#F5EBE1] text-[#2A2421] overflow-hidden">
      {/* Background Graphic Watermark */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 bg-[radial-gradient(#C86D51_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: Editorial Text & Academic Credentials */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C86D51]/15 text-[#C86D51] font-bold text-xs uppercase tracking-widest mb-4 border border-[#C86D51]/30">
              <GraduationCap className="w-4 h-4" />
              <span>Perfil Profesional & Trayectoria</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#2A2421] mb-6 leading-tight">
              Rigor y Formación Escénica
            </h2>

            <p className="text-stone-700 text-base sm:text-lg leading-relaxed mb-8 font-normal">
              Entiendo el cuerpo como una estructura viva de comunicación, memoria y salud.
              Mi trabajo integra la disciplina artística universitaria con la precisión biomecánica
              y las metodologías de pedagogía laboral en Seguridad y Salud en el Trabajo.
            </p>

            {/* Academic Credentials Highlight List */}
            <div className="space-y-6 mb-10">
              {ACADEMIC_CREDENTIALS.map((cred, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-[#C86D51]/20 shadow-sm hover:border-[#C86D51] transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-[#F5EBE1] text-[#C86D51]">
                        {idx === 0 ? (
                          <GraduationCap className="w-5 h-5" />
                        ) : idx === 1 ? (
                          <Award className="w-5 h-5" />
                        ) : (
                          <ShieldCheck className="w-5 h-5" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#2A2421]">
                          {cred.title}
                        </h3>
                        <span className="text-xs font-semibold text-[#C86D51] block">
                          {cred.institution}
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-stone-100 text-stone-600 border border-stone-200 shrink-0">
                      {cred.year}
                    </span>
                  </div>

                  <p className="text-xs text-stone-600 leading-relaxed mb-4 pl-12">
                    {cred.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pl-12">
                    {cred.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-[#F5EBE1] text-stone-800 border border-[#C86D51]/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Methodological Quote */}
            <div className="p-6 rounded-2xl bg-[#0F383B] text-white border border-[#1A5357]">
              <div className="flex items-center gap-2 text-[#E5A823] text-xs font-bold uppercase tracking-wider mb-2">
                <BookOpen className="w-4 h-4" />
                <span>Filosofía de Trabajo</span>
              </div>
              <blockquote className="text-xs sm:text-sm italic font-serif leading-relaxed text-stone-200">
                "El movimiento no es solo estética; es la herramienta más potente para autorregular el
                sistema nervioso, transformar el clima laboral y conectar de forma genuina con cualquier audiencia."
              </blockquote>
            </div>
          </div>

          {/* RIGHT COLUMN: Editorial Photo & Seal Badge */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src={ASSETS.portrait}
                alt="Lala In Motion - Maestra en Artes Escénicas"
                className="w-full h-auto object-cover object-center transform hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2E31]/80 via-transparent to-transparent" />

              {/* Editorial Caption Tag */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#082022]/90 backdrop-blur-md text-white border border-white/20">
                <h4 className="font-display text-lg font-bold">Lala In Motion</h4>
                <p className="text-xs text-[#E5A823] font-semibold">
                  Maestra en Artes Escénicas • Profesora de Danza & Yoga • Consultora SST
                </p>
              </div>
            </div>

            {/* Seal Floating Badge */}
            <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-[#E5A823] text-[#0F383B] p-4 flex flex-col items-center justify-center text-center shadow-xl border-4 border-white rotate-12 hidden sm:flex">
              <Sparkles className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-black uppercase tracking-tighter leading-tight">
                Garantía Académica
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
