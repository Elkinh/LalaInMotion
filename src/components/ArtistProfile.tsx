import React from 'react';
import { Sparkles, ExternalLink, Music2, Disc } from 'lucide-react';
const portraitArtist = 'https://lh3.googleusercontent.com/d/199R-tMEjRnFTPWqGWlQlfjFfi_xnHO0G';

export const ArtistProfile: React.FC = () => {
  return (
    <section className="relative min-h-screen w-full bg-[#121f18] text-stone-200 py-12 sm:py-16 lg:py-20 overflow-hidden">
      {/* Background Image covering 100% of the entire page */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src={portraitArtist}
          alt="Laura Valentina Hernández García Background"
          className="absolute inset-0 w-full h-full object-cover object-[80%_30%] sm:object-[75%_top] lg:object-[68%_center] opacity-95 sm:opacity-100"
          referrerPolicy="no-referrer"
        />
        {/* Subtle shadow overlay on left side for text readability while maintaining full image background */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Badge */}
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#8ACBE3] bg-black/20 px-4 py-2 rounded-full border border-white/10 w-fit mb-6 sm:mb-8 shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-[#76CBB0]" />
          <span>Perfil Artístico • Artist Statement</span>
        </div>

        <div className="max-w-3xl lg:max-w-xl xl:max-w-2xl space-y-6 sm:space-y-7">
          
          {/* Main Title */}
          <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight tracking-tight drop-shadow-lg">
            Soy Laura Valentina Hernández García, Artista Escénica, o, mejor dicho, Artista en Esencia.
          </h1>

          {/* Main Text Content with high transparency and no blur */}
          <div className="space-y-4 sm:space-y-5 text-stone-100 text-sm sm:text-base leading-relaxed font-normal bg-black/5 p-4 sm:p-6 rounded-3xl border border-white/10 drop-shadow-md">
            <p className="border-l-2 border-[#76CBB0] pl-4 sm:pl-5 py-0.5 text-stone-100 font-medium">
              Improvisadora, bailarina, actriz, intérprete… pero, ante todo, un ser profundamente sensible, emocional y empático.
              Juego, carácter, exploración, improvisación y pedagogía son mis pilares. A través de la danza, la actuación, el yoga, la meditación y la improvisación, reafirmo mi esencia: Ser, en esencia, <span className="text-[#8ACBE3] font-semibold italic">es ser fiel a mis pasiones</span>, a la identidad que me habita y me define. Es honrar cada parte de mí: el alma House que es mi columna vertebral, la comunidad que me abraza, el flow que me atraviesa, el sabor que me guía, el amor que me sostiene. Soy contraste, soy riesgo, soy sensibilidad y risa.
            </p>

            <p>
              Desde esa sensibilidad me conmueve observar el mundo y sus múltiples formas de expresarse. Me gusta pensar que soy como el mar: fluida, profunda, y alborotada. Me atrapa esa cadencia de las olas y a la vez las de mis caderas, es la marea de mis emociones, y es la música que vibra en mis hombros. Ser risueña no es un detalle menor: es mi forma de habitar el mundo, con ternura, fuego, crítica y curiosidad abierta. Por eso soy fiel a mi movimiento, en el encuentro mi centro, mi refugio y el espacio vital para explorarme con honestidad. Me muevo e improviso no para impresionar, sino para <strong className="font-bold text-white underline decoration-[#76CBB0]">transmitir</strong>. Para <strong className="font-bold text-white">transmutar, transformar, transcurrir y trasladar</strong>.
            </p>

            <p>
              Y así como lo natural une opuestos, yo también me nutro de lo que se atrae y se repele. Me interesa lo contradictorio, lo diverso. En la actuación, en la improvisación y en el movimiento, encuentro magia en los contrastes: Encuentro en ellos metáforas vivas de lo que quiero sembrar en mi arte: profundidad, escucha y conexión.
            </p>

            <p>
              Me inspiran sus gestos, sus ritmos, sus encuentros, y desde esa inspiración nace en mí el deseo de construir comunidad, de tejer puentes con otros cuerpos, otras voces, otras almas. Porque cuando creo con otros, me abro. Caigo y vuelvo a creer. Me encanta ese ciclo: crear, caer, creer. Es ahí donde nace lo auténtico. Encuentro y genero espacios seguros, honestos, donde ser y dejar ser. Donde la creación colectiva brota con fuerza y me conduce a estados más profundos de creatividad.
            </p>
          </div>

          {/* SoundCloud Audio Section */}
          <div className="pt-4 sm:pt-6">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2">
                <Music2 className="w-5 h-5 text-[#8ACBE3]" />
                <h3 className="font-display font-bold text-white text-base sm:text-lg">
                  Inspiración
                </h3>
              </div>
              <a
                href="https://soundcloud.com/apt-international/shigeru-tanabu-el-contraste-2"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#8ACBE3] hover:text-white transition-colors bg-black/40 px-3 py-1 rounded-full border border-white/10"
              >
                <span>Escuchar en SoundCloud</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Responsive SoundCloud Player Card */}
            <div className="relative rounded-2xl bg-black/70 border border-white/15 overflow-hidden shadow-2xl backdrop-blur-md max-w-xl">
              <div className="w-full h-[166px]">
                <iframe
                  width="100%"
                  height="166"
                  scrolling="no"
                  frameBorder="no"
                  allow="autoplay"
                  src="https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/apt-international/shigeru-tanabu-el-contraste-2&color=%232e7d68&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false"
                  title="Shigeru Tanabu - El Contraste 2"
                  className="w-full h-full border-0"
                />
              </div>
              <div className="p-3 bg-[#0a120e] flex items-center justify-between text-xs text-stone-300">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-[#FF5500] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Disc className="w-4 h-4 animate-spin-slow" />
                  </div>
                  <div>
                    <p className="font-bold text-white text-xs sm:text-sm">Shigeru Tanabu — El Contraste 2</p>
                    <p className="text-stone-400 text-[11px]">APT International • Música e inspiración artística</p>
                  </div>
                </div>
                <a
                  href="https://soundcloud.com/apt-international/shigeru-tanabu-el-contraste-2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#FF5500]/20 hover:bg-[#FF5500]/30 text-[#FF5500] hover:text-white font-medium text-xs transition-colors border border-[#FF5500]/30"
                >
                  <span>Abrir</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
