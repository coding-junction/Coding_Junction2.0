"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function SplashScreen() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const hasSeenSplash = sessionStorage.getItem("hasSeenGlobalSplash");

    if (hasSeenSplash) {
      setShowSplash(false);
      return;
    }

    const timer = setTimeout(() => {
      sessionStorage.setItem("hasSeenGlobalSplash", "true");
      setShowSplash(false);
    }, 1900);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {showSplash && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[999999] flex h-[100dvh] w-full items-center justify-center bg-[#050505] text-white overflow-hidden select-none"
        >
          <div className="relative flex flex-col items-center gap-6 px-6">
            {/* Crisp geometric CJ mark */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <svg
                viewBox="0 0 375 375"
                xmlns="http://www.w3.org/2000/svg"
                className="w-24 h-24 sm:w-28 sm:h-28"
                aria-label="Coding Junction Logo"
              >
                <path
                  d="M 228.394531 248.652344 L 187.449219 319.515625 L 187.441406 319.523438 L 50.941406 83.324219 L 50.929688 83.3125 L 132.839844 83.324219 L 160.136719 130.550781 L 160.144531 130.5625 L 173.789062 154.175781 L 146.492188 154.175781 L 119.191406 106.9375 L 91.894531 106.9375 L 187.429688 272.265625 L 201.082031 248.640625 L 173.777344 201.414062 L 201.082031 201.414062 Z M 228.375 106.9375 L 242.019531 83.332031 L 242.027344 83.332031 L 242.027344 83.324219 L 160.136719 83.324219 L 173.777344 106.9375 Z M 255.679688 106.9375 L 282.984375 106.9375 L 282.984375 106.945312 L 242.039062 177.789062 L 228.386719 154.175781 L 242.027344 130.5625 L 187.441406 130.5625 L 242.039062 225.039062 L 323.929688 83.324219 L 323.929688 83.3125 L 269.320312 83.324219 Z"
                  fill="#f5f5f5"
                />
              </svg>
            </motion.div>

            {/* Center-out hairline loading bar (grows from center to both sides) */}
            <div className="w-32 sm:w-40 h-[1.5px] bg-white/10 rounded-full overflow-hidden flex justify-center">
              <motion.div
                initial={{ scaleX: 0, opacity: 0.4 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 1.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full bg-white/75 origin-center"
              />
            </div>

            {/* Editorial brand lockup */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-1.5 text-center"
            >
              <p className="text-xs sm:text-sm font-semibold tracking-[0.3em] text-white/90 uppercase">
                Coding Junction
              </p>
              <p className="text-[10px] tracking-[0.22em] text-white/40 uppercase">
                UIT Burdwan
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
