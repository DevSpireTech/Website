'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Clock,
  Globe2,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ContactSection() {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    service: 'Custom Software Development',
    budget: '$5,000 - $15,000',
    message: '',
  });

  const [status, setStatus] = React.useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = React.useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields (Name, Email, and Message).');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: 'Custom Software Development',
          budget: '$5,000 - $15,000',
          message: '',
        });
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorMessage('Network error. Please check your connection and try again.');
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-background overflow-hidden border-t border-border/40">
      {/* Background Decorative Mesh Glow */}
      <div className="pointer-events-none absolute inset-0 select-none opacity-40 dark:opacity-20">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[400px] bg-primary/10 blur-[160px] rounded-full" />
        <div className="absolute bottom-10 right-10 w-[500px] h-[300px] bg-cyan-500/10 blur-[140px] rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 z-10">
        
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
            START A CONVERSATION
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Let's Build Your Next Digital Product
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-lg leading-relaxed text-muted-foreground"
          >
            Have an idea worth building, need senior engineering capacity, or want a technical consultation? 
            Send us a message and our lead architects will respond within 24 hours.
          </motion.p>
        </div>

        {/* 2. CONTACT CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT COLUMN: CONTACT DETAILS & INFO CARDS */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="rounded-3xl border border-border/60 bg-card/60 backdrop-blur-xl p-8 shadow-xl">
              <h3 className="text-xl font-bold tracking-tight text-foreground mb-4">
                Direct Communication Channel
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                Your inquiry will be routed straight to our principal engineering team for immediate review.
              </p>

              <div className="space-y-6">
                {/* Target Email */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-muted/40 border border-border/40 hover:border-primary/40 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground font-semibold">
                      Primary Contact Email
                    </span>
                    <a
                      href="mailto:muhammadfurqannasir8@gmail.com"
                      className="block text-sm sm:text-base font-bold text-foreground hover:text-primary transition-colors break-all"
                    >
                      muhammadfurqannasir8@gmail.com
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-muted/40 border border-border/40 hover:border-primary/40 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground font-semibold">
                      Engineering Hub
                    </span>
                    <p className="text-sm sm:text-base font-semibold text-foreground">
                      Shahrah-e-Faisal, Karachi, Pakistan
                    </p>
                  </div>
                </div>

                {/* Response SLA */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-muted/40 border border-border/40 hover:border-primary/40 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground font-semibold">
                      Response SLA
                    </span>
                    <p className="text-sm sm:text-base font-semibold text-foreground">
                      Under 24 Hours Guaranteed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Global Squad Card */}
            <div className="rounded-3xl border border-primary/20 bg-gradient-to-r from-primary/10 via-card/80 to-cyan-500/10 p-6 backdrop-blur-xl shadow-lg flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary shrink-0">
                <Globe2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-foreground">Building for Global Scale</h4>
                <p className="text-xs text-muted-foreground">Serving enterprise clients across US, Europe, Middle East & Asia.</p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: INTERACTIVE FORM */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-border/60 bg-card/80 backdrop-blur-2xl p-8 sm:p-10 shadow-2xl relative overflow-hidden">
              <h3 className="text-2xl font-bold tracking-tight text-foreground mb-2">
                Send an Inquiry
              </h3>
              <p className="text-sm text-muted-foreground mb-8">
                Fill out the form below. Emails are dispatched directly to <strong className="text-foreground">muhammadfurqannasir8@gmail.com</strong>.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-2">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Muhammad Furqan"
                      className="w-full rounded-xl border border-border/80 bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-2">
                      Your Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      className="w-full rounded-xl border border-border/80 bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-2">
                      Phone / WhatsApp (Optional)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+92 300 1234567"
                      className="w-full rounded-xl border border-border/80 bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>

                  {/* Service */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-2">
                      Required Service
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-border/80 bg-background/60 px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    >
                      <option value="Custom Software Development">Custom Software Development</option>
                      <option value="Web Development">Web Development & Next.js</option>
                      <option value="Mobile App Development">Mobile App Development</option>
                      <option value="ERP & Business Solutions">ERP & Business Solutions</option>
                      <option value="UI/UX & Product Design">UI/UX & Product Design</option>
                      <option value="AI & Intelligent Automation">AI & Intelligent Automation</option>
                    </select>
                  </div>
                </div>

                {/* Budget */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-2">
                    Estimated Project Budget
                  </label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-border/80 bg-background/60 px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  >
                    <option value="< $5,000">Less than $5,000</option>
                    <option value="$5,000 - $15,000">$5,000 - $15,000</option>
                    <option value="$15,000 - $50,000">$15,000 - $50,000</option>
                    <option value="$50,000+">$50,000+</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-2">
                    Project Overview / Requirements *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project goals, timelines, and technical requirements..."
                    className="w-full rounded-xl border border-border/80 bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  />
                </div>

                {/* ERROR ALERT */}
                {status === 'error' && (
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-sm font-semibold">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* SUCCESS ALERT */}
                {status === 'success' && (
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-sm font-semibold">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>Your message has been sent successfully to muhammadfurqannasir8@gmail.com! We will reach out shortly.</span>
                  </div>
                )}

                {/* SUBMIT BUTTON */}
                <Button
                  type="submit"
                  size="lg"
                  disabled={status === 'submitting'}
                  className="w-full font-bold py-6 text-base gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Dispatching Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message to DevSpireTech</span>
                    </>
                  )}
                </Button>

              </form>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default ContactSection;
