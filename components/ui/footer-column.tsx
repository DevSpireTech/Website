'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ButtonWithIcon } from '@/components/ui/button-with-icon';

const navCompany = [
  { text: 'Home', href: '/' },
  { text: 'Services', href: '/#services' },
  { text: 'Process', href: '/#process' },
  { text: 'Why Choose Us', href: '/#why-us' },
  { text: 'Contact', href: '/#contact' },
];

const navServices = [
  { text: 'Web Development', href: '/#services' },
  { text: 'Mobile Development', href: '/#services' },
  { text: 'UI/UX & Product Design', href: '/#services' },
  { text: 'ERP & Business Systems', href: '/#services' },
  { text: 'AI & Automation', href: '/#services' },
  { text: 'Custom Software', href: '/#services' },
];

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/devspiretech' },
];

const legalLinks = [
  { text: 'Privacy Policy', href: '#privacy' },
  { text: 'Terms & Conditions', href: '#terms' },
];

export function Footer4Col() {
  return (
    <footer className="relative w-full bg-background border-t border-border/40 overflow-hidden text-foreground pt-8 pb-6">
      
      {/* Background Radial Glow */}
      <div className="pointer-events-none absolute inset-0 select-none opacity-[0.03] dark:opacity-[0.07] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-primary/10 blur-[120px] rounded-full" />
      
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* COMPACT TOP BANNER */}
        <div className="pb-6 border-b border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              Have an idea worth building?
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Let's turn your vision into a scalable digital product.
            </p>
          </div>

          <ButtonWithIcon
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
              else window.location.href = '#contact';
            }}
          >
            Start a Conversation
          </ButtonWithIcon>
        </div>

        {/* MAIN NAVIGATION & BRAND GRID */}
        <div className="py-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">

          {/* BRAND IDENTITY & STATUS (4 Columns) */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
            <div>
              <Link href="/" className="inline-block mb-3">
                <div className="flex items-center gap-2">
                  <img
                    src="/dark-logo.png"
                    alt="DevSpireTech Logo"
                    className="h-10 w-auto block dark:hidden"
                  />
                  <img
                    src="/light-logo.png"
                    alt="DevSpireTech Logo"
                    className="h-10 w-auto hidden dark:block"
                  />
                </div>
              </Link>
              
              <p className="text-xs italic text-muted-foreground mt-1">
                "Engineering ideas into reality."
              </p>
            </div>

            {/* System Status */}
            <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/30 px-3 py-1 text-[11px] font-mono text-muted-foreground w-fit">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="tracking-wider uppercase font-semibold text-foreground/90">
                ALL SYSTEMS OPERATIONAL
              </span>
            </div>
          </div>

          {/* NAVIGATION: Company (3 Columns) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground font-semibold mb-3">
              Company
            </h3>
            <ul className="space-y-2 text-xs">
              {navCompany.map(({ text, href }) => (
                <li key={text}>
                  <a
                    href={href}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* NAVIGATION: Services (3 Columns) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground font-semibold mb-3">
              Services
            </h3>
            <ul className="space-y-2 text-xs">
              {navServices.map(({ text, href }) => (
                <li key={text}>
                  <a
                    href={href}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* SOCIAL LINKS (2 Columns) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground font-semibold mb-3">
              Connect
            </h3>
            <ul className="space-y-2 text-xs">
              {socialLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors duration-200 font-medium"
                  >
                    <span>{label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="pt-4 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p className="font-mono text-[11px]">
            &copy; {new Date().getFullYear()} <span className="font-semibold text-foreground">DevSpireTech</span>. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-[11px]">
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
