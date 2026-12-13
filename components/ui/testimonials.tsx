"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Riddhiman Das",
    role: "Core Member",
    avatar: "",
    initials: "RD",
    quote:
      "Coding Junction transformed my approach to problem-solving. The mentorship and collaborative environment pushed me to build projects I never thought possible.",
    rating: 5,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    name: "Aritra Mondal",
    role: "Web Lead",
    avatar: "",
    initials: "AM",
    quote:
      "The web development workshops here are top-notch. I went from knowing basic HTML to building full-stack apps in just a few months.",
    rating: 5,
    gradient: "from-indigo-500 to-violet-500",
  },
  {
    name: "Sneha Roy",
    role: "AI/ML Lead",
    avatar: "",
    initials: "SR",
    quote:
      "Being part of the AI/ML domain opened doors to research opportunities I didn't even know existed. Best coding community at UIT!",
    rating: 5,
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    name: "Rahul Sharma",
    role: "App Developer",
    avatar: "",
    initials: "RS",
    quote:
      "The hackathons organized by Coding Junction are incredibly well-managed. I've won two competitions and made lifelong friends here.",
    rating: 5,
    gradient: "from-amber-500 to-orange-500",
  },
  {
    name: "Priya Chatterjee",
    role: "DSA Enthusiast",
    avatar: "",
    initials: "PC",
    quote:
      "The DSA sessions and competitive programming meetups helped me crack my dream internship. Forever grateful to this community.",
    rating: 4,
    gradient: "from-rose-500 to-pink-500",
  },
  {
    name: "Sourav Banerjee",
    role: "Open Source Contributor",
    avatar: "",
    initials: "SB",
    quote:
      "Coding Junction introduced me to open source. The guidance from seniors and the culture of knowledge-sharing is truly unmatched.",
    rating: 5,
    gradient: "from-violet-500 to-purple-500",
  },
];

function Testimonials() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [totalSlides, setTotalSlides] = useState(0);

  useEffect(() => {
    if (!api) return;

    setTotalSlides(api.scrollSnapList().length);

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };
    api.on("select", onSelect);

    const interval = setInterval(() => {
      if (api.selectedScrollSnap() + 1 === api.scrollSnapList().length) {
        api.scrollTo(0);
      } else {
        api.scrollNext();
      }
    }, 5000);

    return () => {
      clearInterval(interval);
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <section className="w-full py-20 md:py-28 px-4 sm:px-8 md:px-6 lg:px-8 overflow-hidden bg-background dark:bg-[#030303]">
      <div className="container mx-auto">
        <div className="flex flex-col gap-12">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
            className="text-center"
          >
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-300/80 mb-3">
              05 // Testimonials
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-foreground dark:text-white">
              What Our{" "}
              <span className="font-editorial italic font-normal bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-foreground to-rose-500 dark:from-indigo-300 dark:via-white dark:to-rose-300">
                Coders Say
              </span>
            </h2>
            <p className="mt-4 text-sm md:text-base text-muted-foreground dark:text-white/60 max-w-lg mx-auto">
              Hear from the members who&apos;ve grown, built, and thrived as
              part of Coding Junction.
            </p>
          </motion.div>

          {/* Carousel */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Carousel
              setApi={setApi}
              opts={{ align: "start", loop: true }}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {testimonials.map((testimonial, index) => (
                  <CarouselItem
                    className="pl-4 md:basis-1/2 lg:basis-1/3"
                    key={index}
                  >
                    <div className="group relative h-full rounded-2xl border border-black/10 dark:border-white/10 hover:border-indigo-400/40 dark:hover:border-indigo-300/30 bg-card dark:bg-[#0a0a0a] p-6 md:p-7 flex flex-col justify-between transition-colors duration-300">
                        {/* Quote icon */}
                        <Quote className="h-7 w-7 text-foreground/15 dark:text-white/20 mb-4 rotate-180" />

                        {/* Stars */}
                        <div className="flex gap-1 mb-4">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3.5 w-3.5 ${
                                i < testimonial.rating
                                  ? "fill-foreground text-foreground dark:fill-white dark:text-white"
                                  : "fill-foreground/10 text-foreground/10 dark:fill-white/10 dark:text-white/10"
                              }`}
                            />
                          ))}
                        </div>

                        {/* Quote text */}
                        <p className="text-sm md:text-[15px] leading-relaxed text-muted-foreground dark:text-white/75 mb-6 flex-1">
                          &ldquo;{testimonial.quote}&rdquo;
                        </p>

                        {/* Divider */}
                        <div className="h-px w-full bg-black/10 dark:bg-white/10 mb-5" />

                        {/* Author */}
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full border border-black/15 dark:border-white/20 bg-black/[0.04] dark:bg-white/[0.06] flex items-center justify-center flex-shrink-0">
                            <span className="font-mono text-foreground dark:text-white text-xs font-semibold tracking-wide">
                              {testimonial.initials}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-foreground dark:text-white">
                              {testimonial.name}
                            </p>
                            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground dark:text-white/45">
                              {testimonial.role}
                            </p>
                          </div>
                        </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>

            {/* Dot indicators */}
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => api?.scrollTo(index)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    current === index
                      ? "w-8 bg-foreground dark:bg-white"
                      : "w-2 bg-black/20 hover:bg-black/40 dark:bg-white/20 dark:hover:bg-white/40"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export { Testimonials };
