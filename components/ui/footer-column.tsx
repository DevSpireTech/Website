'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Globe,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const navCompany = [
  { text: 'Home', href: '/' },
  { text: 'About', href: '#about' },
  { text: 'Services', href: '#services' },
  { text: 'Products', href: '#products' },
  { text: 'Careers', href: '#careers', isHiring: true },
  { text: 'Contact', href: '#contact' },
];

const navServices = [
  { text: 'Web Development', href: '#services' },
  { text: 'Mobile Development', href: '#services' },
  { text: 'UI/UX Design', href: '#services' },
  { text: 'Cloud Solutions', href: '#services' },
  { text: 'AI & Automation', href: '#services' },
  { text: 'Enterprise Software', href: '#services' },
];

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'X (Twitter)', href: 'https://x.com' },
];

const legalLinks = [
  { text: 'Privacy Policy', href: '#privacy' },
  { text: 'Terms & Conditions', href: '#terms' },
  { text: 'Sitemap', href: '#sitemap' },
];

export function Footer4Col() {
  return (
    <footer className="relative w-full bg-background border-t border-border/40 overflow-hidden text-foreground pt-16 pb-12">
      
      {/* 2. DISTINCTIVE VISUAL ELEMENT: Architectural Digital Grid & Subtle Radial Glow */}
      <div className="pointer-events-none absolute inset-0 select-none opacity-[0.03] dark:opacity-[0.07] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-primary/10 blur-[150px] rounded-full" />
      
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* 1. STRONG BRAND STATEMENT & CTA */}
        <div className="pb-20 border-b border-border/40 flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground text-balance leading-tight">
              Have an idea worth building?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              Let's turn your vision into a scalable digital product.
            </p>
          </div>

          <Button
            size="lg"
            className="group relative inline-flex items-center gap-3 rounded-full bg-foreground text-background px-8 py-6 text-base font-semibold transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-xl hover:shadow-primary/20 shrink-0"
            asChild
          >
            <a href="#contact">
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </a>
          </Button>
        </div>

        {/* MAIN NAVIGATION & BRAND GRID */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">

          {/* 3. DEVSPIRETECH IDENTITY & SIGNATURE STATUS (4 Columns) */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-8">
            <div>
              <Link href="/" className="inline-block mb-4">
                <div className="flex items-center gap-3">
                  <img
                    src="/dark-logo.png"
                    alt="DevSpireTech Logo"
                    className="h-8 w-auto block dark:hidden"
                  />
                  <img
                    src="/light-logo.png"
                    alt="DevSpireTech Logo"
                    className="h-8 w-auto hidden dark:block"
                  />
                </div>
              </Link>

              <p className="text-sm font-medium text-foreground tracking-wide mt-2">
                DEV SPIRE TECH
              </p>
              
              <p className="text-sm italic text-muted-foreground mt-1">
                "Engineering ideas into reality."
              </p>

              <div className="mt-4 text-xs font-mono text-muted-foreground/80 flex items-center gap-2">
                <span>Based in Pakistan</span>
                <span>·</span>
                <span className="text-foreground/90 font-medium">Building for the World</span>
              </div>
            </div>

            {/* 7. SIGNATURE MICRO-INTERACTION (System Status) */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-border/60 bg-muted/30 px-3.5 py-1.5 text-xs font-mono text-muted-foreground w-fit shadow-xs backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="tracking-wider uppercase text-[11px] font-semibold text-foreground/90">
                ALL SYSTEMS OPERATIONAL
              </span>
            </div>
          </div>

          {/* 4. NAVIGATION: Company (2 Columns) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground font-semibold mb-6">
              Company
            </h3>
            <ul className="space-y-3 text-sm">
              {navCompany.map(({ text, href, isHiring }) => (
                <li key={text}>
                  <a
                    href={href}
                    className="group inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      {text}
                    </span>
                    {isHiring && (
                      <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-500 font-semibold border border-emerald-500/20">
                        Hiring
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. NAVIGATION: Services (3 Columns) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground font-semibold mb-6">
              Services
            </h3>
            <ul className="space-y-3 text-sm">
              {navServices.map(({ text, href }) => (
                <li key={text}>
                  <a
                    href={href}
                    className="group inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      {text}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 5. DISTINCTIVE SOCIAL & 6. GLOBAL PRESENCE (3 Columns) */}
          <div className="lg:col-span-3 flex flex-col justify-between space-y-8">
            {/* Social Links */}
            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground font-semibold mb-6">
                Connect
              </h3>
              <ul className="space-y-2.5 text-sm">
                {socialLinks.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 font-medium text-foreground/90 hover:text-primary transition-colors duration-200"
                    >
                      <span className="border-b border-transparent group-hover:border-primary transition-colors">
                        {label}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 text-muted-foreground group-hover:text-primary" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* 6. GLOBAL PRESENCE */}
            <div className="pt-4 border-t border-border/30">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                <Globe className="w-3.5 h-3.5 text-primary" />
                <span>Global Presence</span>
              </div>
              <p className="text-xs font-semibold text-foreground">PAKISTAN</p>
              <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                Building digital solutions for businesses worldwide.
              </p>
            </div>
          </div>

        </div>

        {/* 8. MINIMAL BOTTOM BAR */}
        <div className="pt-8 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p className="font-mono">
            &copy; {new Date().getFullYear()} <span className="font-semibold text-foreground">DevSpireTech</span>. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            {legalLinks.map(({ text, href }) => (
              <a
                key={text}
                href={href}
                className="hover:text-foreground transition-colors duration-200"
              >
                {text}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer4Col;
