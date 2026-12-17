"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { motion } from "motion/react";
import { Handshake, ExternalLink, Mail, Users } from "lucide-react";

interface Partner {
  id: number;
  name: string;
  logo: string;
  website: string;
  description?: string;
  status: 'current' | 'past';
}

const currentPartners: Partner[] = [
  // {
  //   id: 1,
  //   name: "DSU DEVHACK 2.0",
  //   logo: "/Assets/Logo/logoo 1.png",
  //   website: "https://www.dsudevhack2.tech",
  //   description: "DSU DEVHACK 2025 is a national-level hackathon taking place at DSU Harohalli, Bangalore, Karnataka. This event challenges participants to innovate in cutting-edge fields like AI, Machine Learning (ML), Internet of Things (IoT), Blockchain, Cybersecurity, and Cloud computing. The hackathon boasts a substantial prize pool, including a ₹2 lakh cash prize pool and an additional ₹10 lakh-plus worth of prizes.",
  //   status: 'current'
  // },
];

/* ─── Animated Hero (used in CommunityPartners/page.tsx) ─── */
export function CommunityPartnersHero() {
  return (
    <div className="relative overflow-hidden bg-[#030303]">
      <div className="container mx-auto px-4 md:px-6 pt-32 pb-16 md:pt-40 md:pb-24 relative">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-xs uppercase tracking-[0.25em] text-white/50 mb-4"
          >
            Collaborations // Network
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white mb-4"
          >
            Community{" "}
            <span className="font-editorial italic font-normal bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-white to-rose-300">
              Partners
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/60 text-base md:text-lg max-w-xl"
          >
            We collaborate with amazing organizations and communities to create meaningful impact in the tech ecosystem.
          </motion.p>
        </div>
      </div>
      <div className="h-px w-full bg-white/10" />
    </div>
  );
}

/* ─── Main Component ─── */
export default function CommunityPartnersClient({ isStandalonePage = false }: { isStandalonePage?: boolean }) {
  const handlePartnerClick = (website: string) => {
    window.open(website, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className={`w-full max-w-full overflow-hidden px-4 md:px-8 lg:px-16 xl:px-20 bg-background dark:bg-[#030303] ${isStandalonePage ? 'py-12 md:py-16' : 'py-20 md:py-28'}`}>
      {/* Section Header — only on landing page, hero handles it on standalone page */}
      {!isStandalonePage && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
          className="text-center mb-14 md:mb-16"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-300/80 mb-3">
            06 // Community Partners
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-foreground dark:text-white">
            Our Trusted{" "}
            <span className="font-editorial italic font-normal bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-foreground to-rose-500 dark:from-indigo-300 dark:via-white dark:to-rose-300">
              Partners
            </span>
          </h2>
          <p className="mt-4 text-sm md:text-base text-muted-foreground dark:text-white/60 max-w-lg mx-auto">
            We collaborate with amazing organizations and communities to create
            meaningful impact in the tech ecosystem.
          </p>
        </motion.div>
      )}

      {/* Partners */}
      <div className="max-w-3xl mx-auto space-y-16">
        {/* Current Partners */}
        <div>
          <div className="flex justify-center mb-8">
            {currentPartners.map((partner, index) => (
              <motion.div
                key={partner.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="w-full max-w-xl"
              >
                <Card
                  className="group relative cursor-pointer rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#0a0a0f] hover:border-blue-500/30 dark:hover:border-blue-500/30 transition-all duration-500 overflow-hidden"
                  onClick={() => handlePartnerClick(partner.website)}
                >
                  {/* Hover glow */}
                  <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-3xl" />

                  <CardContent className="p-8 md:p-10 text-center relative">
                    {/* Logo */}
                    <div className="mb-6 flex justify-center">
                      <div className="relative w-28 h-28 rounded-2xl overflow-hidden bg-white dark:bg-white/10 shadow-lg border border-black/5 dark:border-white/10 group-hover:scale-105 transition-transform duration-500">
                        <Image
                          src={partner.logo}
                          alt={`${partner.name} logo`}
                          fill
                          className="object-contain p-3"
                        />
                      </div>
                    </div>

                    {/* Name */}
                    <h4 className="text-2xl font-bold text-foreground dark:text-white mb-3">
                      {partner.name}
                    </h4>

                    {/* Description */}
                    {partner.description && (
                      <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-md mx-auto">
                        {partner.description}
                      </p>
                    )}

                    {/* CTA */}
                    <Button
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white border-0 px-6 py-2.5 font-semibold shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-all duration-300"
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePartnerClick(partner.website);
                      }}
                    >
                      Visit Website
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-black/10 dark:border-white/10 bg-card dark:bg-[#0a0a0a] p-8 md:p-10 text-center"
        >
          <div className="w-12 h-12 rounded-xl border border-black/10 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.04] flex items-center justify-center mx-auto mb-5">
            <Handshake className="h-5 w-5 text-foreground dark:text-white" />
          </div>
          <h3 className="font-display text-xl font-bold text-foreground dark:text-white mb-3">
            Interested in Partnering?
          </h3>
          <p className="text-sm text-muted-foreground dark:text-white/55 mb-6 max-w-md mx-auto">
            Join our growing network of community partners and help us build
            a stronger tech ecosystem together.
          </p>
          <Button
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white border-0 font-semibold shadow-lg shadow-emerald-500/20"
            onClick={() => window.open('mailto:partnerships@coding-junction.tech', '_blank')}
          >
            <Mail className="mr-2 h-4 w-4" />
            Become a Partner
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
