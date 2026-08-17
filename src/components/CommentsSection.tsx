import React, { useState, useEffect } from 'react';
import { MessageSquare, Send, Star, CheckCircle, User, Sparkles, Building2 } from 'lucide-react';
import { CommentItem } from '../types';
import { submitComment, subscribeComments } from '../lib/comments';
import { trackEvent } from '../lib/analytics';

interface CommentsSectionProps {
  section: 'empresas' | 'personas';
}

export const CommentsSection: React.FC<CommentsSectionProps> = ({ section }) => {
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [authorName, setAuthorName] = useState('');
  const [authorRole, setAuthorRole] = useState('');
  const [commentText, setCommentText] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const isB2B = section === 'empresas';

  useEffect(() => {
    const unsubscribe = subscribeComments(section, (loadedComments) => {
      setComments(loadedComments);
    });
    return () => unsubscribe();
  }, [section]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !commentText.trim()) {
      setErrorMessage('Por favor ingresa tu nombre y tu comentario.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      await submitComment({
        section,
        authorName: authorName.trim(),
        authorRole: authorRole.trim() || (isB2B ? 'Empresa / COPASST' : 'Participante'),
        comment: commentText.trim(),
        rating,
      });

      trackEvent({
        eventType: 'lead_form_submit',
        elementId: `comment_${section}`,
        elementText: 'Nuevo Comentario Enviado',
        category: 'comments_feedback',
        metadata: { section, rating },
      });

      setAuthorName('');
      setAuthorRole('');
      setCommentText('');
      setRating(5);
      setSuccessMessage(true);
      setTimeout(() => setSuccessMessage(false), 5000);
    } catch (err: any) {
      console.error('Error submitting comment:', err);
      setErrorMessage('Ocurrió un error al guardar tu comentario. Por favor intenta de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="mt-16 w-full">
      <div className="bg-[#0F2A33] text-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#1A4B54] shadow-2xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8ACBE3] bg-white/5 px-3 py-1.5 rounded-full border border-white/10 mb-2">
              <MessageSquare className="w-3.5 h-3.5 text-[#76CBB0]" />
              <span>{isB2B ? 'Muro de Experiencias Corporativas' : 'Comentarios & Experiencias'}</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              {isB2B ? 'Déjanos tu comentario o reseña de servicio' : 'Comparte tu experiencia de movimiento'}
            </h3>
            <p className="text-stone-300 text-sm mt-1 max-w-xl">
              {isB2B
                ? '¿Has vivido nuestras pausas activas, sketches SST o talleres de bienestar? Tu opinión impulsa mejores espacios laborales.'
                : '¿Asististe a clases de danza, yoga o coaching escénico? Cuéntanos qué sentiste y cómo transformó tu energía.'}
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-2 bg-[#08151A] px-4 py-2.5 rounded-2xl border border-white/10 text-xs font-bold text-[#8ACBE3]">
            <Sparkles className="w-4 h-4 text-[#76CBB0]" />
            <span>{comments.length} {comments.length === 1 ? 'Comentario Registrado' : 'Comentarios Registrados'}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Form */}
          <div className="lg:col-span-5 bg-[#132B33] p-6 sm:p-8 rounded-2xl border border-white/10 shadow-lg">
            <h4 className="font-display text-lg font-bold text-white mb-2 flex items-center gap-2">
              {isB2B ? <Building2 className="w-5 h-5 text-[#76CBB0]" /> : <User className="w-5 h-5 text-[#8ACBE3]" />}
              <span>Escribe tu comentario</span>
            </h4>
            <p className="text-stone-300 text-xs mb-6">
              Los comentarios se guardan directamente en nuestra base de datos en tiempo real.
            </p>

            {successMessage && (
              <div className="mb-6 p-4 rounded-xl bg-[#2E7D68]/30 border border-[#2E7D68] text-emerald-200 text-xs flex items-center gap-3 animate-in fade-in">
                <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>¡Gracias! Tu comentario ha sido guardado exitosamente.</span>
              </div>
            )}

            {errorMessage && (
              <div className="mb-6 p-4 rounded-xl bg-red-950/40 border border-red-500/40 text-red-200 text-xs">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-300 mb-1.5">
                  Nombre completo o Empresa <span className="text-[#8ACBE3]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder={isB2B ? 'Ej. Diana Gómez (Talento Humano)' : 'Ej. Camila Rojas'}
                  className="w-full px-4 py-3 rounded-xl bg-[#0B1A20] border border-white/15 text-stone-100 text-sm focus:outline-none focus:ring-2 focus:ring-[#76CBB0] transition-colors placeholder:text-stone-500"
                />
              </div>

              {/* Role / Context */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-300 mb-1.5">
                  {isB2B ? 'Cargo / Organización (Opcional)' : 'Tipo de experiencia (Opcional)'}
                </label>
                <input
                  type="text"
                  value={authorRole}
                  onChange={(e) => setAuthorRole(e.target.value)}
                  placeholder={isB2B ? 'Ej. Líder SST - Grupo Empresarial' : 'Ej. Alumna de Yoga Somático'}
                  className="w-full px-4 py-3 rounded-xl bg-[#0B1A20] border border-white/15 text-stone-100 text-sm focus:outline-none focus:ring-2 focus:ring-[#76CBB0] transition-colors placeholder:text-stone-500"
                />
              </div>

              {/* Rating */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-300 mb-1.5">
                  Calificación de la experiencia
                </label>
                <div className="flex items-center gap-1.5 py-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(null)}
                      className="p-1 text-stone-400 hover:text-amber-400 transition-colors focus:outline-none"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= (hoverRating ?? rating)
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-stone-600'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-bold text-amber-400 ml-2">{rating} de 5 estrellas</span>
                </div>
              </div>

              {/* Comment text */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-300 mb-1.5">
                  Comentario o Testimonio <span className="text-[#8ACBE3]">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder={
                    isB2B
                      ? 'Escribe tu percepción del impacto de la actividad en los colaboradores...'
                      : 'Escribe cómo fue tu experiencia durante la clase o sesión...'
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#0B1A20] border border-white/15 text-stone-100 text-sm focus:outline-none focus:ring-2 focus:ring-[#76CBB0] transition-colors placeholder:text-stone-500 resize-none"
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-[#2E7D68] hover:bg-[#256655] disabled:opacity-50 text-white font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg active:scale-98"
              >
                {isSubmitting ? (
                  <span>Guardando...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Publicar Comentario</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* List of comments */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h4 className="font-display text-lg font-bold text-white mb-4 flex items-center justify-between">
                <span>Comentarios de la Comunidad</span>
                <span className="text-xs font-normal text-stone-400">Actualización en tiempo real</span>
              </h4>

              {comments.length === 0 ? (
                <div className="bg-[#132B33]/60 p-8 rounded-2xl border border-dashed border-white/15 text-center text-stone-400 space-y-2">
                  <MessageSquare className="w-8 h-8 mx-auto text-stone-500" />
                  <p className="text-sm font-medium text-stone-300">Sé el primero en dejar un comentario</p>
                  <p className="text-xs">Tus comentarios quedarán registrados y visibles para la comunidad.</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
                  {comments.map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#132B33] p-5 rounded-2xl border border-white/10 hover:border-[#8ACBE3]/40 transition-colors space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-[#2E7D68]/30 border border-[#2E7D68]/60 text-[#76CBB0] font-bold text-sm flex items-center justify-center shrink-0 uppercase">
                            {item.authorName.charAt(0)}
                          </div>
                          <div>
                            <h5 className="font-display font-bold text-sm text-white">{item.authorName}</h5>
                            {item.authorRole && (
                              <p className="text-xs text-[#8ACBE3] font-medium">{item.authorRole}</p>
                            )}
                          </div>
                        </div>

                        {item.rating && (
                          <div className="flex items-center gap-0.5 text-amber-400 shrink-0">
                            {[...Array(item.rating)].map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                            ))}
                          </div>
                        )}
                      </div>

                      <p className="text-stone-200 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">
                        {item.comment}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-6 mt-6 border-t border-white/10 text-stone-400 text-xs flex items-center justify-between">
              <span>Almacenamiento persistente en Firebase Cloud Firestore</span>
              <span className="text-[#76CBB0] font-semibold">LalaInMotion</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
