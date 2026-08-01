import React from 'react';
import { MessageCircle, Instagram, Linkedin, Youtube, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { WHATSAPP_PHONE } from '../data/portfolioData';
import { trackEvent } from '../lib/analytics';
import lalaLogo from '../assets/images/lala_logo_emblem_clean_1785621919567.jpg';

interface FooterProps {
  onOpenBooking: (serviceTitle: string, category: 'empresas' | 'personas' | 'general') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
    'Hola Lala, quiero solicitar información general sobre tus servicios corporativos y clases.'
  )}`;

  const trackSocial = (network: string, url: string) => {
    trackEvent({
      eventType: 'contact_click',
      elementId: `footer_social_${network}`,
      elementText: network,
      category: 'social_media',
      metadata: { url },
    });
  };

  return (
    <footer className="bg-[#08151A] text-white pt-16 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 font-display text-2xl font-bold">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white shadow-md flex items-center justify-center shrink-0 border-2 border-white/30 overflow-hidden">
                <img
                  src={lalaLogo}
                  alt="Lala In Motion Logo"
                  className="w-full h-full object-cover rounded-full scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span>
                Lala<span className="text-[#8ACBE3] font-light italic">InMotion</span>
              </span>
            </div>

            <p className="text-stone-300 text-xs leading-relaxed max-w-xs">
              Movimiento consciente, puestas en escena, pausas somáticas en SST y laboratorios de danza contemporánea.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/laura.valehg?igsh=dHlsc2ZxcHN1bGxu"
                target="_blank"
                rel="noreferrer"
                onClick={() => trackSocial('instagram', 'https://www.instagram.com/laura.valehg')}
                className="w-9 h-9 rounded-full bg-[#0F2A33] text-stone-200 hover:text-[#8ACBE3] hover:bg-[#183B44] flex items-center justify-center transition-colors border border-white/10"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/laura-valentina-hern%C3%A1ndez-garc%C3%ADa-ab8857335/"
                target="_blank"
                rel="noreferrer"
                onClick={() => trackSocial('linkedin', 'https://www.linkedin.com/in/laura-valentina-hernandez-garcia')}
                className="w-9 h-9 rounded-full bg-[#0F2A33] text-stone-200 hover:text-[#8ACBE3] hover:bg-[#183B44] flex items-center justify-center transition-colors border border-white/10"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com/@lauravalentinahernandezgar2774"
                target="_blank"
                rel="noreferrer"
                onClick={() => trackSocial('youtube', 'https://www.youtube.com/@lauravalentinahernandezgar2774')}
                className="w-9 h-9 rounded-full bg-[#0F2A33] text-stone-200 hover:text-[#8ACBE3] hover:bg-[#183B44] flex items-center justify-center transition-colors border border-white/10"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* B2B Services Navigation */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#8ACBE3] mb-4">
              Soluciones para Empresas
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-300">
              <li>
                <a href="#empresas" className="hover:text-white transition-colors">
                  Aprendizaje Didáctico SST (Sketches)
                </a>
              </li>
              <li>
                <a href="#empresas" className="hover:text-white transition-colors">
                  Bienestar Corporativo & Desk Yoga
                </a>
              </li>
              <li>
                <a href="#empresas" className="hover:text-white transition-colors">
                  Creación & Dirección Escénica
                </a>
              </li>
              <li>
                <button
                  onClick={() => {
                    trackEvent({
                      eventType: 'button_click',
                      elementId: 'footer_copasst_btn',
                      elementText: 'Solicitar Asesoría COPASST',
                      category: 'footer_cta',
                    });
                    onOpenBooking('Cotización Asesoría Empresas', 'empresas');
                  }}
                  className="text-[#76CBB0] font-semibold hover:underline flex items-center gap-1 mt-1"
                >
                  <span>Solicitar Asesoría COPASST</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </li>
            </ul>
          </div>

          {/* B2C Classes Navigation */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#8ACBE3] mb-4">
              Clases para Personas
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-300">
              <li>
                <a href="#personas" className="hover:text-white transition-colors">
                  Yoga y Movimiento Consciente
                </a>
              </li>
              <li>
                <a href="#personas" className="hover:text-white transition-colors">
                  Laboratorio de Danza Urbano & Contemporáneo
                </a>
              </li>
              <li>
                <a href="#personas" className="hover:text-white transition-colors">
                  Coaching Escénico 1 a 1
                </a>
              </li>
              <li>
                <button
                  onClick={() => {
                    trackEvent({
                      eventType: 'button_click',
                      elementId: 'footer_classes_btn',
                      elementText: 'Ver Horarios Disponibles',
                      category: 'footer_cta',
                    });
                    onOpenBooking('Reserva de Clase Personas', 'personas');
                  }}
                  className="text-[#76CBB0] font-semibold hover:underline flex items-center gap-1 mt-1"
                >
                  <span>Ver Horarios Disponibles</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </li>
            </ul>
          </div>

          {/* Direct WhatsApp & Contact */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#8ACBE3] mb-4">
              Contacto Directo
            </h4>
            <div className="space-y-3 text-xs text-stone-300">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => {
                  trackEvent({
                    eventType: 'contact_click',
                    elementId: 'footer_whatsapp_link',
                    elementText: 'WhatsApp +57 300 755 8222',
                    category: 'direct_contact',
                  });
                }}
                className="flex items-center gap-2 text-[#76CBB0] font-bold hover:underline"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp: +57 300 755 8222</span>
              </a>
              <a
                href="mailto:lauravalehg@gmail.com"
                onClick={() => {
                  trackEvent({
                    eventType: 'contact_click',
                    elementId: 'footer_email_link',
                    elementText: 'lauravalehg@gmail.com',
                    category: 'direct_contact',
                  });
                }}
                className="flex items-center gap-2 hover:text-[#8ACBE3] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#76CBB0]" />
                <span>lauravalehg@gmail.com</span>
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#76CBB0]" />
                <span>Bogotá, Colombia & Modalidad Virtual Global</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 gap-4">
          <div>
            © {new Date().getFullYear()} <span className="font-bold text-white">LalaInMotion</span>. Todos los derechos reservados.
          </div>
          <div className="flex items-center gap-6">
            <span>Pontificia Universidad Javeriana</span>
            <span>Certificación RYT-200</span>
            <span>Teatro SST</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
