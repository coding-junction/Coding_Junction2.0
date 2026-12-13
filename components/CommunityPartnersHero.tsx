"use client";

import React from "react";
import { motion } from "motion/react";

export default function CommunityPartnersHero() {
  return (
    <div className="relative overflow-hidden bg-background dark:bg-[#030303]">
      <div className="container mx-auto px-4 md:px-6 pt-32 pb-16 md:pt-40 md:pb-24 relative">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-xs uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-300/80 mb-4"
          >
            Collaborations // Network
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-bold tracking-tight text-foreground dark:text-white mb-4"
          >
            Community{" "}
            <span className="font-editorial italic font-normal bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-foreground to-rose-500 dark:from-indigo-300 dark:via-white dark:to-rose-300">
              Partners
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground dark:text-white/60 text-base md:text-lg max-w-xl"
          >
            We collaborate with amazing organizations and communities to create meaningful impact in the tech ecosystem.
          </motion.p>
        </div>
      </div>

      <div className="h-px w-full bg-black/10 dark:bg-white/10" />
    </div>
  );
}
