"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Layers } from "lucide-react";
import HowItWorks, { Step } from "@/components/ui/how-it-works";

const DEVELOPMENT_STEPS: Step[] = [
  {
    title: "Idea & Planning",
    description:
      "We talk through your vision, define your key goals, and map out a simple, clear roadmap for your product.",
    colorTheme: "orange",
  },
  {
    title: "Design & Prototype",
    description:
      "We craft sleek, user-friendly UI designs so you can see and interact with your app before we build it.",
    colorTheme: "blue",
  },
  {
    title: "Build & Code",
    description:
      "We build your app with fast, modern technologies, keeping the codebase clean, scalable, and easy to maintain.",
    colorTheme: "purple",
  },
  {
    title: "Test & Launch",
    description:
      "We test every detail to make sure everything is smooth, secure, and bug-free before bringing it live.",
    colorTheme: "orange",
  },
  {
    title: "Support & Grow",
    description:
      "We stay by your side post-launch to help you add new features, optimize performance, and keep scaling.",
    colorTheme: "blue",
  },
];

export function DevelopmentProcessSection() {
  return (
    <section id="process" className="relative py-20 sm:py-28 bg-background overflow-hidden border-t border-border/40">
      {/* Background Lighting Glow */}
      <div className="pointer-events-none absolute inset-0 select-none opacity-30 dark:opacity-15">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-primary/20 blur-[160px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary uppercase tracking-widest mb-4 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5" />
            OUR PROCESS
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            How We Work With You
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground"
          >
            A simple, transparent 5-step journey to turn your ideas into a polished, high-performing digital product.
          </motion.p>
        </div>

        {/* How It Works Step Flow Canvas */}
        <div className="w-full">
          <HowItWorks features={DEVELOPMENT_STEPS} className="bg-transparent dark:bg-transparent py-4 sm:py-8" />
        </div>

      </div>
    </section>
  );
}

export default DevelopmentProcessSection;
