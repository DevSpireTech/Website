'use client'

import * as React from "react"
import { useRef } from "react"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ButtonWithIcon } from '@/components/ui/button-with-icon'
import { useTheme } from 'next-themes'
import { Menu, X, Sun, Moon, ArrowUpRight, Calendar } from 'lucide-react'
import { TypewriterEffect } from '@/components/ui/typewriter-effect'
import { DemoCallModal } from '@/components/ui/demo-call-modal'

export const HeroSection = () => {
    const [isDemoModalOpen, setIsDemoModalOpen] = React.useState(false)
    const containerRef = useRef<HTMLDivElement>(null)

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start 90%", "center 25%"],
    })

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    })

    // Scroll transforms from tilted/skewed to completely straight
    const rotateX = useTransform(smoothProgress, [0, 1], [22, 0])
    const skewX = useTransform(smoothProgress, [0, 1], [12, 0])
    const scale = useTransform(smoothProgress, [0, 1], [0.94, 1])
    const opacity = useTransform(smoothProgress, [0, 0.4], [0.85, 1])
    const y = useTransform(smoothProgress, [0, 1], [30, 0])

    const typewriterWords = [
        "Scalable Web Apps",
        "AI & Automation",
        "Custom Software"
    ];

    return (
        <div className="relative overflow-hidden bg-background text-foreground pt-16">
            <main>
                {/* Ambient Radial Lights */}
                <div
                    aria-hidden
                    className="z-[1] absolute inset-0 pointer-events-none isolate opacity-40 contain-strict hidden lg:block">
                    <div className="w-[35rem] h-[80rem] -translate-y-87.5 absolute left-0 top-0 -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(220,90%,60%,.12)_0,hsla(220,70%,50%,.03)_50%,transparent_80%)]" />
                    <div className="h-[80rem] absolute left-0 top-0 w-56 -rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,hsla(180,90%,55%,.1)_0,hsla(180,60%,45%,.02)_80%,transparent_100%)] [translate:5%_-50%]" />
                </div>

                <section className="overflow-hidden">
                    <div className="relative mx-auto max-w-5xl px-6 pt-12 pb-8 lg:pt-16 lg:pb-10">
                        <div className="relative z-10 mx-auto max-w-3xl text-center">

                            {/* TYPEWRITER HEADLINE */}
                            <h1 className="text-balance text-4xl font-extrabold tracking-tight text-foreground md:text-5xl lg:text-6xl min-h-[120px] md:min-h-[140px] flex flex-col items-center justify-center">
                                <span>Engineering</span>
                                <TypewriterEffect words={typewriterWords} className="mt-1" />
                                <span>for Business Scale</span>
                            </h1>

                            <p className="mx-auto my-6 max-w-2xl text-base text-muted-foreground sm:text-lg md:text-xl leading-relaxed">
                                DevSpireTech builds high-throughput software systems, custom web applications, and digital solutions engineered for rapid business growth.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <ButtonWithIcon
                                    onClick={() => {
                                        const el = document.getElementById('contact');
                                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                                        else window.location.href = '#contact';
                                    }}
                                >
                                    Start Building
                                </ButtonWithIcon>

                                <ButtonWithIcon
                                    variant="outline"
                                    icon={<Calendar size={16} />}
                                    onClick={() => setIsDemoModalOpen(true)}
                                >
                                    Book a Demo
                                </ButtonWithIcon>
                            </div>
                        </div>
                    </div>

                    {/* Scroll Straightening 3D Card Container */}
                    <div
                        ref={containerRef}
                        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 -mt-4 sm:-mt-6 lg:-mt-8 pb-20 [perspective:1400px]">
                        <motion.div
                            style={{
                                rotateX,
                                skewX,
                                scale,
                                opacity,
                                y,
                                transformStyle: "preserve-3d",
                            }}
                            className="relative mx-auto overflow-hidden rounded-2xl border border-border/80 bg-card p-2 shadow-2xl shadow-black/10 dark:shadow-black/60 transition-shadow duration-500 hover:shadow-3xl">
                            <div className="relative overflow-hidden rounded-xl bg-muted/40">
                                <img
                                    className="w-full h-auto object-cover rounded-lg block dark:hidden"
                                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=2880&q=80"
                                    alt="Analytics Dashboard Preview"
                                    width={2880}
                                    height={1600}
                                />
                                <img
                                    className="w-full h-auto object-cover rounded-lg hidden dark:block"
                                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=2880&q=80"
                                    alt="Analytics Dashboard Preview Dark"
                                    width={2880}
                                    height={1600}
                                />
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Partners / Logos Section */}
                <section className="border-t border-border/60 bg-muted/20 relative z-10 py-16">
                    <div className="m-auto max-w-5xl px-6">
                        <h2 className="text-center text-sm font-semibold tracking-wider text-muted-foreground uppercase">
                            Technologies & Platforms We Excel In
                        </h2>
                        <div className="mx-auto mt-12 flex max-w-4xl flex-wrap items-center justify-center gap-x-12 gap-y-8 sm:gap-x-16 sm:gap-y-10 text-muted-foreground/70">
                            {partners.map((partner, idx) => (
                                <div key={idx} className="flex items-center gap-2 hover:text-foreground transition-colors duration-200">
                                    {partner.icon}
                                    <span className="font-semibold text-sm tracking-tight">{partner.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            {/* DEMO CALL MODAL */}
            <DemoCallModal
                isOpen={isDemoModalOpen}
                onClose={() => setIsDemoModalOpen(false)}
            />
        </div>
    )
}

// Partner Brand Logos
const partners = [
    {
        name: "GitHub",
        icon: (
            <svg className="size-6 fill-current" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
        ),
    },
    {
        name: "Vercel",
        icon: (
            <svg className="size-5 fill-current" viewBox="0 0 24 24">
                <path d="M24 22.525H0l12-21.05 12 21.05z" />
            </svg>
        ),
    },
    {
        name: "Tailwind CSS",
        icon: (
            <svg className="size-6 fill-current" viewBox="0 0 24 24">
                <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
            </svg>
        ),
    },
    {
        name: "OpenAI",
        icon: (
            <svg className="size-6 fill-current" viewBox="0 0 24 24">
                <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1683a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4947zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1683a.0757.0757 0 0 1-.071 0l-4.8303-2.7866A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.6667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1636a.0804.0804 0 0 1-.038-.0567V6.0748a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.4598a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
            </svg>
        ),
    },
    {
        name: "Stripe",
        icon: (
            <svg className="size-6 fill-current" viewBox="0 0 24 24">
                <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.74 6.154 2.146 4.707 3.565 4 5.568 4 8.232c0 5.766 5.86 6.896 9.571 8.283 2.502.936 3.39 1.603 3.39 2.634 0 .992-.857 1.543-2.354 1.543-1.854 0-4.824-.9-6.855-2.008l-.89 5.562C8.36 25.132 11.236 26 14.19 26c2.723 0 4.86-.74 6.32-2.179C21.986 22.37 22.7 20.316 22.7 17.65c0-6.1-5.748-7.382-8.724-8.5z" />
            </svg>
        ),
    },
]

export const Logo = ({ className }: { className?: string }) => {
    return (
        <div className={cn('flex items-center gap-2.5', className)}>
            <img
                src="/dark-logo.png"
                alt="DevSpire Logo"
                className="h-12 w-auto block dark:hidden"
            />
            <img
                src="/light-logo.png"
                alt="DevSpire Logo"
                className="h-12 w-auto hidden dark:block"
            />
        </div>
    )
}

export function ThemeToggle({ className }: { className?: string }) {
    const { setTheme, resolvedTheme } = useTheme()
    const [mounted, setMounted] = React.useState(false)

    React.useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return (
            <Button
                variant="ghost"
                size="icon"
                className={`size-9 rounded-full opacity-0 pointer-events-none ${className || ''}`}
                aria-label="Toggle theme"
            >
                <span className="size-4" />
            </Button>
        )
    }

    const isDark = resolvedTheme === 'dark'

    return (
        <Button
            variant="ghost"
            size="icon"
            className={`relative size-9 rounded-full border border-border/50 bg-background/80 hover:bg-accent hover:text-accent-foreground backdrop-blur-md transition-colors ${className || ''}`}
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            aria-label="Toggle theme"
        >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-amber-500" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-sky-400" />
            <span className="sr-only">Toggle theme</span>
        </Button>
    )
}

export default HeroSection
