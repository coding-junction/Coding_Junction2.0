"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { sanity } from "@/lib/sanity";
import { motion } from "motion/react";
import { CalendarDays, MapPin, ArrowRight, Sparkles, Ticket, Check, LogIn } from "lucide-react";
import { useUser } from "@clerk/nextjs";
import { registerForEvent, getRegisteredEventIds } from "@/lib/eventPass";

interface EventType {
  _id: string;
  title: string;
  date?: string;
  location?: string;
  description?: string;
  tag?: string;
  images?: { asset?: { _id?: string; url: string } }[];
  image?: {
    asset?: {
      url: string;
    };
  };
  registerLink?: string;
  passcode?: string;
}

const Event = () => {
  const router = useRouter();
  const { user, isSignedIn, isLoaded } = useUser();
  const [events, setEvents] = useState<EventType[]>([]);
  const [loading, setLoading] = useState(true);
  const [registeredIds, setRegisteredIds] = useState<string[]>([]);

  useEffect(() => {
    setRegisteredIds(getRegisteredEventIds(user));

    const handleSync = () => {
      setRegisteredIds(getRegisteredEventIds(user));
    };

    window.addEventListener("cj:event-registered", handleSync);
    window.addEventListener("storage", handleSync);
    return () => {
      window.removeEventListener("cj:event-registered", handleSync);
      window.removeEventListener("storage", handleSync);
    };
  }, [user]);

  // If a user clicked register while logged out, automatically redirect to dashboard once signed in
  useEffect(() => {
    if (isSignedIn && user) {
      try {
        const pendingEventId = sessionStorage.getItem("cj_pending_event_register");
        if (pendingEventId) {
          sessionStorage.removeItem("cj_pending_event_register");
          sessionStorage.removeItem("cj_pending_event_link");
          router.push(`/Dashboard?tab=events&registerEventId=${pendingEventId}`);
        }
      } catch {
        // Ignore session storage errors
      }
    }
  }, [isSignedIn, user, router]);

  const handleRegisterClick = (event: EventType) => {
    // Strictly require authentication before registering
    if (!isSignedIn || !user) {
      if (typeof window !== "undefined") {
        sessionStorage.setItem("cj_pending_event_register", event._id);
        if (event.registerLink) {
          sessionStorage.setItem("cj_pending_event_link", event.registerLink);
        }
      }
      router.push(`/sign-in?redirect_url=${encodeURIComponent(`/Dashboard?tab=events&registerEventId=${event._id}`)}`);
      return;
    }

    // Redirect to Dashboard with events tab and event ID
    router.push(`/Dashboard?tab=events&registerEventId=${event._id}`);
  };

  useEffect(() => {
    sanity
      .fetch(
        `*[_type in ["event", "post"]] | order(date asc) {
          _id,
          title,
          date,
          location,
          description,
          tag,
          passcode,
          images[]{ asset->{ _id, url } },
          image{ asset->{ url } },
          registerLink
        }`
      )
      .then((data: EventType[]) => {
        const startOfToday = new Date();
        startOfToday.setHours(0, 0, 0, 0);

        const futureEvents = (data || [])
          .filter((event) => {
            if (!event.date) return false;
            const eventDate = new Date(event.date);
            return !isNaN(eventDate.getTime()) && eventDate >= startOfToday;
          })
          .sort((a, b) => new Date(a.date!).getTime() - new Date(b.date!).getTime());

        setEvents(futureEvents);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Failed to fetch events from Sanity:", error);
        setEvents([]);
        setLoading(false);
      });
  }, []);

  return (
    <section className="w-full px-4 md:px-8 lg:px-16 xl:px-20 py-20 md:py-28 relative overflow-hidden bg-background dark:bg-[#030303]">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
        className="text-center mb-14 md:mb-16 relative z-10"
      >
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-300/80 mb-3">
          01 // What&apos;s Next
        </p>
        <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-foreground dark:text-white">
          Upcoming{" "}
          <span className="font-editorial italic font-normal bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-foreground to-rose-500 dark:from-indigo-300 dark:via-white dark:to-rose-300">
            Events
          </span>
        </h2>
        <p className="mt-4 text-sm md:text-base text-muted-foreground dark:text-white/60 max-w-lg mx-auto">
          Stay updated with our next big gathering. Unforgettable moments await.
        </p>
      </motion.div>

      <div className="flex flex-wrap gap-8 justify-center w-full relative z-10">
        {loading && (
          <div className="flex flex-col items-center gap-4 py-16">
            <div className="w-10 h-10 border-2 border-black/15 dark:border-white/20 border-t-foreground dark:border-t-white rounded-full animate-spin" />
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground dark:text-white/50">Loading events...</p>
          </div>
        )}
        {!loading && events.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 max-w-md border border-black/10 dark:border-white/10 rounded-3xl bg-card dark:bg-[#0a0a0a] px-8"
          >
            <div className="w-14 h-14 rounded-2xl border border-black/10 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.04] flex items-center justify-center mx-auto mb-5">
              <CalendarDays className="h-6 w-6 text-foreground/80 dark:text-white/80" />
            </div>
            <p className="font-display text-foreground dark:text-white font-semibold text-lg mb-2">No upcoming events</p>
            <p className="text-sm text-muted-foreground dark:text-white/55">Check back soon for new announcements and exciting events!</p>
          </motion.div>
        )}
        {events.map((event, index) => (
          <motion.div
            key={event._id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="w-full max-w-xl"
          >
            <div className="group rounded-3xl border border-black/10 dark:border-white/10 hover:border-indigo-400/40 dark:hover:border-indigo-300/30 bg-card dark:bg-[#0a0a0a] transition-colors duration-300 overflow-hidden">
              <div className="p-8 sm:p-10 flex flex-col items-center">
                {/* Event image */}
                {(() => {
                  const imgUrl = event.images?.[0]?.asset?.url || event.image?.asset?.url;
                  return imgUrl ? (
                    <div className="relative w-full max-w-sm rounded-xl overflow-hidden mb-6">
                      <Image
                        src={imgUrl}
                        alt={event.title}
                        height={340}
                        width={340}
                        className="object-cover rounded-xl w-full border border-black/5 dark:border-white/10 transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="w-full max-w-sm h-[200px] flex items-center justify-center bg-gray-100 dark:bg-white/5 rounded-xl mb-6 border border-border">
                      <CalendarDays className="h-10 w-10 text-muted-foreground" />
                    </div>
                  );
                })()}

                {/* Tag */}
                {event.tag && (
                  <span className="inline-flex items-center px-3.5 py-1 rounded-full font-mono text-[11px] uppercase tracking-[0.18em] border border-black/15 dark:border-white/15 bg-black/[0.04] dark:bg-white/[0.05] text-foreground/80 dark:text-white/80 mb-4">
                    {event.tag}
                  </span>
                )}

                {/* Title */}
                <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground dark:text-white mb-2 tracking-tight text-center">
                  {event.title}
                </h3>

                {/* Meta info */}
                {(event.date || event.location) && (
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    {event.date && (
                      <span className="flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {new Date(event.date).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    )}
                    {event.location && (
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {event.location}
                      </span>
                    )}
                  </div>
                )}

                {/* Description */}
                <p className="text-sm md:text-base text-muted-foreground mb-8 text-center leading-relaxed max-w-md">
                  {event.description}
                </p>

                {/* CTA */}
                {(() => {
                  const isRegistered = registeredIds.includes(event._id);

                  if (isRegistered) {
                    return (
                      <div className="flex flex-wrap items-center justify-center gap-3">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-black/10 dark:bg-white/10 text-foreground dark:text-white border border-black/20 dark:border-white/25">
                          <Check className="w-3.5 h-3.5" />
                          Registered
                        </span>
                        <button
                          onClick={() => router.push("/Dashboard")}
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold bg-foreground dark:bg-white text-background dark:text-[#050505] hover:opacity-90 transition-colors cursor-pointer"
                        >
                          <Ticket className="h-3.5 w-3.5" />
                          <span>View Digital Pass</span>
                        </button>
                        {event.registerLink && (
                          <a
                            href={event.registerLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-muted-foreground dark:text-white/60 hover:text-foreground dark:hover:text-white font-medium underline underline-offset-4"
                          >
                            External Form ↗
                          </a>
                        )}
                      </div>
                    );
                  }

                  if (isLoaded && !isSignedIn) {
                    return (
                      <div className="flex flex-col items-center gap-2">
                        <button
                          onClick={() => handleRegisterClick(event)}
                          className="group/btn inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-foreground dark:bg-white text-background dark:text-[#050505] font-semibold text-sm hover:opacity-90 transition-all duration-300 cursor-pointer active:scale-[0.98]"
                        >
                          <LogIn className="h-4 w-4" />
                          <span>Sign In to Register</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                        </button>
                        <span className="text-[11px] text-muted-foreground dark:text-white/45 font-mono">
                          Free sign-in required to issue admission pass
                        </span>
                      </div>
                    );
                  }

                  return (
                    <button
                      onClick={() => handleRegisterClick(event)}
                      className="group/btn inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-foreground dark:bg-white text-background dark:text-[#050505] font-semibold text-sm hover:opacity-90 transition-all duration-300 cursor-pointer active:scale-[0.98]"
                    >
                      <Ticket className="h-4 w-4" />
                      <span>Register for Event</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  );
                })()}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Event;
