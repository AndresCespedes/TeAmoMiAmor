"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-gradient-romantic">
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-rose-300/30 text-2xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            ❤️
          </motion.div>
        ))}
      </div>

      <motion.div
        className="text-center z-10 px-6"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <motion.p
          className="font-script text-3xl md:text-4xl text-rose-500 mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Hoy cumplimos...
        </motion.p>

        <motion.h1
          className="font-romantic text-5xl md:text-7xl lg:text-8xl font-bold text-gradient mb-6"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, duration: 1 }}
        >
          Un Año Juntos
        </motion.h1>

        <motion.div
          className="text-6xl md:text-8xl mb-8 animate-heart-beat"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          💕
        </motion.div>

        <motion.p
          className="font-elegant text-xl md:text-2xl text-rose-800/80 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          Un año de risas, de abrazos, de miradas que dicen todo sin palabras.
          <br />
          <span className="font-script text-2xl md:text-3xl text-rose-600">
            Y solo es el comienzo...
          </span>
        </motion.p>

        <motion.div
          className="mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
        >
          <motion.a
            href="#nuestra-historia"
            className="inline-block px-8 py-4 rounded-full bg-gradient-heart text-white font-elegant text-lg shadow-lg hover:shadow-xl transition-shadow"
            whileHover={{ scale: 1.08, boxShadow: "0 25px 50px -12px rgb(244 63 94 / 0.4)" }}
            whileTap={{ scale: 0.98 }}
          >
            Descubre nuestro amor
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Decorative line */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-rose-400 to-transparent rounded-full"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
      />
    </section>
  );
}
