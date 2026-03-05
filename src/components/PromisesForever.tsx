"use client";

import { motion } from "framer-motion";

const promises = [
  { text: "Prometo amarte en los días soleados y en las tormentas", icon: "☀️" },
  { text: "Prometo ser tu refugio cuando el mundo sea demasiado", icon: "🏠" },
  { text: "Prometo mirarte cada día como si fuera la primera vez", icon: "👀" },
  { text: "Prometo celebrar tus victorias como si fueran mías", icon: "🎉" },
  { text: "Prometo abrazarte fuerte cuando más lo necesites", icon: "🤗" },
  { text: "Prometo elegirte una y otra vez, cada mañana", icon: "💕" },
];

const poeticLines = [
  "Eres el eco de mi risa y el silencio de mi paz.",
  "En tu mirada encontré el hogar que buscaba.",
  "Contigo, el tiempo se detiene y el amor se multiplica.",
];

export default function PromisesForever() {
  return (
    <section id="para-siempre" className="py-24 px-6 relative overflow-hidden">
      {/* Fondo romántico con gradiente suave */}
      <div className="absolute inset-0 bg-gradient-to-b from-rose-50/90 via-blush/50 to-rose-100/70" />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.h2
          className="font-script text-4xl md:text-6xl text-center text-rose-600 mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Para Siempre Contigo
        </motion.h2>
        <motion.p
          className="font-elegant text-center text-xl text-rose-700/80 mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Lo que prometo y lo que siento
        </motion.p>

        {/* Versos poéticos */}
        <motion.div
          className="mb-16 space-y-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {poeticLines.map((line, index) => (
            <motion.p
              key={index}
              className="font-elegant text-xl md:text-2xl text-center text-rose-800/90 italic leading-relaxed"
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              &ldquo;{line}&rdquo;
            </motion.p>
          ))}
        </motion.div>

        {/* Promesas */}
        <div className="grid md:grid-cols-2 gap-6">
          {promises.map((promise, index) => (
            <motion.div
              key={index}
              className="group flex items-start gap-4 p-6 rounded-2xl bg-white/70 backdrop-blur-sm border border-rose-100 hover:border-rose-300 hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ scale: 1.02 }}
            >
              <span className="text-3xl flex-shrink-0 transition-transform group-hover:scale-125">
                {promise.icon}
              </span>
              <p className="font-elegant text-lg md:text-xl text-rose-800 leading-relaxed pt-1">
                {promise.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Cierre romántico */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="font-script text-2xl md:text-3xl text-rose-600 mb-4">
            Porque tú eres mi siempre 💗
          </p>
          <p className="font-elegant text-lg text-rose-700/80">
            Y yo seré tu hogar, hoy y en todos los días que vendrán.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
