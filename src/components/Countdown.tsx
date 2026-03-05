"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Fecha del próximo aniversario (año 2) - ajusta día y mes si es necesario
// Formato: new Date(año, mes-1, día) - mes es 0-indexed (0=Enero, 1=Feb, 2=Marzo...)
const getNextAnniversary = () => {
  const now = new Date();
  return new Date(now.getFullYear() + 1, 2, 5); // 5 de Marzo del próximo año
};

export default function Countdown() {
  const [mounted, setMounted] = useState(false);
  const [timeToNext, setTimeToNext] = useState({
    days: 365,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const update = () => {
      const now = new Date();
      const nextAnniversary = getNextAnniversary();
      const diff = nextAnniversary.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeToNext({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeToNext({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [mounted]);

  const stats = [
    { value: timeToNext.days, label: "Días", emoji: "📅" },
    { value: String(timeToNext.hours).padStart(2, "0"), label: "Horas", emoji: "⏰" },
    { value: String(timeToNext.minutes).padStart(2, "0"), label: "Minutos", emoji: "⏱️" },
    { value: String(timeToNext.seconds).padStart(2, "0"), label: "Segundos", emoji: "✨" },
  ];

  return (
    <section id="tiempo-juntos" className="py-24 px-6 bg-gradient-heart relative overflow-hidden">
      <div className="absolute inset-0 bg-white/10" />
      <div className="max-w-5xl mx-auto relative z-10 space-y-20">
        {/* Tiempo juntos */}
        <div>
          <motion.h2
            className="font-script text-4xl md:text-5xl text-center text-white mb-4 drop-shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Tiempo Juntos
          </motion.h2>
          <motion.p
            className="font-elegant text-center text-xl text-white/90 mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Cada segundo a tu lado es un regalo
          </motion.p>

          <TimeDisplay />

          <motion.p
            className="font-script text-2xl md:text-3xl text-center text-white mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            ...y contando 💕
          </motion.p>
        </div>

        {/* Countdown al próximo aniversario */}
        <div className="border-t border-white/30 pt-16">
          <motion.h3
            className="font-script text-3xl md:text-4xl text-center text-white mb-2 drop-shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Hasta nuestro próximo aniversario
          </motion.h3>
          <motion.p
            className="font-elegant text-center text-lg text-white/80 mb-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            ¡Año 2, aquí vamos! 🎉
          </motion.p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="bg-white/25 backdrop-blur-md rounded-2xl p-5 text-center border-2 border-white/40"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="text-3xl mb-1">{stat.emoji}</div>
                <div className="font-romantic text-3xl md:text-4xl font-bold text-white tabular-nums">
                  {stat.value}
                </div>
                <p className="font-elegant text-white/90 text-sm mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimeDisplay() {
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState({ days: 365, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const start = new Date();
    start.setFullYear(start.getFullYear() - 1);
    start.setHours(0, 0, 0, 0);
    const update = () => {
      const now = new Date();
      const diff = now.getTime() - start.getTime();
      setTime({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [mounted]);

  const stats = [
    { value: time.days, label: "Días", emoji: "📅" },
    { value: String(time.hours).padStart(2, "0"), label: "Horas", emoji: "⏰" },
    { value: String(time.minutes).padStart(2, "0"), label: "Minutos", emoji: "⏱️" },
    { value: String(time.seconds).padStart(2, "0"), label: "Segundos", emoji: "✨" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          className="bg-white/20 backdrop-blur-md rounded-2xl p-6 text-center border border-white/30"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
        >
          <div className="text-4xl mb-2">{stat.emoji}</div>
          <div className="font-romantic text-4xl md:text-5xl font-bold text-white tabular-nums">
            {stat.value}
          </div>
          <p className="font-elegant text-white/90 text-lg mt-2">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
