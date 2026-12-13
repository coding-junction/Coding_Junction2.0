"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  Rocket, Users, Trophy, Calendar, Code2, Star,
  GraduationCap, Globe, Zap, Award
} from "lucide-react";

const milestones = [
  {
    year: "2022",
    title: "The Beginning",
    description:
      "Coding Junction was founded by a small group of passionate students at UIT Burdwan with a vision to create a thriving tech community.",
    icon: Rocket,
    gradient: "from-rose-500 to-pink-400",
    glowColor: "rgba(244, 63, 94, 0.15)",
    stats: "5 Founding Members",
  },
  {
    year: "2023",
    title: "First Hackathon",
    description:
      "Organized our inaugural hackathon with 100+ participants, marking the beginning of a tradition of innovative events and competitions.",
    icon: Code2,
    gradient: "from-indigo-500 to-blue-400",
    glowColor: "rgba(99, 102, 241, 0.15)",
    stats: "100+ Participants",
  },
  {
    year: "2023",
    title: "Community Growth",
    description:
      "Membership soared past 200, with dedicated domain leads for Web Dev, App Dev, AI/ML, DSA, and C/C++ driving knowledge-sharing sessions.",
    icon: Users,
    gradient: "from-emerald-500 to-teal-400",
    glowColor: "rgba(16, 185, 129, 0.15)",
    stats: "200+ Members",
  },
  {
    year: "2024",
    title: "Workshop Series",
    description:
      "Launched a structured workshop series covering modern frameworks, cloud computing, competitive programming, and interview preparation.",
    icon: GraduationCap,
    gradient: "from-violet-500 to-purple-400",
    glowColor: "rgba(139, 92, 246, 0.15)",
    stats: "25+ Workshops",
  },
  {
    year: "2024",
    title: "Digital Transformation",
    description:
      "Launched the Coding Junction 2.0 website with a member dashboard, digital event passes, certificate generation, and college verification system.",
    icon: Globe,
    gradient: "from-cyan-500 to-blue-400",
    glowColor: "rgba(6, 182, 212, 0.15)",
    stats: "Complete Platform",
  },
  {
    year: "2024",
    title: "Community Partnerships",
    description:
      "Partnered with tech communities across multiple colleges, expanding our reach and enabling inter-college collaborations and joint events.",
    icon: Zap,
    gradient: "from-amber-500 to-orange-400",
    glowColor: "rgba(245, 158, 11, 0.15)",
    stats: "Multi-College Network",
  },
  {
    year: "2025",
    title: "500+ Strong",
    description:
      "Crossed 500 community members, with active participation in hackathons, open-source contributions, and an expanding alumni network.",
    icon: Star,
    gradient: "from-yellow-500 to-amber-400",
    glowColor: "rgba(234, 179, 8, 0.15)",
    stats: "500+ Members",
  },
  {
    year: "2025",
    title: "The Future",
    description:
      "Continuing to innovate with a mobile app, AI-powered learning tools, national hackathon participation, and industry mentorship programs.",
    icon: Award,
    gradient: "from-indigo-500 to-violet-500",
    glowColor: "rgba(99, 102, 241, 0.2)",
    stats: "And Growing...",
  },
];

const Journey = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 70%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="w-full max-w-full px-4 md:px-8 lg:px-16 xl:px-20 py-20 md:py-28 overflow-hidden relative bg-background dark:bg-[#030303]">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
        className="text-center mb-14 md:mb-16 relative z-10"
      >
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-300/80 mb-3">
          08 // Our Story
        </p>
        <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-foreground dark:text-white">
          The{" "}
          <span className="font-editorial italic font-normal bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-foreground to-rose-500 dark:from-indigo-300 dark:via-white dark:to-rose-300">
            Journey
          </span>
        </h2>
        <p className="mt-4 text-sm md:text-base text-muted-foreground dark:text-white/60 max-w-lg mx-auto">
          From a small idea to a thriving community — follow our path of
          building, learning, and innovating together.
        </p>
      </motion.div>

      {/* Timeline */}
      <div ref={timelineRef} className="max-w-4xl mx-auto relative z-10">
        {/* Background track */}
        <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-black/10 dark:bg-white/10 md:-translate-x-px" />
        {/* Scroll-linked bidirectional progress path */}
        <motion.div
          style={{ scaleY: lineScaleY, transformOrigin: "top" }}
          className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-indigo-400 via-white to-rose-400 md:-translate-x-[1px] z-[1]"
        />

        {milestones.map((milestone, index) => {
          const Icon = milestone.icon;
          const isLeft = index % 2 === 0;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24, x: isLeft ? -24 : 24 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative flex items-start gap-6 mb-8 md:mb-12 ${
                isLeft
                  ? "md:flex-row md:pr-[calc(50%+2rem)]"
                  : "md:flex-row-reverse md:pl-[calc(50%+2rem)]"
              } pl-14 md:pl-0`}
            >
              {/* Timeline dot */}
              <div className="absolute left-3.5 md:left-1/2 md:-translate-x-1/2 top-2 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-indigo-400 to-rose-400 ring-4 ring-background dark:ring-[#030303] z-10" />

              {/* Card */}
              <div className="group flex-1 rounded-2xl border border-black/10 dark:border-white/10 hover:border-indigo-400/40 dark:hover:border-indigo-300/30 bg-card dark:bg-[#0a0a0a] p-5 md:p-6 transition-colors duration-300">
                  <div className="relative">
                    {/* Year badge */}
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.06] text-foreground dark:text-white border border-black/10 dark:border-white/15 font-mono">
                        {milestone.year}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground dark:text-white/45">
                        {milestone.stats}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl border border-black/10 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.04] flex items-center justify-center text-foreground dark:text-white group-hover:bg-foreground group-hover:text-background dark:group-hover:bg-white dark:group-hover:text-black transition-colors duration-300 flex-shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-base md:text-lg font-bold text-foreground dark:text-white mb-1">
                          {milestone.title}
                        </h3>
                        <p className="text-sm text-muted-foreground dark:text-white/55 leading-relaxed">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                  </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Journey;
