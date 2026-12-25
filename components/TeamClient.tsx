"use client";
import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import json from "../app/Team/team.json";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";
import { TwitterLogoIcon, LinkedInLogoIcon, GitHubLogoIcon, InstagramLogoIcon } from "@radix-ui/react-icons";
import { useIsMobile } from "@/hooks/use-mobile";

const TeamClient = () => {
  const teamArray = json.teamArray;
  const isMobile = useIsMobile();

  const Gen = [
    { label: "President", key: "p" },
    { label: "Gen 1", key: "1" },
    { label: "Gen 2", key: "2" },
    { label: "Gen 3", key: "3" },
    { label: "Gen 4", key: "4" },
    { label: "Gen 5", key: "5" }
  ];

  const [selectedGen, setSelectedGen] = useState("p");

  const navigateGeneration = (direction: 'prev' | 'next') => {
    const currentIndex = Gen.findIndex(g => g.key === selectedGen);
    if (direction === 'prev') {
      const newIndex = currentIndex <= 0 ? Gen.length - 1 : currentIndex - 1;
      setSelectedGen(Gen[newIndex].key);
    } else {
      const newIndex = currentIndex >= Gen.length - 1 ? 0 : currentIndex + 1;
      setSelectedGen(Gen[newIndex].key);
    }
  };

  return (
    <>
      {/* Main Content Area */}
      <div className="flex flex-1 relative">
        {/* Desktop Sidebar */}
        <div className="hidden md:flex w-64 bg-background/80 dark:bg-[#050505] p-6 flex-col border-r border-black/10 dark:border-white/10 md:sticky md:top-32 md:mt-32 md:h-[calc(100vh-8rem)]">
          <div className="mt-8 space-y-1.5">
            {Gen.map((gen) => (
              <Button
                key={gen.key}
                variant={selectedGen === gen.key ? "default" : "ghost"}
                onClick={() => setSelectedGen(gen.key)}
                className={`w-full justify-start h-10 text-sm font-mono uppercase tracking-wider rounded-full transition-all duration-300 ${
                  selectedGen === gen.key
                    ? "bg-foreground dark:bg-white text-background dark:text-[#050505] hover:opacity-90 font-semibold"
                    : "text-muted-foreground dark:text-white/55 hover:text-foreground dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                }`}
              >
                {gen.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Team Members Grid */}
        <div className="flex-1 px-4 pb-28 pt-20 md:p-8 md:pb-12 md:mt-32 overflow-y-auto bg-background dark:bg-[#030303]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 md:mb-10"
          >
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-300/80 mb-3">
              Leadership // Contributors
            </p>
            <h1 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-foreground dark:text-white">
              Meet Our{" "}
              <span className="font-editorial italic font-normal bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-foreground to-rose-500 dark:from-indigo-300 dark:via-white dark:to-rose-300">
                Team
              </span>
            </h1>
            <p className="text-sm text-muted-foreground dark:text-white/60 mt-2">
              The people behind Coding Junction who make it all happen.
            </p>
          </motion.div>

          {/* Mobile Generation Selector — sticky below header so it never collides with navbar z-index */}
          {isMobile && (
            <div className="sticky top-4 z-30 flex justify-center mb-6">
              <div className="flex items-center gap-3 bg-card/95 dark:bg-[#0a0a0a]/95 border border-black/10 dark:border-white/15 backdrop-blur-xl py-2 px-4 rounded-full shadow-lg">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-foreground h-8 w-8 p-0 flex items-center justify-center rounded-full"
                  onClick={() => navigateGeneration('prev')}
                  aria-label="Previous generation"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>

                <span className="font-mono text-xs uppercase tracking-widest text-foreground dark:text-white font-semibold px-3 min-w-[100px] text-center">
                  {Gen.find(g => g.key === selectedGen)?.label}
                </span>

                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-foreground h-8 w-8 p-0 flex items-center justify-center rounded-full"
                  onClick={() => navigateGeneration('next')}
                  aria-label="Next generation"
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 pt-2">
            {teamArray
              .filter(member => member.gen === selectedGen)
              .map((member, idx) => (
                <motion.div
                  key={member.name}
                  className="group rounded-2xl border border-black/10 dark:border-white/10 hover:border-indigo-400/40 dark:hover:border-white/25 bg-card dark:bg-[#0a0a0a] transition-colors duration-300"
                  initial={{ opacity: 0, y: 30, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: idx * 0.06,
                    duration: 0.5,
                    type: "spring",
                    stiffness: 120,
                  }}
                  layout
                >
                  <div className="flex flex-col items-center text-center gap-4 p-6 md:p-8 h-full">
                    {/* Avatar */}
                    <motion.div
                      className="h-28 w-28 rounded-full overflow-hidden border border-black/10 dark:border-white/15 group-hover:border-black/30 dark:group-hover:border-white/40 transition-all duration-500"
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: idx * 0.06 + 0.15, type: "spring", stiffness: 180 }}
                    >
                      <Image
                        src={member.image}
                        alt={member.name}
                        width={112}
                        height={112}
                        className="h-full w-full object-cover"
                      />
                    </motion.div>

                    {/* Info */}
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground dark:text-white">
                        {member.name}
                      </h3>
                      {member.role && (
                        <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground dark:text-white/50 mt-1">
                          {member.role}
                        </p>
                      )}
                    </div>

                    {/* Social links */}
                    <div className="flex justify-center gap-2 mt-auto">
                      {member.tw && (
                        <Button
                          variant="outline"
                          size="icon"
                          asChild
                          className="h-8 w-8 rounded-full border-black/15 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.04] text-foreground/75 dark:text-white/75 hover:bg-foreground hover:text-background dark:hover:bg-white dark:hover:text-black transition-all duration-300"
                        >
                          <Link href={member.tw} target="_blank" rel="noopener noreferrer">
                            <TwitterLogoIcon className="h-4 w-4" />
                          </Link>
                        </Button>
                      )}
                      {member.li && (
                        <Button
                          variant="outline"
                          size="icon"
                          asChild
                          className="h-8 w-8 rounded-full border-black/15 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.04] text-foreground/75 dark:text-white/75 hover:bg-foreground hover:text-background dark:hover:bg-white dark:hover:text-black transition-all duration-300"
                        >
                          <Link href={member.li} target="_blank" rel="noopener noreferrer">
                            <LinkedInLogoIcon className="h-4 w-4" />
                          </Link>
                        </Button>
                      )}
                      {member.gh && (
                        <Button
                          variant="outline"
                          size="icon"
                          asChild
                          className="h-8 w-8 rounded-full border-black/15 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.04] text-foreground/75 dark:text-white/75 hover:bg-foreground hover:text-background dark:hover:bg-white dark:hover:text-black transition-all duration-300"
                        >
                          <Link href={member.gh} target="_blank" rel="noopener noreferrer">
                            <GitHubLogoIcon className="h-4 w-4" />
                          </Link>
                        </Button>
                      )}
                      {member.ig && (
                        <Button
                          variant="outline"
                          size="icon"
                          asChild
                          className="h-8 w-8 rounded-full border-black/15 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.04] text-foreground/75 dark:text-white/75 hover:bg-foreground hover:text-background dark:hover:bg-white dark:hover:text-black transition-all duration-300"
                        >
                          <Link href={member.ig} target="_blank" rel="noopener noreferrer">
                            <InstagramLogoIcon className="h-4 w-4" />
                          </Link>
                        </Button>
                      )}
                      {member.em && (
                        <Button
                          variant="outline"
                          size="icon"
                          asChild
                          className="h-8 w-8 rounded-full border-black/15 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.04] text-foreground/75 dark:text-white/75 hover:bg-foreground hover:text-background dark:hover:bg-white dark:hover:text-black transition-all duration-300"
                        >
                          <Link href={`mailto:${member.em}`} target="_blank" rel="noopener noreferrer">
                            <Mail className="h-4 w-4" />
                          </Link>
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default TeamClient;
