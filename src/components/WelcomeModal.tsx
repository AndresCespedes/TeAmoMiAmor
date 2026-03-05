"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NICKNAMES = [
  "mi flaca",
  "mi Anea",
  "mi niña",
  "mi consentida",
  "mi todo",
  "mi amor",
  "mi princesa",
];

const DURATION = 10; // segundos hasta que se cierra automáticamente

interface WelcomeModalProps {
  onClose?: () => void;
}

export default function WelcomeModal({ onClose }: WelcomeModalProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(DURATION);

  useEffect(() => {
    if (!isOpen) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsOpen(false);
          onClose?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    onClose?.();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Overlay */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            className="relative bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-lg w-full text-center overflow-hidden"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            {/* Decoración de fondo */}
            <div className="absolute top-0 right-0 text-6xl opacity-20">💕</div>
            <div className="absolute bottom-0 left-0 text-5xl opacity-20">💗</div>

            <p className="font-script text-2xl md:text-3xl text-rose-600 mb-4">
              Te amo...
            </p>

            <div className="space-y-2 mb-6">
              {NICKNAMES.map((nickname, index) => (
                <motion.p
                  key={nickname}
                  className="font-elegant text-xl md:text-2xl text-rose-800"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15 }}
                >
                  {nickname}
                </motion.p>
              ))}
            </div>

            <p className="font-script text-2xl text-rose-500 mb-8">
              💖 Prepárate para una sorpresa 💖
            </p>

            {/* Barra de progreso del timer */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="font-elegant text-sm text-rose-600">
                  Se cerrará en...
                </span>
                <span className="font-romantic font-semibold text-rose-600 tabular-nums">
                  {secondsLeft} s
                </span>
              </div>
              <div className="h-2 bg-rose-100 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-rose-400 to-rose-600 rounded-full"
                  animate={{ width: `${(secondsLeft / DURATION) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>

            <button
              onClick={handleClose}
              className="px-8 py-3 rounded-full bg-rose-100 hover:bg-rose-200 text-rose-700 font-elegant text-lg transition-colors"
            >
              Entrar ahora
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
