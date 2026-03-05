"use client";

import { motion } from "framer-motion";

const milestones = [
  {
    month: "Hace un año",
    title: "El inicio",
    description: "El día que nuestras miradas se cruzaron y algo mágico comenzó. No sabíamos que estábamos escribiendo el primer capítulo de nuestra historia.",
    emoji: "💫",
  },
  {
    month: "Primeros meses",
    title: "Descubriéndonos",
    description: "Cada conversación, cada risa, cada momento compartido nos acercaba más. Descubrimos que estábamos hechos el uno para el otro.",
    emoji: "✨",
  },
  {
    month: "En el camino",
    title: "Creciendo juntos",
    description: "Los desafíos nos hicieron más fuertes. Aprendimos que el amor no es perfecto, pero vale la pena luchar por él cada día.",
    emoji: "🌱",
  },
  {
    month: "Hoy",
    title: "Un año de amor",
    description: "365 días de tu sonrisa iluminando mis días. Gracias por elegirme, por amarme y por ser mi hogar.",
    emoji: "💖",
  },
];

export default function OurStory() {
  return (
    <section id="nuestra-historia" className="py-24 px-6 bg-cream relative">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="font-script text-4xl md:text-5xl text-center text-rose-600 mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Nuestra Historia
        </motion.h2>
        <motion.p
          className="font-elegant text-center text-xl text-rose-800/70 mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Un viaje de amor en cuatro actos
        </motion.p>

        <div className="space-y-12">
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              className="relative flex gap-6 items-start"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                className="flex-shrink-0 w-20 h-20 rounded-full bg-gradient-heart flex items-center justify-center text-3xl shadow-lg"
                whileHover={{ scale: 1.15, rotate: 10 }}
              >
                {milestone.emoji}
              </motion.div>
              <motion.div
                className="flex-1 glass rounded-2xl p-6 md:p-8"
                whileHover={{ x: 5, transition: { duration: 0.2 } }}
              >
                <p className="font-script text-rose-500 text-xl mb-2">
                  {milestone.month}
                </p>
                <h3 className="font-romantic text-2xl md:text-3xl font-semibold text-rose-800 mb-3">
                  {milestone.title}
                </h3>
                <p className="font-elegant text-lg text-rose-900/80 leading-relaxed">
                  {milestone.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
