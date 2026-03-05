"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Fotos desde la carpeta: public/photos/
 */
const PHOTOS_FROM_FOLDER: string[] = [
  "WhatsApp Image 2026-03-05 at 4.36.42 AM.jpeg",
  "WhatsApp Image 2026-03-05 at 4.36.43 AM.jpeg",
  "WhatsApp Image 2026-03-05 at 4.39.01 AM.jpeg",
  "WhatsApp Image 2026-03-05 at 4.39.02 AM.jpeg",
  "WhatsApp Image 2026-03-05 at 4.39.02 AM (1).jpeg",
  "WhatsApp Image 2026-03-05 at 4.39.03 AM.jpeg",
  "WhatsApp Image 2026-03-05 at 4.39.03 AM (1).jpeg",
  "WhatsApp Image 2026-03-05 at 4.39.03 AM (2).jpeg",
  "WhatsApp Image 2026-03-05 at 4.39.04 AM.jpeg",
  "WhatsApp Image 2026-03-05 at 4.39.04 AM (1).jpeg",
  "WhatsApp Image 2026-03-05 at 4.39.04 AM (2).jpeg",
  "WhatsApp Image 2026-03-05 at 4.39.05 AM.jpeg",
  "WhatsApp Image 2026-03-05 at 4.39.05 AM (1).jpeg",
  "WhatsApp Image 2026-03-05 at 4.39.05 AM (2).jpeg",
  "WhatsApp Image 2026-03-05 at 4.39.06 AM.jpeg",
  "WhatsApp Image 2026-03-05 at 4.39.06 AM (1).jpeg",
  "WhatsApp Image 2026-03-05 at 4.39.07 AM.jpeg",
  "WhatsApp Image 2026-03-05 at 4.39.07 AM (1).jpeg",
  "WhatsApp Image 2026-03-05 at 4.39.07 AM (2).jpeg",
];

export default function PhotoGallery() {
  const [photos] = useState(() =>
    PHOTOS_FROM_FOLDER.map((name) => `/photos/${encodeURIComponent(name)}`)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  }, [photos.length]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, [photos.length]);

  // Auto-play del carrusel cada 4 segundos
  useEffect(() => {
    if (photos.length <= 1 || isPaused) return;
    const interval = setInterval(goToNext, 4000);
    return () => clearInterval(interval);
  }, [photos.length, isPaused, goToNext]);

  if (photos.length === 0) {
    return (
      <section id="nuestras-fotos" className="py-24 px-6 bg-blush/50 relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            className="font-script text-4xl md:text-5xl text-rose-600 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Nuestros Recuerdos
          </motion.h2>
          <motion.div
            className="bg-white/60 rounded-2xl p-12 border-2 border-dashed border-rose-300"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="font-elegant text-xl text-rose-700 mb-4">
              📷 Para ver el carrusel de fotos:
            </p>
            <ol className="font-elegant text-rose-800/80 text-left max-w-md mx-auto space-y-2 text-lg">
              <li>1. Coloca tus fotos en la carpeta <code className="bg-rose-100 px-2 py-1 rounded">public/photos/</code></li>
              <li>2. Edita <code className="bg-rose-100 px-2 py-1 rounded">PhotoGallery.tsx</code></li>
              <li>3. Añade los nombres al array <code className="bg-rose-100 px-2 py-1 rounded">PHOTOS_FROM_FOLDER</code></li>
            </ol>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="nuestras-fotos" className="py-24 px-6 bg-blush/50 relative">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="font-script text-4xl md:text-5xl text-center text-rose-600 mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Nuestros Recuerdos
        </motion.h2>
        <motion.p
          className="font-elegant text-center text-xl text-rose-800/70 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Cada foto cuenta nuestra historia de amor
        </motion.p>

        {/* Carrusel */}
        <motion.div
          className="relative"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative min-h-[420px] md:min-h-[520px] rounded-2xl overflow-hidden shadow-2xl bg-rose-100/80 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                className="absolute inset-0 flex items-center justify-center cursor-pointer p-4"
                onClick={() => setSelectedPhoto(photos[currentIndex])}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.4 }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photos[currentIndex]}
                  alt={`Recuerdo ${currentIndex + 1}`}
                  className="max-w-full max-h-full object-contain rounded-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 hover:opacity-100 transition-opacity" />
              </motion.div>
            </AnimatePresence>

            {/* Botones anterior/siguiente */}
            <button
              onClick={goToPrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center text-rose-600 transition-all hover:scale-110 z-10"
              aria-label="Foto anterior"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center text-rose-600 transition-all hover:scale-110 z-10"
              aria-label="Siguiente foto"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Indicadores (puntos) */}
          <div className="flex justify-center gap-2 mt-6">
            {photos.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-rose-500 w-8"
                    : "bg-rose-300/60 hover:bg-rose-400"
                }`}
                aria-label={`Ir a foto ${index + 1}`}
              />
            ))}
          </div>

          <p className="text-center font-elegant text-rose-600/70 mt-4 text-sm">
            {currentIndex + 1} / {photos.length} • Haz clic en la foto para ampliar
          </p>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.img
              src={selectedPhoto}
              alt="Foto ampliada"
              className="max-w-full max-h-full object-contain rounded-lg"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white transition-colors"
              aria-label="Cerrar"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
