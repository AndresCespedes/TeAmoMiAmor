"use client";

import { motion } from "framer-motion";

export default function FinalMessage() {
  return (
    <section className="py-32 px-6 bg-gradient-romantic relative overflow-hidden">
      {/* Background hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute text-6xl text-rose-200/40 top-20 left-10"
          animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          ❤️
        </motion.div>
        <motion.div
          className="absolute text-5xl text-rose-200/40 bottom-32 right-20"
          animate={{ rotate: [0, -20, 20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        >
          💕
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="font-script text-4xl md:text-6xl text-rose-600">
            Para Ti, Mi Amor
          </h2>

          <p className="font-elegant text-2xl md:text-3xl text-rose-800 leading-relaxed">
            Esta página es un pequeño reflejo de todo lo que siento por ti.
            <br />
            Gracias por este año increíble.
          </p>

          <p className="font-romantic text-3xl md:text-4xl font-semibold text-gradient">
            Aquí empieza nuestro segundo año...
          </p>

          <motion.div
            className="text-8xl md:text-9xl pt-8"
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 1,
            }}
          >
            💖
          </motion.div>

          <p className="font-script text-2xl md:text-3xl text-rose-600">
            Te amo con todo mi corazón
          </p>

          <p className="font-elegant text-xl text-rose-500">
            Con amor, para siempre. tu amocito para toda la vida.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
