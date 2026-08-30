'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Zap, ShieldCheck, Code2, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const pillars = [
  {
    icon: Cpu,
    title: "Scalable Backend Systems",
    description: "We engineer distributed, low-latency microservices built to process high transaction volumes seamlessly. Your core infrastructure stays resilient, fault-tolerant, and ready for exponential user growth.",
    tag: "High Throughput",
    gradient: "from-blue-500/10 via-cyan-500/5 to-transparent",
    accent: "text-blue-500 dark:text-cyan-400",
    border: "border-blue-500/20 dark:border-cyan-500/20"
  },
  {
    icon: Zap,
    title: "Rapid Agile Delivery",
    description: "Our automated CI/CD workflows and modular codebases accelerate feature time-to-market by up to 40%. Ship production-ready code continuously with zero-downtime deployments.",
    tag: "40% Acceleration",
    gradient: "from-amber-500/10 via-orange-500/5 to-transparent",
    accent: "text-amber-500 dark:text-amber-400",
    border: "border-amber-500/20 dark:border-amber-500/20"
  },
  {
    icon: ShieldCheck,
    title: "Zero-Trust Security",
    description: "We integrate end-to-end encryption, strict RBAC controls, and SOC2/GDPR compliance standards into every layer of your application. Safeguard proprietary assets without compromising engineering speed.",
    tag: "Bank-Grade Protection",
    gradient: "from-emerald-500/10 via-teal-500/5 to-transparent",
    accent: "text-emerald-500 dark:text-emerald-400",
    border: "border-emerald-500/20 dark:border-emerald-500/20"
  },
  {
    icon: Code2,
    title: "Dedicated Senior Squads",
    description: "Work directly with senior full-stack architects who align technical execution with your commercial goals. Gain transparent sprint reporting, clean codebases, and zero legacy engineering debt.",
    tag: "Zero Tech Debt",
    gradient: "from-purple-500/10 via-indigo-500/5 to-transparent",
    accent: "text-purple-500 dark:text-purple-400",
    border: "border-purple-500/20 dark:border-purple-500/20"
  }
];

const metrics = [
  { value: "99.99%", label: "System Reliability & Uptime", detail: "High-availability cloud architecture" },
  { value: "40%", label: "Faster Time-to-Market", detail: "Automated CI/CD release pipelines" },
  { value: "100+", label: "Platforms Delivered", detail: "Fintech, SaaS & Enterprise scale" },
  { value: "< 120ms", label: "Avg API Response Latency", detail: "Optimized distributed backends" }
];

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="relative py-24 sm:py-32 bg-background overflow-hidden">
      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-primary/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[300px] bg-blue-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        
        {/* 1. SECTION HEADER */}
        <div className="mx-auto max-w-3xl text-center mb-16 sm:mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary uppercase tracking-widest mb-6 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5" />
            THE DEVSPIRETECH ADVANTAGE
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Enterprise-Grade Architecture Built for Rapid Business Scale
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-lg leading-relaxed text-muted-foreground"
          >
            We bridge the gap between complex technical execution and strategic business growth. 
            From cloud-native microservices to high-converting applications, we engineer resilient 
            software systems designed to perform under enterprise loads.
          </motion.p>
        </div>

        {/* 2. FEATURE PILLARS GRID (4-COLUMNS / 2x2) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-20">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className={`relative flex flex-col justify-between rounded-3xl p-8 border bg-card/60 backdrop-blur-xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:border-primary/40 group overflow-hidden ${pillar.border}`}
              >
                {/* Soft Interior Gradient Glow */}
                <div className={`absolute inset-0 bg-gradient-to-b ${pillar.gradient} opacity-50 group-hover:opacity-100 transition-opacity pointer-events-none`} />

                <div className="relative z-10">
                  {/* Icon & Tag */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center ${pillar.accent} group-hover:scale-110 transition-transform duration-300 shadow-inner`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/80 bg-muted/50 px-2.5 py-1 rounded-full border border-border/50">
                      {pillar.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold tracking-tight text-foreground mb-3 group-hover:text-primary transition-colors">
                    {pillar.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm leading-relaxed text-muted-foreground/90 font-normal">
                    {pillar.description}
                  </p>
                </div>

                {/* Bottom Card Micro-Detail */}
                <div className="relative z-10 pt-6 mt-6 border-t border-border/40 flex items-center gap-2 text-xs font-medium text-foreground/80">
                  <CheckCircle2 className={`w-4 h-4 ${pillar.accent}`} />
                  <span>Production Ready</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 3. KEY METRICS / STATS ROW */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-border/60 bg-card/40 backdrop-blur-xl p-8 lg:p-10 mb-20 shadow-xl"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-border/40">
            {metrics.map((metric, idx) => (
              <div key={idx} className={`flex flex-col items-center text-center ${idx !== 0 ? 'pt-6 sm:pt-0' : ''}`}>
                <div className="text-4xl lg:text-5xl font-black tracking-tight bg-gradient-to-r from-primary via-blue-500 to-cyan-400 bg-clip-text text-transparent mb-2">
                  {metric.value}
                </div>
                <div className="text-sm font-bold text-foreground mb-1">
                  {metric.label}
                </div>
                <div className="text-xs text-muted-foreground max-w-[180px]">
                  {metric.detail}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 4. MICRO-CTA BANNER */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl border border-primary/30 bg-gradient-to-r from-primary/10 via-background to-blue-500/10 p-8 sm:p-12 text-center lg:text-left flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl overflow-hidden"
        >
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-primary/20 blur-3xl pointer-events-none rounded-full" />
          
          <div className="relative z-10 max-w-2xl">
            <h4 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-2">
              Ready to replace technical debt with high-throughput software?
            </h4>
            <p className="text-sm sm:text-base text-muted-foreground">
              Partner with DevSpireTech to engineer your next scalable web, mobile, or cloud infrastructure project.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto font-semibold px-7 shadow-lg hover:shadow-primary/25 transition-all group">
              Schedule a Technical Discovery Call
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default WhyChooseUsSection;
