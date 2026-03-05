"use client";

import { motion } from "framer-motion";

export default function LoveLetter() {
  return (
    <section id="carta-de-amor" className="py-24 px-6 bg-cream relative">
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Decorative envelope style */}
          <div className="absolute -top-4 -left-4 w-24 h-24 border-l-4 border-t-4 border-rose-300/50 rounded-tl-lg" />
          <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-4 border-b-4 border-rose-300/50 rounded-br-lg" />

          <motion.div
            className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-rose-100"
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.01, boxShadow: "0 25px 50px -12px rgb(244 63 94 / 0.15)" }}
          >
            <p className="font-script text-2xl text-rose-600 mb-6">
              Mi amor...
            </p>

            <div className="space-y-6 font-elegant text-lg md:text-xl text-rose-900/90 leading-relaxed">
              <p>
                Hoy celebramos un año de una de las mejores decisiones que he
                tomado: elegirte a ti. Un año que pasó volando pero que está
                lleno de recuerdos que atesoro como los más valiosos.
              </p>
              <p>
                Gracias por ser mi complice, mi refugio, mi aventura. Gracias por
                las risas a medianoche, por los abrazos cuando más los necesito,
                por creer en mí cuando yo mismo dudo.
              </p>
              <p>
                Contigo aprendí que el amor no es perfecto, pero es hermoso.
                Contigo cada día es una razón más para sonreír. Y aunque un año
                pueda parecer poco para algunos, para mí es el comienzo de
                toda una vida junto a ti.
              </p>
              <p className="font-script text-2xl text-rose-600">
                Te amo. Hoy, mañana y siempre.
              </p>
            </div>

            <p className="font-script text-xl text-rose-500 mt-10 text-right">
              Con todo mi amor ❤️
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
