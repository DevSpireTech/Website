'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { ButtonWithIcon } from '@/components/ui/button-with-icon';
import { DemoCallModal } from '@/components/ui/demo-call-modal';

export function WhyChooseUsSection() {
  const [isDemoModalOpen, setIsDemoModalOpen] = React.useState(false);

  return (
    <section id="why-us" className="relative py-16 sm:py-24 bg-background overflow-hidden">
      {/* Background Decorative Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-primary/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">

        {/* MICRO-CTA BANNER */}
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
            <ButtonWithIcon
              icon={<Calendar size={16} />}
              onClick={() => setIsDemoModalOpen(true)}
              className="w-full sm:w-auto"
            >
              Schedule a Technical Discovery Call
            </ButtonWithIcon>
          </div>
        </motion.div>

      </div>

      {/* DEMO CALL MODAL */}
      <DemoCallModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </section>
  );
}

export default WhyChooseUsSection;
