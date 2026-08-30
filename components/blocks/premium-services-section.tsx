'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Globe,
  Smartphone,
  LayoutDashboard,
  Palette,
  Brain,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  icon: React.ElementType;
  description: string;
  badge: string;
  capabilities: string[];
  technologies: string[];
  gradient: string;
  borderAccent: string;
  iconColor: string;
}

const servicesData: ServiceItem[] = [
  {
    id: 'custom-software',
    number: '01',
    title: 'Custom Software Development',
    icon: Code2,
    badge: 'Featured Capability',
    description:
      'Build scalable, secure and business-focused software tailored to specific operational needs.',
    capabilities: [
      'Enterprise Applications',
      'API Development & Integration',
      'High-Throughput Database Architecture',
      'Multi-Cloud Infrastructure Solutions',
    ],
    technologies: ['.NET 8', 'React', 'SQL Server', 'Azure', 'Microservices'],
    gradient: 'from-blue-500/10 via-cyan-500/5 to-transparent',
    borderAccent: 'border-blue-500/30 dark:border-cyan-500/30',
    iconColor: 'text-blue-500 dark:text-cyan-400',
  },
  {
    id: 'web-development',
    number: '02',
    title: 'Web Development',
    icon: Globe,
    badge: 'High Performance',
    description:
      'Modern, responsive and high-performance websites and web applications built for exceptional user experiences.',
    capabilities: [
      'Single Page Applications (SPAs)',
      'Progressive Web Apps (PWAs)',
      'E-Commerce & Client Portals',
      'Headless CMS Architectures',
    ],
    technologies: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Node.js', 'GraphQL'],
    gradient: 'from-cyan-500/10 via-teal-500/5 to-transparent',
    borderAccent: 'border-cyan-500/30 dark:border-teal-500/30',
    iconColor: 'text-cyan-500 dark:text-teal-400',
  },
  {
    id: 'mobile-app',
    number: '03',
    title: 'Mobile App Development',
    icon: Smartphone,
    badge: 'iOS & Android',
    description:
      'Intuitive Android and iOS applications designed to deliver seamless experiences across devices.',
    capabilities: [
      'Cross-Platform Mobile Apps',
      'Native iOS & Android Engineering',
      'Offline Data Synchronization',
      'Biometric & Hardware Integration',
    ],
    technologies: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Firebase'],
    gradient: 'from-purple-500/10 via-indigo-500/5 to-transparent',
    borderAccent: 'border-purple-500/30 dark:border-indigo-500/30',
    iconColor: 'text-purple-500 dark:text-indigo-400',
  },
  {
    id: 'erp-business',
    number: '04',
    title: 'ERP & Business Solutions',
    icon: LayoutDashboard,
    badge: 'Operations',
    description:
      'Powerful ERP, POS, HRMS, inventory and business management solutions that simplify operations.',
    capabilities: [
      'Enterprise Resource Planning (ERP)',
      'Automated Inventory & POS',
      'HRMS & Payroll Automation',
      'Real-Time Analytics Dashboards',
    ],
    technologies: ['C# / .NET', 'SQL Server', 'Docker', 'Redis', 'Kubernetes'],
    gradient: 'from-amber-500/10 via-orange-500/5 to-transparent',
    borderAccent: 'border-amber-500/30 dark:border-orange-500/30',
    iconColor: 'text-amber-500 dark:text-amber-400',
  },
  {
    id: 'ui-ux-design',
    number: '05',
    title: 'UI/UX Design',
    icon: Palette,
    badge: 'Conversion Focused',
    description:
      'Human-centered interfaces that combine usability, aesthetics and conversion-focused experiences.',
    capabilities: [
      'Product Strategy & Research',
      'Interactive Wireframing & UX',
      'Scalable Design Systems',
      'Usability & A/B Testing',
    ],
    technologies: ['Figma', 'Design Systems', 'Prototyping', 'User Research'],
    gradient: 'from-pink-500/10 via-rose-500/5 to-transparent',
    borderAccent: 'border-pink-500/30 dark:border-rose-500/30',
    iconColor: 'text-pink-500 dark:text-rose-400',
  },
  {
    id: 'ai-intelligent',
    number: '06',
    title: 'AI & Intelligent Solutions',
    icon: Brain,
    badge: 'Next-Gen AI',
    description:
      'AI-powered automation, intelligent analytics and smart solutions that help businesses work smarter.',
    capabilities: [
      'Enterprise LLM & RAG Engines',
      'Document Intelligence Automation',
      'Predictive Machine Learning Models',
      'AI Agent & Workflow Integration',
    ],
    technologies: ['PyTorch', 'LangChain', 'FastAPI', 'OpenAI API', 'Vector DBs'],
    gradient: 'from-emerald-500/10 via-teal-500/5 to-transparent',
    borderAccent: 'border-emerald-500/30 dark:border-emerald-500/30',
    iconColor: 'text-emerald-500 dark:text-emerald-400',
  },
];

export function PremiumServicesSection() {
  const [activeServiceId, setActiveServiceId] = React.useState<string>(servicesData[0].id);

  const activeService = React.useMemo(() => {
    return servicesData.find((s) => s.id === activeServiceId) || servicesData[0];
  }, [activeServiceId]);

  return (
    <section id="capabilities" className="relative py-24 sm:py-32 bg-background overflow-hidden">
      {/* Background Decorative Mesh & Radial Lighting */}
      <div className="pointer-events-none absolute inset-0 select-none opacity-40 dark:opacity-20">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-primary/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-20 right-10 w-[500px] h-[300px] bg-blue-500/10 blur-[140px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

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
            WHAT WE DO
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Technology That Turns Ideas Into Impact
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-lg leading-relaxed text-muted-foreground"
          >
            From strategy and design to development and deployment, we build scalable digital solutions that help businesses grow.
          </motion.p>
        </div>

        {/* 2. SERVICES GRID (6 Cards: 3 Col Desktop, 2 Col Tablet, 1 Col Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {servicesData.map((service, idx) => {
            const Icon = service.icon;
            const isSelected = service.id === activeServiceId;
            const isFeatured = idx === 0;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                onClick={() => setActiveServiceId(service.id)}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className={`group relative flex flex-col justify-between rounded-3xl p-8 border cursor-pointer transition-all duration-300 backdrop-blur-xl shadow-lg hover:shadow-2xl overflow-hidden ${
                  isSelected
                    ? `bg-card border-primary/50 ring-2 ring-primary/20`
                    : `bg-card/60 ${service.borderAccent} hover:border-primary/40`
                } ${isFeatured ? 'lg:col-span-1' : ''}`}
              >
                {/* Interior Gradient Glow */}
                <div
                  className={`absolute inset-0 bg-gradient-to-b ${service.gradient} opacity-40 group-hover:opacity-100 transition-opacity pointer-events-none`}
                />

                <div className="relative z-10">
                  {/* Top Bar: Number & Icon */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono text-2xl font-black text-muted-foreground/40 group-hover:text-primary transition-colors">
                      {service.number}
                    </span>

                    <div
                      className={`w-12 h-12 rounded-2xl bg-muted/60 flex items-center justify-center ${service.iconColor} group-hover:scale-110 group-hover:bg-primary/10 transition-all duration-300 shadow-inner`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Service Title */}
                  <h3 className="text-xl font-bold tracking-tight text-foreground mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-sm leading-relaxed text-muted-foreground font-normal">
                    {service.description}
                  </p>
                </div>

                {/* Card Action Link */}
                <div className="relative z-10 pt-6 mt-6 border-t border-border/40 flex items-center justify-between">
                  <span className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors inline-flex items-center gap-1">
                    Explore Service
                  </span>

                  <div className="w-8 h-8 rounded-full border border-border/60 bg-muted/30 flex items-center justify-center text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300">
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 4. FEATURED SERVICE EXPANSION DETAIL PANEL */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl border border-primary/30 bg-card/80 backdrop-blur-2xl p-8 sm:p-10 shadow-2xl mb-20 overflow-hidden relative"
          >
            <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-primary/10 blur-3xl pointer-events-none rounded-full" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
              
              {/* Left Column: Title & Detailed Overview */}
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary uppercase tracking-widest mb-4">
                  <Zap className="w-3.5 h-3.5" />
                  {activeService.badge}
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-4">
                  {activeService.title}
                </h3>

                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6">
                  {activeService.description} Our senior architects deliver enterprise-grade execution with zero technical debt and high architectural rigor.
                </p>

                <Button className="gap-2 font-semibold shadow-lg hover:shadow-primary/20" asChild>
                  <a href="#contact">
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </Button>
              </div>

              {/* Right Column: Capabilities & Technologies */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 lg:pt-0 lg:border-l lg:border-border/40 lg:pl-8">
                
                {/* Capabilities */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-muted-foreground font-semibold mb-4">
                    Core Capabilities
                  </h4>
                  <ul className="space-y-3">
                    {activeService.capabilities.map((cap, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-foreground">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-muted-foreground font-semibold mb-4">
                    Technologies & Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeService.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="rounded-xl border border-border/80 bg-muted/50 px-3 py-1.5 text-xs font-mono font-medium text-foreground/90 shadow-2xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </motion.div>
        </AnimatePresence>

        {/* 5. BOTTOM CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl border border-primary/30 bg-gradient-to-r from-primary/10 via-card/80 to-blue-500/10 p-8 sm:p-12 text-center lg:text-left flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl overflow-hidden backdrop-blur-xl"
        >
          <div className="absolute -left-10 -top-10 w-64 h-64 bg-primary/20 blur-3xl pointer-events-none rounded-full" />
          
          <div className="relative z-10 max-w-2xl">
            <h4 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-2">
              Have a project in mind?
            </h4>
            <p className="text-sm sm:text-base text-muted-foreground">
              Let's turn your idea into a powerful digital solution.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto font-semibold px-7 shadow-lg hover:shadow-primary/25 transition-all group" asChild>
              <a href="#contact">
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>

            <Button variant="outline" size="lg" className="w-full sm:w-auto font-semibold px-6 border-border/80" asChild>
              <a href="#capabilities">View Our Work</a>
            </Button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default PremiumServicesSection;
