'use client';

import * as React from 'react';
import Link from 'next/link';
import { Home, Briefcase, Sparkles, ShieldCheck, FileText, Menu, X } from 'lucide-react';
import { NavBar } from '@/components/ui/tubelight-navbar';
import { Logo, ThemeToggle } from '@/components/ui/hero-section-9';
import { Button } from '@/components/ui/button';

export function MainNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { name: 'Home', url: '/', icon: Home },
    { name: 'Services', url: '/#services', icon: Briefcase },
    { name: 'Capabilities', url: '/#capabilities', icon: Sparkles },
    { name: 'Why Us', url: '/#why-us', icon: ShieldCheck },
    { name: 'Careers', url: '/careers', icon: FileText },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-border/40 bg-background/85 backdrop-blur-xl transition-all">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          
          {/* 1. LEFT: BRAND LOGO */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Logo />
          </Link>

          {/* 2. CENTER: TUBELIGHT NAVBAR (DESKTOP) */}
          <div className="hidden md:flex items-center justify-center">
            <NavBar items={navItems} />
          </div>

          {/* 3. RIGHT: THEME TOGGLE & CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <ThemeToggle />
            
            <Button asChild size="sm" className="hidden sm:inline-flex font-semibold shadow-md shadow-primary/20">
              <a href="/#contact">
                <span>Get Started</span>
              </a>
            </Button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 md:hidden text-muted-foreground hover:text-foreground rounded-lg border border-border/50"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* MOBILE MENU DROPDOWN */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border/40 py-4 px-2 bg-background/95 backdrop-blur-2xl space-y-3">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.url}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold rounded-xl text-foreground/80 hover:text-primary hover:bg-muted/50 transition-colors"
                  >
                    <Icon className="w-4 h-4 text-primary" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>
            
            <div className="pt-2 border-t border-border/30">
              <Button asChild size="sm" className="w-full justify-center">
                <a href="/#contact" onClick={() => setMobileMenuOpen(false)}>
                  Get Started
                </a>
              </Button>
            </div>
          </div>
        )}

      </div>
    </header>
  );
}

export default MainNavbar;
