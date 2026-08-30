'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Code2, Globe, Smartphone, Database, Cpu, Layout, CheckCircle2, Layers } from 'lucide-react';
import SocialCards, { CardItem } from '@/components/ui/card-fan-carousel';
import { ButtonWithIcon } from '@/components/ui/button-with-icon';

interface ServiceDetail extends CardItem {
  id: string;
  number: string;
  icon: React.ElementType;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  features: string[];
  techStack: string[];
}

const SERVICES_DATA: ServiceDetail[] = [
  {
    id: 'custom-software',
    number: '01',
    icon: Code2,
    imgUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&fit=crop',
    alt: 'Custom Software Development',
    title: 'Custom Software Development',
    subtitle: 'Tailored Enterprise Solutions',
    description: 'We build scalable, secure, and mission-critical software tailored to your specific operational workflows. Eliminate off-the-shelf constraints with custom architecture.',
    badge: 'Enterprise Architecture',
    features: ['Microservices', 'High Throughput APIs', 'Zero Tech Debt'],
    techStack: ['Node.js', 'TypeScript', 'SQL Server', 'Docker'],
  },
  {
    id: 'web-development',
    number: '02',
    icon: Globe,
    imgUrl: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&fit=crop',
    alt: 'Web & Web App Development',
    title: 'Web & Web App Development',
    subtitle: 'High-Performance Web Platforms',
    description: 'Modern, responsive, and blazing-fast web applications built using Next.js 14 and React. Optimized for maximum conversion, SEO dominance, and sub-second page loads.',
    badge: 'Next.js & React',
    features: ['Sub-second Loads', 'SEO Dominance', 'SSR & Edge Specs'],
    techStack: ['Next.js 14', 'React', 'Tailwind CSS', 'Vercel'],
  },
  {
    id: 'mobile-app',
    number: '03',
    icon: Smartphone,
    imgUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&fit=crop',
    alt: 'Mobile App Development',
    title: 'Mobile App Development',
    subtitle: 'iOS & Android Native Performance',
    description: 'Intuitive mobile applications crafted for seamless user experiences across iOS and Android. High-speed fluid animations, offline sync, and secure payment integrations.',
    badge: 'iOS & Android',
    features: ['Cross-Platform', 'Biometric Auth', 'Offline-First Engine'],
    techStack: ['Flutter', 'React Native', 'Swift', 'Kotlin'],
  },
  {
    id: 'erp-cloud',
    number: '04',
    icon: Database,
    imgUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&fit=crop',
    alt: 'ERP & Business Systems',
    title: 'ERP & Business Automation',
    subtitle: 'End-to-End Operational Control',
    description: 'Consolidate inventory, finances, supply chain, and CRM into one centralized, intelligent ERP platform designed for automated reporting and real-time business visibility.',
    badge: 'Cloud Automation',
    features: ['Real-Time Analytics', 'Automated Workflows', 'RBAC Security'],
    techStack: ['Python', 'Django', 'SQL Server', 'Redis'],
  },
  {
    id: 'ai-ml',
    number: '05',
    icon: Cpu,
    imgUrl: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&fit=crop',
    alt: 'AI & Intelligent Solutions',
    title: 'AI & Intelligent Automation',
    subtitle: 'Next-Gen Machine Intelligence',
    description: 'Embed LLMs, predictive analytics, and automated decision workflows directly into your enterprise stack to double productivity and reduce operational overhead.',
    badge: 'LLM & Machine Learning',
    features: ['Custom AI Agents', 'Predictive Models', 'Natural Language Proc.'],
    techStack: ['OpenAI API', 'PyTorch', 'FastAPI', 'LangChain'],
  },
  {
    id: 'ui-ux',
    number: '06',
    icon: Layout,
    imgUrl: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&fit=crop',
    alt: 'UI/UX & Product Design',
    title: 'UI/UX & Product Design',
    subtitle: 'Human-Centered Digital Interfaces',
    description: 'Transform complex user workflows into beautiful, intuitive interfaces. We build design systems that enhance user engagement and drive high product adoption.',
    badge: 'Design Systems',
    features: ['Pixel-Perfect UX', 'Micro-Animations', 'User Research'],
    techStack: ['Figma', 'Framer', 'Design Tokens', 'Storybook'],
  },
  {
    id: 'devops-cloud',
    number: '07',
    icon: Layers,
    imgUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&fit=crop',
    alt: 'DevOps & Infrastructure',
    title: 'DevOps & Cloud Security',
    subtitle: 'Automated Continuous Deployment',
    description: 'Automate deployment pipelines, enforce zero-downtime releases, and harden cloud infrastructure with bank-grade security and auto-scaling capabilities.',
    badge: 'Zero-Downtime Deployment',
    features: ['99.99% Uptime SLA', 'Automated CI/CD', 'SOC2 Compliant'],
    techStack: ['AWS', 'Kubernetes', 'Terraform', 'GitHub Actions'],
  },
];

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const activeService = SERVICES_DATA[activeIndex] || SERVICES_DATA[0];
  const IconComponent = activeService.icon;
  const lastWheelTime = React.useRef(0);

  const handleSectionWheel = (e: React.WheelEvent<HTMLElement>) => {
    if (Math.abs(e.deltaY) > 8 || Math.abs(e.deltaX) > 8) {
      const now = Date.now();
      if (now - lastWheelTime.current > 180) {
        lastWheelTime.current = now;
        if (e.deltaY > 0 || e.deltaX > 0) {
          setActiveIndex((prev) => (prev + 1) % SERVICES_DATA.length);
        } else {
          setActiveIndex((prev) => (prev - 1 + SERVICES_DATA.length) % SERVICES_DATA.length);
        }
      }
    }
  };

  return (
    <section
      id="services"
      onWheel={handleSectionWheel}
      className="relative py-10 sm:py-14 bg-background overflow-hidden border-t border-border/40 min-h-screen flex flex-col justify-center select-none"
    >
      {/* Netlify Cyan Glow Backdrop */}
      <div className="pointer-events-none absolute inset-0 select-none opacity-25 dark:opacity-15">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-primary/20 blur-[150px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10 w-full">
        
        {/* 1. SECTION HEADER (COMPACT) */}
        <div className="mx-auto max-w-2xl text-center mb-3 sm:mb-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-[11px] font-semibold text-primary uppercase tracking-widest mb-2 backdrop-blur-md"
          >
            <Sparkles className="w-3 h-3" />
            WHAT WE DO
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-balance text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
          >
            Technology That Turns Ideas Into Impact
          </motion.h2>
        </div>

        {/* 2. GSAP CARD FAN CAROUSEL WITH WHEEL & ACTIVE INDEX CONTROL */}
        <div className="w-full mb-3">
          <SocialCards
            cards={SERVICES_DATA}
            activeIndex={activeIndex}
            onActiveCardChange={(index) => setActiveIndex(index)}
          />
        </div>

        {/* 3. DYNAMIC ACTIVE SERVICE DETAILS DISPLAY (COMPACT CARD BELOW CAROUSEL) */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="rounded-2xl border border-primary/30 bg-card/90 backdrop-blur-xl p-4 sm:p-5 shadow-xl relative overflow-hidden"
            >
              {/* Cyan Top Accent Bar */}
              <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent" />

              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                
                {/* Left Side: Number, Title & Description */}
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl sm:text-2xl font-black font-mono text-primary/50">
                      {activeService.number}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20 px-2.5 py-0.5 rounded-full">
                      {activeService.badge}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                      {activeService.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
                    {activeService.description}
                  </p>

                  {/* Feature Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {activeService.features.map((feat, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1 text-[11px] font-medium text-foreground/90 bg-muted/60 px-2.5 py-0.5 rounded-md border border-border/40">
                        <CheckCircle2 className="w-3 h-3 text-primary" />
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Side: Stack & CTA */}
                <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-3 shrink-0 w-full md:w-auto border-t md:border-t-0 md:border-l border-border/40 pt-3 md:pt-0 md:pl-5">
                  <div className="md:text-right">
                    <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground mb-1">
                      Tech Stack
                    </span>
                    <div className="flex flex-wrap md:justify-end gap-1 max-w-[200px]">
                      {activeService.techStack.map((tech, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-background border border-border/60 text-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <ButtonWithIcon
                    onClick={() => {
                      const el = document.getElementById('contact');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                      else window.location.href = '#contact';
                    }}
                  >
                    Explore Service
                  </ButtonWithIcon>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}

export default ServicesSection;
