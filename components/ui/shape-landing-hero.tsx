"use client";

import { useEffect, useRef, useState } from "react";
import { motion, Variants } from "motion/react";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { useAuth } from "@clerk/nextjs";

function HeroGeometric({
    badge = "Coding Junction",
    title1 = "WE ARE THE",
    title2 = "CODING JUNCTION",
}: {
    badge?: string;
    title1?: string;
    title2?: string;
}) {
    const fadeUpVariants: Variants = {
        hidden: { opacity: 0, y: 24 },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.85,
                delay: 0.2 + i * 0.14,
                ease: [0.22, 1, 0.36, 1],
            },
        }),
    };

    const router = useRouter();
    const { isSignedIn } = useAuth();
    const containerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isMuted, setIsMuted] = useState(true);

    // Play opening blurry segment (0s-1.3s), skip Brain Battle text (1.3s-7.5s), & pause offscreen
    useEffect(() => {
        const video = videoRef.current;
        const container = containerRef.current;
        if (!video || !container) return;

        let isInView = true;

        const handleTimeUpdate = () => {
            if (video.currentTime >= 1.3 && video.currentTime < 7.4) {
                video.currentTime = 7.5;
            }
        };

        const syncPlayback = () => {
            if (isInView && !document.hidden) {
                video.play().catch(() => {});
            } else {
                video.pause();
            }
        };

        video.addEventListener("timeupdate", handleTimeUpdate);

        const observer = new IntersectionObserver(
            ([entry]) => {
                isInView = entry.isIntersecting;
                syncPlayback();
            },
            { threshold: 0.05 }
        );

        observer.observe(container);
        document.addEventListener("visibilitychange", syncPlayback);

        return () => {
            video.removeEventListener("timeupdate", handleTimeUpdate);
            observer.disconnect();
            document.removeEventListener("visibilitychange", syncPlayback);
        };
    }, []);

    const toggleMute = () => {
        const video = videoRef.current;
        if (!video) return;

        const nextMuted = !isMuted;
        video.muted = nextMuted;
        if (!nextMuted) {
            video.volume = 0.75;
            video.play().catch(() => {});
        }
        setIsMuted(nextMuted);
    };

    return (
        <div
            ref={containerRef}
            className="relative min-h-[100dvh] w-full max-w-full flex items-center justify-center overflow-hidden bg-[#030303]"
        >
            {/* Full-bleed Video Background (hardware-composited, zero CSS filters for smooth low-end playback) */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <video
                    ref={videoRef}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster="/hero-poster.jpg"
                    disablePictureInPicture
                    disableRemotePlayback
                    className="absolute inset-0 w-full h-full object-cover object-center transform-gpu"
                >
                    <source src="/hero-bg.mp4" type="video/mp4" />
                </video>
            </div>

            {/* Layered dark scrim for crisp text legibility & clean vignette */}
            <div className="absolute inset-0 bg-black/50 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#030303]/75 via-transparent to-[#030303] pointer-events-none" />

            <div className="relative z-10 container mx-auto px-5 md:px-6 pb-16 md:pb-0">
                <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
                    {/* Glassmorphic Eyebrow Pill (no red dot) */}
                    <motion.div
                        custom={0}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                        className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/[0.06] backdrop-blur-xl border border-white/15 mb-6 md:mb-8 shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
                    >
                        <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-white/85">
                            {badge}
                        </span>
                    </motion.div>

                    {/* Expressive Editorial + Display Headline */}
                    <motion.div
                        custom={1}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                        className="mb-5 md:mb-7"
                    >
                        <h1 className="flex flex-col items-center">
                            <span
                                className="text-2xl sm:text-4xl md:text-5xl italic font-normal text-white/90 tracking-wide mb-1 sm:mb-2 drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]"
                                style={{ fontFamily: "var(--font-instrument-serif), Georgia, serif" }}
                            >
                                {title1.toLowerCase()}
                            </span>
                            <span
                                className={cn(
                                    "text-[2.45rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] font-extrabold uppercase tracking-[-0.03em] leading-[0.95]",
                                    "bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-white to-rose-300",
                                    "drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)]"
                                )}
                                style={{ fontFamily: "var(--font-syne), sans-serif" }}
                            >
                                {title2}
                            </span>
                        </h1>
                    </motion.div>

                    {/* Architectural Subtitle */}
                    <motion.div
                        custom={2}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                        className="flex items-center justify-center gap-3 mb-8 md:mb-10 max-w-xl mx-auto px-2"
                    >
                        <span className="hidden sm:block w-8 h-px bg-gradient-to-r from-transparent to-indigo-300/60" />
                        <p className="font-mono text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.16em] text-white/80 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                            University Institute Of Technology, Bardhaman
                        </p>
                        <span className="hidden sm:block w-8 h-px bg-gradient-to-l from-transparent to-rose-300/60" />
                    </motion.div>

                    {/* Tactile Pill CTA + Secondary Action */}
                    <motion.div
                        custom={3}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                        className="flex flex-wrap items-center justify-center gap-3.5"
                    >
                        <button
                            onClick={() => router.push(isSignedIn ? "/Dashboard" : "/sign-in")}
                            className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-[#050505] font-semibold text-sm sm:text-base tracking-wide shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(165,180,252,0.45)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 cursor-pointer"
                            style={{ fontFamily: "var(--font-syne), sans-serif" }}
                        >
                            <span>{isSignedIn ? "Go to Dashboard" : "Get Started"}</span>
                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </button>

                        <button
                            onClick={() => router.push("/Events")}
                            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.07] hover:bg-white/[0.14] backdrop-blur-md border border-white/15 hover:border-white/30 text-white/90 text-sm sm:text-base font-medium tracking-wide transition-all duration-300 cursor-pointer"
                        >
                            <span>Explore Events</span>
                        </button>
                    </motion.div>
                </div>
            </div>

            {/* Sound Toggle — top-right on mobile (clears bottom dock), bottom-right on desktop */}
            <button
                onClick={toggleMute}
                className="absolute top-4 right-4 md:top-auto md:bottom-6 md:right-6 z-20 inline-flex items-center gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white/90 hover:bg-black/70 hover:text-white transition-all duration-300 cursor-pointer"
                aria-label={isMuted ? "Unmute video" : "Mute video"}
            >
                {isMuted ? (
                    <>
                        <VolumeX className="h-4 w-4 sm:h-5 sm:w-5" />
                        <span className="font-mono text-[10px] sm:text-xs uppercase tracking-wider">Sound Off</span>
                    </>
                ) : (
                    <>
                        <Volume2 className="h-4 w-4 sm:h-5 sm:w-5 text-indigo-300" />
                        <span className="font-mono text-[10px] sm:text-xs uppercase tracking-wider">Sound On</span>
                    </>
                )}
            </button>
        </div>
    );
}

export { HeroGeometric };
