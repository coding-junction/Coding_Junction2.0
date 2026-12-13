"use client";

import React from "react";
import { Users, ShieldCheck, GraduationCap, Trophy, Calendar, Code2 } from "lucide-react";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { motion } from "motion/react";

const stats = [
  {
    icon: Users,
    title: "Total Members",
    value: 500,
    suffix: "+",
    description: "Active community members",
    featured: true,
  },
  {
    icon: ShieldCheck,
    title: "Core Members",
    value: 21,
    suffix: "+",
    description: "Leadership & key contributors",
    featured: false,
  },
  {
    icon: GraduationCap,
    title: "Alumni",
    value: 5,
    suffix: "+",
    description: "Previous contributors",
    featured: false,
  },
  {
    icon: Trophy,
    title: "Hackathons",
    value: 10,
    suffix: "+",
    description: "Events organized",
    featured: true,
  },
  {
    icon: Calendar,
    title: "Workshops",
    value: 25,
    suffix: "+",
    description: "Sessions conducted",
    featured: false,
  },
  {
    icon: Code2,
    title: "Projects",
    value: 15,
    suffix: "+",
    description: "Built by members",
    featured: false,
  },
];

const Overview = () => {
  return (
    <section className="w-full max-w-full px-4 md:px-8 lg:px-16 xl:px-20 py-20 md:py-28 overflow-hidden bg-background dark:bg-[#030303]">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
        className="text-center mb-14 md:mb-16"
      >
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-300/80 mb-3">
          02 // Our Community
        </p>
        <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-foreground dark:text-white">
          Community{" "}
          <span className="font-editorial italic font-normal bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-foreground to-rose-500 dark:from-indigo-300 dark:via-white dark:to-rose-300">
            Overview
          </span>
        </h2>
        <p className="mt-4 text-sm md:text-base text-muted-foreground dark:text-white/60 max-w-lg mx-auto">
          A snapshot of our growing community of builders, learners, and innovators.
        </p>
      </motion.div>

      {/* Mobile: 2-col grid | Laptop/Desktop: spacious 3-col architectural grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6 max-w-6xl mx-auto">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const isFeatured = stat.featured;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.07,
                ease: [0.25, 0.4, 0.25, 1],
              }}
              className={`group rounded-2xl border border-black/10 dark:border-white/10 hover:border-indigo-400/40 dark:hover:border-indigo-300/30 bg-card dark:bg-[#0a0a0a] transition-colors duration-300 ${
                isFeatured ? "col-span-2 md:col-span-1" : ""
              } p-6 md:p-8`}
            >
              <div className="flex h-full flex-col items-center justify-center gap-3 text-center md:items-start md:justify-between md:text-left md:gap-6">
                <div className="flex w-full items-center justify-center md:justify-between">
                  <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl flex items-center justify-center border border-black/10 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.04] text-indigo-600 dark:text-indigo-200 group-hover:bg-gradient-to-br group-hover:from-indigo-400 group-hover:to-rose-400 group-hover:text-white dark:group-hover:text-[#050505] group-hover:border-transparent transition-colors duration-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="hidden md:inline-block font-mono text-xs text-muted-foreground/50 dark:text-white/25 tracking-widest">
                    0{index + 1}
                  </span>
                </div>

                <div>
                  <div className="font-display font-bold text-foreground dark:text-white text-3xl md:text-5xl">
                    <NumberTicker
                      value={stat.value}
                      className="font-display font-bold tracking-tight text-foreground dark:text-white text-3xl md:text-5xl"
                    />
                    <span className="text-muted-foreground dark:text-white/45">{stat.suffix}</span>
                  </div>

                  <p className="font-medium text-foreground dark:text-white/90 text-sm md:text-base mt-1.5">
                    {stat.title}
                  </p>
                  <p className="text-muted-foreground dark:text-white/50 mt-0.5 text-xs md:text-sm">
                    {stat.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Overview;
