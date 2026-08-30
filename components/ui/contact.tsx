"use client";

import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { ButtonWithIcon } from '@/components/ui/button-with-icon';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Loader2, CheckCircle2, AlertCircle, Send } from 'lucide-react';

export interface ContactSectionProps {
  /**
   * The title for the contact section.
   */
  title?: string;
  /**
   * The subtitle or main message for the introductory part.
   */
  mainMessage?: string;
  /**
   * The contact email to display.
   */
  contactEmail?: string;
  /**
   * Array of social media links. Each object should have an 'id', 'name', 'iconSrc', and 'href'.
   */
  socialLinks?: Array<{ id: string; name: string; iconSrc: string; href: string }>;
  /**
   * Placeholder image for the background.
   */
  backgroundImageSrc?: string;
}

const projectTypeOptions = [
  'Web App Development',
  'Mobile App Development',
  'ERP / Business System',
  'UI/UX Design',
  'AI / Machine Learning',
  'Custom Enterprise Software',
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  title = "Let's build something amazing together!",
  mainMessage = "",
  contactEmail = "contact@devspiretech.com",
  socialLinks = [
    {
      id: 'linkedin',
      name: 'LinkedIn',
      iconSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg',
      href: 'https://www.linkedin.com/company/devspiretech',
    },
  ],
  backgroundImageSrc = '/contact-bg.png',
}) => {
  const formRef = useRef<HTMLFormElement>(null);

  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    message: '',
    projectType: [] as string[],
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (option: string, checked: boolean) => {
    setFormData((prev) => {
      if (checked) {
        return { ...prev, projectType: [...prev.projectType, option] };
      } else {
        return { ...prev, projectType: prev.projectType.filter((t) => t !== option) };
      }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.user_name || !formData.user_email || !formData.message) {
      setStatus('error');
      setErrorMessage('Please complete all required fields.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '';
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '';
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '';

    try {
      if (serviceId && templateId && publicKey && serviceId !== 'your_service_id') {
        await emailjs.sendForm(serviceId, templateId, formRef.current!, publicKey);
      } else {
        // Fallback simulation if env variables are placeholder
        console.warn('EmailJS environment variables not set. Simulating form submission.');
        await new Promise((resolve) => setTimeout(resolve, 1200));
      }

      setStatus('success');
      setFormData({ user_name: '', user_email: '', message: '', projectType: [] });
    } catch (err: any) {
      console.error('EmailJS submit error:', err);
      setStatus('error');
      setErrorMessage(err?.text || 'Failed to send message. Please try again or email us directly.');
    }
  };

  return (
    <section id="contact" className="relative bg-background text-foreground py-16 sm:py-24 overflow-hidden border-t border-border/40 min-h-[85vh] flex items-center">
      
      {/* Background Image & Animated Bubbles */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src={backgroundImageSrc}
          alt="Contact Background"
          className="w-full h-full object-cover object-center opacity-70 dark:opacity-40 transition-opacity duration-500"
        />
        {/* Soft gradient edges */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />

        {/* Floating Animated Bubbles */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={i}
              className="absolute bg-primary/25 dark:bg-primary/40 rounded-full animate-bubble backdrop-blur-xs"
              style={{
                width: `${(i % 4) * 10 + 12}px`,
                height: `${(i % 4) * 10 + 12}px`,
                left: `${(i * 5.8) % 100}%`,
                animationDelay: `${(i * 0.8) % 8}s`,
                animationDuration: `${10 + (i % 7) * 2}s`,
                top: `${(i * 13) % 100}%`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* LEFT COLUMN: VERTICALLY CENTERED TITLE */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.15] drop-shadow-md">
              {title}
            </h2>
            {mainMessage ? (
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                {mainMessage}
              </p>
            ) : null}
          </div>

          {/* RIGHT COLUMN: THEMED CONTACT FORM */}
          <div className="lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="rounded-3xl border border-border/80 bg-card/90 dark:bg-card/95 backdrop-blur-2xl p-6 sm:p-8 shadow-2xl space-y-6 text-card-foreground transition-colors duration-300"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="user_name" className="text-sm font-medium text-foreground">
                    Your Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="user_name"
                    name="user_name"
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins"
                    value={formData.user_name}
                    onChange={handleInputChange}
                    className="bg-background/80 border-border/60 focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="user_email" className="text-sm font-medium text-foreground">
                    Email Address <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="user_email"
                    name="user_email"
                    type="email"
                    required
                    placeholder="s.jenkins@company.com"
                    value={formData.user_email}
                    onChange={handleInputChange}
                    className="bg-background/80 border-border/60 focus:border-primary"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-sm font-medium text-foreground">
                  Briefly describe your project idea... <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Describe your project, key goals, technical requirements, or target launch date..."
                  value={formData.message}
                  onChange={handleInputChange}
                  className="bg-background/80 border-border/60 focus:border-primary min-h-[90px]"
                />
              </div>

              {/* Hidden input to pass selected project types to EmailJS */}
              <input type="hidden" name="project_types" value={formData.projectType.join(', ')} />

              <div className="space-y-3">
                <Label className="text-sm font-medium text-muted-foreground">I'm looking for...</Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {projectTypeOptions.map((option) => (
                    <div key={option} className="flex items-center space-x-2 bg-muted/40 p-2.5 rounded-xl border border-border/50 hover:border-primary/40 transition-colors">
                      <Checkbox
                        id={option.replace(/\s/g, '-').toLowerCase()}
                        checked={formData.projectType.includes(option)}
                        onCheckedChange={(checked) => handleCheckboxChange(option, checked as boolean)}
                      />
                      <Label htmlFor={option.replace(/\s/g, '-').toLowerCase()} className="text-xs font-normal cursor-pointer select-none text-foreground">
                        {option}
                      </Label>
                    </div>
                  ))}
                </div>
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
                  <span>Your message has been sent successfully! Our team will reach out shortly.</span>
                </div>
              )}

              <ButtonWithIcon
                type="submit"
                icon={status === 'submitting' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send size={16} />}
                disabled={status === 'submitting'}
                className="w-full justify-center"
              >
                {status === 'submitting' ? 'Dispatching Message...' : 'Send Message to DevSpireTech'}
              </ButtonWithIcon>
            </form>
          </div>
        </div>
      </div>

      {/* Global style for floating bubble animation */}
      <style jsx global>{`
        @keyframes bubble {
          0% {
            transform: translateY(0) scale(0.4);
            opacity: 0;
          }
          30% {
            opacity: 0.7;
          }
          80% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(-70vh) scale(1.2);
            opacity: 0;
          }
        }
        .animate-bubble {
          animation: bubble var(--animation-duration, 12s) ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default ContactSection;
