"use client";

import { motion } from "framer-motion";

const reasons = [
  {
    text: "Tu sonrisa ilumina hasta los días más grises",
    icon: "😊",
  },
  {
    text: "La forma en que me miras como si fuera el único en el mundo",
    icon: "👀",
  },
  {
    text: "Tu risa, que es la banda sonora de mi felicidad",
    icon: "😄",
  },
  {
    text: "Cómo me haces sentir que puedo lograr cualquier cosa",
    icon: "💪",
  },
  {
    text: "Tus abrazos que son mi refugio favorito",
    icon: "🤗",
  },
  {
    text: "La paciencia que tienes conmigo cada día",
    icon: "🌸",
  },
  {
    text: "Tu manera de ver lo bueno en todo",
    icon: "🌟",
  },
  {
    text: "Cada «te amo» que dices, como si fuera la primera vez",
    icon: "💕",
  },
  {
    text: "Por ser mi mejor amiga y mi amor al mismo tiempo",
    icon: "👫",
  },
];

export default function ReasonsILoveYou() {
  return (
    <section id="por-que-te-amo" className="py-24 px-6 bg-vintage/50 relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="font-script text-4xl md:text-5xl text-center text-rose-600 mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Por Qué Te Amo
        </motion.h2>
        <motion.p
          className="font-elegant text-center text-xl text-rose-800/70 mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Razones que llenan mi corazón cada día
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              className="group bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-rose-100 hover:border-rose-300 hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
            >
              <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform">
                {reason.icon}
              </div>
              <p className="font-elegant text-lg text-rose-800 leading-relaxed">
                {reason.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
