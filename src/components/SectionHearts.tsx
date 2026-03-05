"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

const HEARTS = ["❤️", "💕", "💗", "💖"];

interface SectionHeartsProps {
  sectionId: string;
  children: React.ReactNode;
}

export default function SectionHearts({ sectionId, children }: SectionHeartsProps) {
  const [showHearts, setShowHearts] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hasTriggered) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTriggered) {
          setShowHearts(true);
          setHasTriggered(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [sectionId, hasTriggered]);

  return (
    <div ref={ref} className="relative">
      {showHearts && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <motion.span
              key={i}
              className="absolute text-2xl md:text-3xl opacity-40"
              style={{
                left: `${10 + (i * 7) % 80}%`,
                top: `${5 + (i * 11) % 90}%`,
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: [0, 1.2, 1],
                opacity: [0, 0.5, 0.4],
              }}
              transition={{
                duration: 0.8,
                delay: i * 0.08,
              }}
            >
              {HEARTS[i % HEARTS.length]}
            </motion.span>
          ))}
        </div>
      )}
      {children}
    </div>
  );
}
