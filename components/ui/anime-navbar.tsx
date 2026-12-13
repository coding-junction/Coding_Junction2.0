"use client"

import React, { useEffect, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { LucideIcon, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"

// Navigation Item Interface
interface NavItem {
  name: string
  url: string
  icon: LucideIcon
}

// Navigation Bar Props Interface
interface NavBarProps {
  items: NavItem[]
  className?: string
  defaultActive?: string
}

export function AnimeNavBar({ 
  items, 
  className, 
  defaultActive = "Home" 
}: NavBarProps) {
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  
  // State Management
  const [mounted, setMounted] = useState(false)
  const [hoveredTab, setHoveredTab] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<string>(defaultActive)
  const [isMobile, setIsMobile] = useState(false)
  const [showWelcomeBubble, setShowWelcomeBubble] = useState(false)

  // Mounted Effect
  useEffect(() => {
    setMounted(true)
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Show navbar cat speech bubble on "/" (~6s) and "/Projects" (~7s)
  useEffect(() => {
    const p = pathname.toLowerCase()
    if (p !== "/" && p !== "/projects") {
      setShowWelcomeBubble(false)
      return
    }
    const delay = p === "/" ? 2100 : 400
    const duration = p === "/" ? 6000 : 7500
    const showTimer = setTimeout(() => setShowWelcomeBubble(true), delay)
    const hideTimer = setTimeout(() => setShowWelcomeBubble(false), delay + duration)
    return () => {
      clearTimeout(showTimer)
      clearTimeout(hideTimer)
    }
  }, [pathname])

  // Pathname Change Effect — update active tab & always land at top of page
  useEffect(() => {
    const currentItem = items.find(item => item.url.toLowerCase() === pathname.toLowerCase())
    if (currentItem) {
      setActiveTab(currentItem.name)
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
  }, [pathname, items])

  // Prevent rendering before client-side mount
  if (!mounted) return null

  return (
    <>
      {/* Brand Logo - Completely separated and fixed to top-left */}
      <div className="fixed top-4 left-4 z-[9999] pointer-events-auto">
        <Link href="/" aria-label="Coding Junction Home">
          <Image
            src="/CodingJunction_withText_black_withoutBackground.png"
            alt="Coding Junction"
            width={240}
            height={80}
            className="h-10 md:h-16 w-auto object-contain dark:invert"
            priority
          />
        </Link>
      </div>

      {/* Semantic Nav Container */}
      <nav
        className={cn(
          "fixed left-0 right-0 z-[9999] pointer-events-none flex justify-center w-full px-2 sm:px-4",
          isMobile ? "bottom-6" : "top-14",
          className
        )}
      >
        <motion.div 
          className={cn(
            "flex items-center bg-black/50 border border-white/10 backdrop-blur-lg rounded-full shadow-lg relative pointer-events-auto",
            isMobile
              ? "gap-0.5 sm:gap-1 py-1 px-1.5 max-w-[95vw] overflow-visible"
              : "gap-3 py-2 px-2"
          )}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
          }}
        >
          {items.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.name
            const isHovered = hoveredTab === item.name

            return (
              <Link
                href={item.url}
                prefetch={true}
                key={item.name}
                onClick={(e) => {
                  if (item.url === pathname) {
                    e.preventDefault()
                    window.scrollTo({ top: 0, behavior: "smooth" })
                    return
                  }
                  setActiveTab(item.name)
                }}
                onMouseEnter={() => setHoveredTab(item.name)}
                onMouseLeave={() => setHoveredTab(null)}
                className={cn(
                  "relative cursor-pointer font-semibold rounded-full transition-all duration-300 whitespace-nowrap select-none",
                  isMobile
                    ? "text-xs px-2.5 py-1.5 sm:px-3 sm:py-2"
                    : "text-sm px-6 py-3",
                  "text-white/70 hover:text-white",
                  isActive && "text-white"
                )}
              >
                {/* Active Tab Background */}
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-full -z-10 overflow-hidden"
                    initial={{ opacity: 0 }}
                    animate={{ 
                      opacity: [0.3, 0.5, 0.3],
                      scale: [1, 1.03, 1]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <div className="absolute inset-0 bg-primary/25 rounded-full blur-md" />
                    <div className="absolute inset-[-4px] bg-primary/20 rounded-full blur-xl" />
                    <div className="absolute inset-[-8px] bg-primary/15 rounded-full blur-2xl" />
                    <div className="absolute inset-[-12px] bg-primary/5 rounded-full blur-3xl" />
                    <div 
                      className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0"
                      style={{
                        animation: "shine 3s ease-in-out infinite"
                      }}
                    />
                  </motion.div>
                )}

                {/* Desktop Text */}
                <motion.span
                  className="hidden md:inline relative z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  {item.name}
                </motion.span>

                {/* Mobile Icon */}
                <motion.span 
                  className="md:hidden relative z-10"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon size={22} strokeWidth={2.5} />
                </motion.span>
          
                {/* Hover Effect */}
                <AnimatePresence>
                  {isHovered && !isActive && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="absolute inset-0 bg-white/10 rounded-full -z-10"
                    />
                  )}
                </AnimatePresence>

                {/* Animated Mascot */}
                {isActive && (
                  <motion.div
                    layoutId="anime-mascot"
                    className={cn(
                      "absolute left-1/2 -translate-x-1/2 pointer-events-none z-[10000]",
                      isMobile ? "-top-10" : "-top-12"
                    )}
                    initial={false}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                    }}
                  >
                    <motion.div
                      className={cn(
                        "relative flex items-center justify-center",
                        isMobile ? "w-11 h-11" : "w-14 h-14"
                      )}
                      animate={
                        hoveredTab ? {
                          scale: [1, 1.08, 1],
                          rotate: [0, -3, 3, 0],
                          transition: { duration: 0.45, ease: "easeInOut" }
                        } : {
                          y: [0, -2, 0],
                          transition: { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
                        }
                      }
                    >
                      {/* Navbar Cat Speech Bubble ("/" and "/Projects") */}
                      <AnimatePresence>
                        {showWelcomeBubble && (pathname === "/" || pathname.toLowerCase() === "/projects") && (
                          <motion.div
                            key={pathname.toLowerCase()}
                            initial={{ opacity: 0, x: -6, scale: 0.9 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: -4, scale: 0.92 }}
                            transition={{ type: "spring", stiffness: 260, damping: 20 }}
                            className={cn(
                              "absolute z-30 whitespace-nowrap rounded-2xl bg-white text-[#050505] border border-rose-200 shadow-[0_8px_24px_rgba(0,0,0,0.2)] font-display font-medium tracking-tight",
                              pathname.toLowerCase() === "/projects"
                                ? isMobile
                                  ? "top-0 right-11 rounded-br-sm px-3 py-1.5 text-[11px]"
                                  : "top-1.5 right-14 rounded-br-sm px-3.5 py-2 text-xs"
                                : isMobile
                                  ? "top-0 left-11 rounded-bl-sm px-3 py-1.5 text-[11px]"
                                  : "top-1.5 left-14 rounded-bl-sm px-3.5 py-2 text-xs"
                            )}
                          >
                            {pathname.toLowerCase() === "/projects" ? (
                              <>
                                <span className="font-display font-medium">Showcase your </span>
                                <span className="font-editorial italic text-sm">projects</span>
                                <span className="font-display font-medium"> here</span>
                              </>
                            ) : (
                              <>
                                <span className="font-display font-medium">Hey, </span>
                                <span className="font-editorial italic text-sm">welcome</span>
                                <span className="font-display font-medium"> to our website</span>
                              </>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Crisp Kawaii Cat SVG */}
                      <svg
                        viewBox="0 0 64 64"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-full h-full overflow-visible drop-shadow-sm"
                      >
                        {/* Attached Lively Wagging Cat Tail */}
                        <motion.path
                          d="M 44 50 C 53 50, 58 44, 56 37 C 55 34, 51 35, 51 39"
                          fill={theme === "light" ? "#ffe4e6" : "#ffffff"}
                          stroke="#18181b"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ transformOrigin: "44px 50px" }}
                          animate={{
                            rotate: hoveredTab ? [-18, 22, -18] : [-12, 16, -12],
                            scaleY: [1, 1.06, 0.96, 1],
                          }}
                          transition={{
                            duration: hoveredTab ? 0.45 : 1.05,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        />

                        {/* Chibi Cat Body + Pointed Ears Silhouette */}
                        <path
                          d="M 16 23 L 14 10 L 25 16 C 29 14.5, 35 14.5, 39 16 L 50 10 L 48 23 C 52 27, 51 35, 45 38 C 47 42, 47 48, 44 52 C 43 54.5, 39 54.5, 38 52 L 26 52 C 25 54.5, 21 54.5, 20 52 C 17 48, 17 42, 19 38 C 13 35, 12 27, 16 23 Z"
                          fill={theme === "light" ? "#ffe4e6" : "#ffffff"}
                          stroke="#18181b"
                          strokeWidth="1.9"
                          strokeLinejoin="round"
                        />

                        {/* Pointed Pink Inner Ears */}
                        <polygon points="16.5,20 15.8,13 22.5,17" fill="#fda4af" />
                        <polygon points="47.5,20 48.2,13 41.5,17" fill="#fda4af" />

                        {/* Shiny Kawaii Eyes with Sparkle Highlight */}
                        <circle cx="24.5" cy="27.5" r="2.5" fill="#18181b" />
                        <circle cx="25.3" cy="26.6" r="0.9" fill="#ffffff" />
                        <circle cx="39.5" cy="27.5" r="2.5" fill="#18181b" />
                        <circle cx="40.3" cy="26.6" r="0.9" fill="#ffffff" />

                        {/* Soft Pink Cheeks */}
                        <ellipse cx="19.5" cy="31.5" rx="2.4" ry="1.3" fill="#fda4af" opacity="0.85" />
                        <ellipse cx="44.5" cy="31.5" rx="2.4" ry="1.3" fill="#fda4af" opacity="0.85" />

                        {/* Tiny Pink Cat Nose */}
                        <polygon points="30.5,29.2 33.5,29.2 32,31" fill="#fb7185" />

                        {/* Delicate ':3' Cat Smile */}
                        <path
                          d="M 28.5 31.5 Q 30.2 33.5 32 31.5 Q 33.8 33.5 35.5 31.5"
                          stroke="#18181b"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        />

                        {/* Cute Cat Whiskers */}
                        <path d="M 10 27.5 L 15.5 28.5 M 10 31 L 15.5 31" stroke="#18181b" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
                        <path d="M 54 27.5 L 48.5 28.5 M 54 31 L 48.5 31" stroke="#18181b" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />

                        {/* Chubby Connected Pointing Paw */}
                        <motion.g
                          style={{ transformOrigin: "21px 41px" }}
                          animate={{ rotate: [0, 7, 0] }}
                          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                        >
                          <path
                            d="M 20 39 C 15 42, 15 49, 18.5 53 C 20.5 55, 23 53, 23 49.5 C 23 46, 22 43, 21.5 41"
                            fill={theme === "light" ? "#ffe4e6" : "#ffffff"}
                            stroke="#18181b"
                            strokeWidth="1.9"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </motion.g>
                      </svg>
                    </motion.div>
                  </motion.div>
                )}
              </Link>
            )
          })}

          {/* Theme Toggle Divider + Button */}
          <span className="h-4 w-px bg-white/15 mx-0.5 sm:mx-1" />
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Dark mode (click for Light)" : "Light mode (click for Dark)"}
            className="flex items-center justify-center rounded-full p-2 sm:p-2.5 text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {theme === "dark" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
        </motion.div>
      </nav>

      {/* Companion Cat ONLY on /Team */}
      <AnimatePresence>
        {pathname.toLowerCase() === "/team" && (
          <motion.div
            initial={{ x: 180, opacity: 0, scale: 0.9 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: 180, opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 180, damping: 18, delay: 0.2 }}
            className="fixed bottom-24 right-3 md:bottom-8 md:right-8 z-[9998] pointer-events-none flex items-end gap-2"
          >
            {/* Smoothly Animated Speech Bubble */}
            <motion.div
              initial={{ scale: 0.75, opacity: 0, y: 8 }}
              animate={{
                scale: [1, 1.03, 1],
                opacity: 1,
                y: [0, -3, 0],
              }}
              transition={{
                opacity: { delay: 0.35, duration: 0.35 },
                scale: { delay: 0.5, duration: 2.6, repeat: Infinity, ease: "easeInOut" },
                y: { delay: 0.5, duration: 2.6, repeat: Infinity, ease: "easeInOut" },
              }}
              className="mb-6 px-3.5 py-2 rounded-2xl rounded-br-sm bg-white text-[#050505] border border-rose-200 shadow-[0_8px_24px_rgba(0,0,0,0.2)] font-display text-xs font-medium tracking-tight whitespace-nowrap"
            >
              <span>Meet our team!</span>
            </motion.div>

            {/* Kawaii Companion Cat SVG */}
            <motion.div
              animate={{ y: [0, -4, 0], rotate: [0, -2, 2, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              className="w-14 h-14"
            >
              <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full overflow-visible drop-shadow-sm">
                <motion.path
                  d="M 44 50 C 53 50, 58 44, 56 37 C 55 34, 51 35, 51 39"
                  fill="#ffe4e6"
                  stroke="#18181b"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  style={{ transformOrigin: "44px 50px" }}
                  animate={{ rotate: [-6, 10, -6] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                />
                <path
                  d="M 16 23 L 14 10 L 25 16 C 29 14.5, 35 14.5, 39 16 L 50 10 L 48 23 C 52 27, 51 35, 45 38 C 47 42, 47 48, 44 52 C 43 54.5, 39 54.5, 38 52 L 26 52 C 25 54.5, 21 54.5, 20 52 C 17 48, 17 42, 19 38 C 13 35, 12 27, 16 23 Z"
                  fill="#ffe4e6"
                  stroke="#18181b"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                <polygon points="16.5,20 15.8,13 22.5,17" fill="#fda4af" />
                <polygon points="47.5,20 48.2,13 41.5,17" fill="#fda4af" />
                <circle cx="24.5" cy="27.5" r="2.5" fill="#18181b" />
                <circle cx="25.3" cy="26.6" r="0.9" fill="#ffffff" />
                <circle cx="39.5" cy="27.5" r="2.5" fill="#18181b" />
                <circle cx="40.3" cy="26.6" r="0.9" fill="#ffffff" />
                <ellipse cx="19.5" cy="31.5" rx="2.4" ry="1.3" fill="#fda4af" opacity="0.85" />
                <ellipse cx="44.5" cy="31.5" rx="2.4" ry="1.3" fill="#fda4af" opacity="0.85" />
                <polygon points="30.5,29.2 33.5,29.2 32,31" fill="#fb7185" />
                <path d="M 28.5 31.5 Q 30.2 33.5 32 31.5 Q 33.8 33.5 35.5 31.5" stroke="#18181b" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <path d="M 10 27.5 L 15.5 28.5 M 10 31 L 15.5 31" stroke="#18181b" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
                <path d="M 54 27.5 L 48.5 28.5 M 54 31 L 48.5 31" stroke="#18181b" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
                <motion.path
                  d="M 18 39 C 12 36, 10 29, 15 28 C 18 27, 20 31, 19 36"
                  fill="#ffe4e6"
                  stroke="#18181b"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ transformOrigin: "18px 39px" }}
                  animate={{ rotate: [-10, 14, -10] }}
                  transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
                />
              </svg>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </>
  )
}