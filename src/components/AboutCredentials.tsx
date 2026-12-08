import React from 'react';
import { ACADEMIC_CREDENTIALS, ASSETS, WHATSAPP_PHONE } from '../data/portfolioData';
import { GraduationCap, Award, ShieldCheck, Sparkles, BookOpen, FileText, ExternalLink } from 'lucide-react';

export const AboutCredentials: React.FC = () => {
  return (
    <section id="credenciales" className="relative py-24 bg-[#F2F7F6] text-[#17282F] overflow-hidden">
      {/* Background Graphic Watermark */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 bg-[radial-gradient(#2E7D68_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: Editorial Text & Academic Credentials */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2E7D68]/15 text-[#1F5A4B] font-bold text-xs uppercase tracking-widest mb-4 border border-[#2E7D68]/30">
              <GraduationCap className="w-4 h-4" />
              <span>Perfil profesional & trayectoria</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#17282F] mb-6 leading-tight">
              Transformando personas a través del arte
            </h2>

            <p className="text-stone-700 text-base sm:text-lg leading-relaxed mb-8 font-normal">
              Soy Laura Valentina Hernández, Maestra en Artes Escénicas de la Pontificia Universidad Javeriana e 
              instructora de yoga certificada. Desde Lala In Motion diseño experiencias que integran arte, movimiento
              y bienestar para impulsar el desarrollo humano en empresas, organizaciones y comunidades. Mi propósito es demostrar que el arte no es solo una expresión creativa, sino una poderosa herramienta para conectar, inspirar y generar transformaciones auténticas.
            </p>

            {/* Academic Credentials Highlight List */}
            <div className="space-y-6 mb-10">
              {ACADEMIC_CREDENTIALS.map((cred, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-[#2E7D68]/20 shadow-sm hover:border-[#2E7D68] transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-[#EEF6F4] text-[#2E7D68]">
                        {idx === 0 ? (
                          <GraduationCap className="w-5 h-5" />
                        ) : idx === 1 ? (
                          <Award className="w-5 h-5" />
                        ) : (
                          <ShieldCheck className="w-5 h-5" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#17282F]">
                          {cred.title}
                        </h3>
                        <span className="text-xs font-semibold text-[#2E7D68] block">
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

                  <div className="flex flex-wrap items-center justify-between gap-3 pl-12 mt-4 pt-3 border-t border-stone-100">
                    <div className="flex flex-wrap gap-1.5">
                      {cred.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-[#EEF6F4] text-[#17282F] border border-[#2E7D68]/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {cred.certificateUrl ? (
                      <a
                        href={cred.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#2E7D68] hover:bg-[#256655] text-white text-xs font-bold transition-all shadow-sm group shrink-0"
                      >
                        <FileText className="w-3.5 h-3.5 text-[#8ACBE3]" />
                        <span>Ver Certificado</span>
                        <ExternalLink className="w-3 h-3 text-white/80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    ) : (
                      <a
                        href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(`Hola Lala, quisiera consultar información sobre tu certificado de: ${cred.title}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#EEF6F4] hover:bg-[#E0F0EC] text-[#2E7D68] text-xs font-bold transition-all border border-[#2E7D68]/30 group shrink-0"
                      >
                        <Award className="w-3.5 h-3.5 text-[#2E7D68]" />
                        <span>Consultar Certificado</span>
                        <ExternalLink className="w-3 h-3 text-[#2E7D68]/80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Methodological Quote */}
            <div className="p-6 rounded-2xl bg-[#0F2A33] text-white border border-[#163E48]">
              <div className="flex items-center gap-2 text-[#8ACBE3] text-xs font-bold uppercase tracking-wider mb-2">
                <BookOpen className="w-4 h-4" />
                <span>Filosofía de trabajo</span>
              </div>
              <blockquote className="text-xs sm:text-sm italic font-serif leading-relaxed text-stone-200">
                "El movimiento no es solo estética; es la herramienta más potente para autorregular el
                sistema nervioso, transformar el clima laboral y conectar de forma genuina con cualquier audiencia."
              </blockquote>
            </div>
          </div>

          {/* RIGHT COLUMN: Editorial Photo & Seal Badge */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white h-[750px]">
              <img
                src={ASSETS.portrait}
                alt="Lala In Motion - Maestra en Artes Escénicas"
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0F2A33]/80 via-transparent to-transparent pointer-events-none" />

              {/* Editorial Caption Tag */}
              <div className="absolute top-6 left-6 right-6 p-4 rounded-2xl bg-[#08151A]/90 backdrop-blur-md text-white border border-white/20 z-10">
                <h4 className="font-display text-lg font-bold">Lala In Motion</h4>
                <p className="text-xs text-[#76CBB0] font-semibold">
                  Maestra En Artes Escénicas • Instructora De Yoga • Gestora Artística • Intérprete • Improvisadora 
                </p>
              </div>
            </div>

            {/* Seal Floating Badge */}
            <div className="absolute -bottom-6 -right-6 w-28 h-28 rounded-full bg-[#2E7D68] text-white p-4 flex flex-col items-center justify-center text-center shadow-xl border-4 border-white rotate-12 hidden sm:flex z-10">
              <Sparkles className="w-6 h-6 mb-1 text-[#76CBB0]" />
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
