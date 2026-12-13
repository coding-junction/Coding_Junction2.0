"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  Github, ExternalLink, Star, Code2, Globe, Smartphone,
  BrainCircuit, Sparkles, Search, Users, Layers, Plus,
  ShieldCheck, ArrowRight
} from "lucide-react";

interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  category: string;
  image?: string;
  github?: string;
  liveUrl?: string;
  author: string;
  authorCollege?: string;
  authorAvatar?: string;
  stars?: number;
  featured?: boolean;
}

const categories = ["All", "Web Development", "App Development", "AI / ML", "DSA", "IoT & Hardware", "Open Source"];

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "All": Layers,
  "Web Development": Globe,
  "App Development": Smartphone,
  "AI / ML": BrainCircuit,
  "DSA": Code2,
  "IoT & Hardware": Sparkles,
  "Open Source": Github,
};

const ProjectsClient = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then((d) => {
        if (d?.projects) {
          setProjects(d.projects);
        }
      })
      .catch((err) => console.warn("Could not fetch live projects:", err))
      .finally(() => setLoading(false));
  }, []);

  const filteredProjects = projects.filter((p) => {
    const matchesSearch =
      !searchQuery ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.techStack.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      p.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full min-h-screen bg-background dark:bg-[#030303]">
      {/* Hero */}
      <section className="relative w-full px-4 md:px-8 lg:px-16 xl:px-20 pt-28 pb-16 md:pt-36 md:pb-20 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center relative z-10 max-w-3xl mx-auto"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-300/80 mb-4">
            Community Project Showcase
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground dark:text-white tracking-tight mb-4">
            Built by{" "}
            <span className="font-editorial italic font-normal bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-foreground to-rose-500 dark:from-indigo-300 dark:via-white dark:to-rose-300">
              Community Members
            </span>
          </h1>
          <p className="text-muted-foreground dark:text-white/60 text-sm md:text-base max-w-xl mx-auto mb-6">
            Explore applications, machine learning models, and open source projects built by UIT Burdwan students & Coding Junction developers.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
            <Link
              href="/Dashboard?tab=projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground dark:bg-white text-background dark:text-[#050505] font-semibold text-xs hover:opacity-90 transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Showcase Your Project
            </Link>
            <a
              href="https://github.com/Coding-Junction"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/15 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.04] text-xs font-semibold text-foreground dark:text-white hover:border-black/30 dark:hover:border-white/30 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub Organization
            </a>
          </div>

          {/* Search */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground dark:text-white/45" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects, technologies, or authors..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-card dark:bg-[#0a0a0a] border border-black/15 dark:border-white/15 text-sm text-foreground dark:text-white placeholder:text-muted-foreground dark:placeholder:text-white/40 focus:outline-none focus:border-black/35 dark:focus:border-white/35 transition-all"
            />
          </div>
        </motion.div>
      </section>

      {/* Category Filters */}
      <section className="px-4 md:px-8 lg:px-16 xl:px-20 pb-8">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide max-w-4xl mx-auto justify-center flex-wrap">
          {categories.map((cat) => {
            const Icon = categoryIcons[cat] || Code2;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                  activeCategory === cat
                    ? "bg-foreground dark:bg-white text-background dark:text-[#050505]"
                    : "bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 text-muted-foreground dark:text-white/65 hover:text-foreground dark:hover:text-white hover:border-black/25 dark:hover:border-white/25"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-4 md:px-8 lg:px-16 xl:px-20 pb-24">
        <div className="max-w-6xl mx-auto">
          {loading ? (
            <div className="py-24 text-center text-sm text-muted-foreground">
              Loading community projects...
            </div>
          ) : filteredProjects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <div className="w-14 h-14 rounded-2xl border border-black/10 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.04] flex items-center justify-center mx-auto mb-5">
                <Code2 className="h-6 w-6 text-foreground/80 dark:text-white/80" />
              </div>
              <p className="font-display text-foreground dark:text-white font-semibold text-lg mb-2">
                {projects.length === 0 ? "No projects showcased yet" : "No matching projects"}
              </p>
              <p className="text-sm text-muted-foreground dark:text-white/55 mb-6 max-w-md mx-auto">
                {projects.length === 0
                  ? "Be the first member to showcase a project on Coding Junction! Submit your build from your dashboard."
                  : "Try adjusting your search query or domain category filter."}
              </p>
              <Link
                href="/Dashboard?tab=projects"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-foreground dark:bg-white text-background dark:text-[#050505] text-xs font-semibold hover:opacity-90 transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                Showcase Your Project
              </Link>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                  >
                    <div className="rounded-2xl border border-black/10 dark:border-white/10 hover:border-indigo-400/40 dark:hover:border-indigo-300/35 bg-card dark:bg-[#0a0a0a] transition-colors duration-300 group h-full overflow-hidden">
                      <div className="p-0 h-full flex flex-col justify-between">
                        <div>
                          {/* Project Image */}
                          <div className="w-full h-44 bg-black/[0.03] dark:bg-white/[0.03] relative overflow-hidden">
                            {project.image ? (
                              <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                unoptimized
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-muted-foreground dark:text-white/30">
                                <Code2 className="w-10 h-10 opacity-40" />
                              </div>
                            )}

                            {/* Badges Overlay */}
                            <div className="absolute top-3 inset-x-3 flex items-center justify-between z-10 pointer-events-none">
                              <span className="font-mono text-[10px] uppercase font-semibold tracking-wider px-2.5 py-0.5 rounded-full bg-black/75 backdrop-blur-md text-white border border-white/15">
                                {project.category}
                              </span>
                              {project.featured && (
                                <span className="font-mono text-[9px] uppercase font-semibold tracking-wider px-2.5 py-0.5 rounded-full bg-white text-[#050505] flex items-center gap-1 shadow-sm">
                                  <Star className="w-2.5 h-2.5 fill-current" />
                                  Featured
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Content */}
                          <div className="p-5">
                            {/* Title */}
                            <h3 className="font-display text-base md:text-lg font-bold text-foreground dark:text-white mb-2 group-hover:text-indigo-500 dark:group-hover:text-indigo-200 transition-colors line-clamp-1">
                              {project.title}
                            </h3>

                            {/* Description */}
                            <p className="text-xs text-muted-foreground dark:text-white/55 leading-relaxed line-clamp-3 mb-4">
                              {project.description}
                            </p>

                            {/* Tech Stack */}
                            <div className="flex flex-wrap gap-1.5 mb-2">
                              {project.techStack.slice(0, 4).map((tech) => (
                                <span
                                  key={tech}
                                  className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-muted-foreground dark:text-white/60"
                                >
                                  {tech}
                                </span>
                              ))}
                              {project.techStack.length > 4 && (
                                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-muted-foreground dark:text-white/60">
                                  +{project.techStack.length - 4}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Footer */}
                        <div className="px-5 pb-5 pt-3 border-t border-black/10 dark:border-white/10 flex items-center justify-between">
                          <div className="flex items-center gap-2 min-w-0">
                            {project.authorAvatar ? (
                              <Image
                                src={project.authorAvatar}
                                alt={project.author}
                                width={20}
                                height={20}
                                unoptimized
                                className="rounded-full bg-black/10 flex-shrink-0"
                              />
                            ) : (
                              <Users className="w-3.5 h-3.5 text-muted-foreground dark:text-white/50 flex-shrink-0" />
                            )}
                            <div className="min-w-0">
                              <p className="text-[11px] font-medium text-foreground dark:text-white truncate">
                                {project.author}
                              </p>
                              {project.authorCollege && (
                                <p className="font-mono text-[9px] text-muted-foreground dark:text-white/45 truncate">
                                  {project.authorCollege}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 flex-shrink-0">
                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-7 h-7 rounded-full flex items-center justify-center text-muted-foreground dark:text-white/50 hover:text-foreground dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-all"
                                aria-label="GitHub"
                              >
                                <Github className="w-3.5 h-3.5" />
                              </a>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-7 h-7 rounded-full flex items-center justify-center text-muted-foreground dark:text-white/50 hover:text-foreground dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-all"
                                aria-label="Live Demo"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProjectsClient;
