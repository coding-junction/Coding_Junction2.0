"use client";

import { motion } from "motion/react";
import {
  Globe,
  Sparkles,
  Smartphone,
  Code2,
  BrainCircuit,
} from "lucide-react";
import { cn } from "@/lib/utils";

const domains = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Crafting modern, responsive websites and web applications using cutting-edge frameworks, design systems, and performance-first architecture.",
    area: "md:col-span-6 xl:col-span-2",
  },
  {
    icon: Smartphone,
    title: "App Development",
    description:
      "Building native and cross-platform mobile applications that deliver seamless user experiences on Android and iOS devices.",
    area: "md:col-span-6 xl:col-span-2",
  },
  {
    icon: Code2,
    title: "C / C++",
    description:
      "Mastering systems programming, memory management, and high-performance computing with the foundational languages of computer science.",
    area: "md:col-span-6 xl:col-span-2",
  },
  {
    icon: BrainCircuit,
    title: "AI / ML",
    description:
      "Exploring neural networks, deep learning, and intelligent systems that push the boundaries of what machines can learn and create.",
    area: "md:col-span-6 xl:col-span-3",
  },
  {
    icon: Sparkles,
    title: "DSA",
    description:
      "Sharpening problem-solving skills through data structures and algorithms — the backbone of competitive programming and technical interviews.",
    area: "md:col-span-12 xl:col-span-3",
  },
];

const Domains = () => {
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
          03 // What We Do
        </p>
        <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-foreground dark:text-white">
          Our{" "}
          <span className="font-editorial italic font-normal bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-foreground to-rose-500 dark:from-indigo-300 dark:via-white dark:to-rose-300">
            Domains
          </span>
        </h2>
        <p className="mt-4 text-sm md:text-base text-muted-foreground dark:text-white/60 max-w-lg mx-auto">
          We explore and build across multiple disciplines of technology,
          empowering members to grow in their area of passion.
        </p>
      </motion.div>

      {/* Balanced 3-over-2 Bento Grid on Laptop/Desktop, stacked cleanly on Mobile */}
      <ul className="grid grid-cols-1 md:grid-cols-12 xl:grid-cols-6 gap-4 lg:gap-5 max-w-6xl mx-auto">
        {domains.map((domain, index) => (
          <GridItem key={domain.title} index={index} {...domain} />
        ))}
      </ul>
    </section>
  );
};

interface GridItemProps {
  area: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  index: number;
}

const GridItem = ({
  area,
  icon: Icon,
  title,
  description,
  index,
}: GridItemProps) => {
  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.25, 0.4, 0.25, 1],
      }}
      className={cn("list-none", area)}
    >
      <div className="group relative flex h-full min-h-[13.5rem] flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 hover:border-indigo-400/40 dark:hover:border-indigo-300/30 p-6 md:p-8 bg-card dark:bg-[#0a0a0a] transition-colors duration-300">
        <div className="flex items-center justify-between">
          <div className="w-11 h-11 rounded-xl border border-black/10 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.04] flex items-center justify-center text-indigo-600 dark:text-indigo-200 group-hover:bg-gradient-to-br group-hover:from-indigo-400 group-hover:to-rose-400 group-hover:text-white dark:group-hover:text-[#050505] group-hover:border-transparent transition-colors duration-300">
            <Icon className="h-5 w-5" />
          </div>
          <span className="font-mono text-xs text-muted-foreground/50 dark:text-white/30 tracking-widest">
            0{index + 1}
          </span>
        </div>

        <div className="space-y-2">
          <h3 className="font-display text-lg md:text-xl font-semibold text-foreground dark:text-white">
            {title}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground dark:text-white/55 group-hover:text-foreground/80 dark:group-hover:text-white/75 transition-colors">
            {description}
          </p>
        </div>
      </div>
    </motion.li>
  );
};

export default Domains;
