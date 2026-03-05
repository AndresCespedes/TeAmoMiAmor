"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FAVORES = [
  { text: "Dame un abrazo 💕", emoji: "🤗" },
  { text: "Bésame 💋", emoji: "😘" },
  { text: "Dime que me amas 💗", emoji: "💖" },
  { text: "Sonríe para mí 😊", emoji: "✨" },
  { text: "Dame la mano 🫱", emoji: "💕" },
  { text: "Acércate más 👀", emoji: "💫" },
  { text: "Dame un beso en la mejilla 💕", emoji: "🌸" },
  { text: "Abrazame fuerte 🤗", emoji: "💗" },
  { text: "Mírame a los ojos 👁️", emoji: "✨" },
];

function getRandomFavor() {
  return FAVORES[Math.floor(Math.random() * FAVORES.length)];
}

export default function FavorButton() {
  const [showModal, setShowModal] = useState(false);
  const [favor, setFavor] = useState(FAVORES[0]);

  const handleClick = () => {
    setFavor(getRandomFavor());
    setShowModal(true);
  };

  return (
    <>
      <motion.button
        onClick={handleClick}
        className="fixed bottom-8 right-8 z-50 w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-heart text-white shadow-xl flex items-center justify-center hover:shadow-2xl transition-shadow"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: "spring", damping: 15 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Hazme un favor"
      >
        <span className="text-2xl md:text-3xl">💌</span>
      </motion.button>

      <AnimatePresence>
        {showModal && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/40 z-[60]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
            />
            <motion.div
              className="fixed inset-0 z-[61] flex items-center justify-center p-4 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center pointer-events-auto"
                initial={{ scale: 0.5, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", damping: 20 }}
                onClick={(e) => e.stopPropagation()}
              >
                <p className="font-script text-2xl text-rose-600 mb-4">
                  Hazme un favor...
                </p>
                <p className="font-elegant text-2xl text-rose-800 mb-2">
                  {favor.text}
                </p>
                <span className="text-5xl block mb-6">{favor.emoji}</span>
                <button
                  onClick={() => setShowModal(false)}
                  className="px-6 py-2 rounded-full bg-rose-100 hover:bg-rose-200 text-rose-700 font-elegant"
                >
                  ¡Listo!
                </button>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
