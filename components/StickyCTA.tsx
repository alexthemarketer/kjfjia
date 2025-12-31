import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling past the first visual fold (viewport height)
      if (window.scrollY > window.innerHeight * 0.8) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-6 right-6 z-50 flex justify-center pointer-events-none"
        >
          <a
            href="#pricing"
            className="pointer-events-auto bg-gradient-to-b from-amber-500 to-orange-700 hover:from-amber-400 hover:to-orange-600 text-white font-bold py-3 px-8 rounded-full shadow-[0_0_20px_rgba(245,158,11,0.5)] border-t border-white/20 flex items-center gap-2 transition-transform hover:scale-105"
          >
            <span className="drop-shadow-sm">SAIA DO QUASE</span>
            <span className="bg-white/20 px-2 py-0.5 rounded text-sm font-semibold shadow-inner">R$97</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}