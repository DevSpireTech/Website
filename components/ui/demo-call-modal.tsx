"use client";

import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Loader2, CheckCircle2, AlertCircle, Calendar } from 'lucide-react';

interface DemoCallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DemoCallModal({ isOpen, onClose }: DemoCallModalProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    user_phone: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.user_name || !formData.user_email) {
      setStatus('error');
      setErrorMessage('Name and Email are required.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '';
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '';
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '';

    try {
      if (formRef.current && serviceId && templateId && publicKey && serviceId !== 'your_service_id') {
        await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
      } else {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.user_name,
            email: formData.user_email,
            phone: formData.user_phone,
            service: 'Technical Discovery / Demo Call',
            message: formData.message || 'Requested a Technical Discovery Call',
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.error || 'Failed to request demo call.');
        }
      }

      setStatus('success');
      formRef.current?.reset();
      setFormData({ user_name: '', user_email: '', user_phone: '', message: '' });
    } catch (err: any) {
      console.error("Demo Call Form Error:", err);
      setStatus('error');
      setErrorMessage(err?.text || err?.message || 'Failed to submit request. Please try again.');
    }
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setStatus('idle');
      setErrorMessage('');
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md bg-card/95 backdrop-blur-2xl border-border shadow-2xl rounded-2xl">
        <DialogHeader className="space-y-2 text-left">
          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-1">
            <Calendar className="w-5 h-5" />
          </div>
          <DialogTitle className="text-xl font-extrabold text-foreground tracking-tight">
            Schedule a Demo Call
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Schedule a 1-on-1 technical discovery call with DevSpireTech. Enter your details below.
          </DialogDescription>
        </DialogHeader>

        <form ref={formRef} onSubmit={handleSubmit} className="space-y-4 mt-2">
          {/* Hidden Subject Field */}
          <input type="hidden" name="subject" value="Demo Call Request" />

          {/* NAME (REQUIRED) */}
          <div className="space-y-1.5">
            <Label htmlFor="demo_user_name" className="text-xs font-semibold">
              Full Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="demo_user_name"
              name="user_name"
              placeholder="e.g. Alex Johnson"
              value={formData.user_name}
              onChange={handleChange}
              required
            />
          </div>

          {/* EMAIL (REQUIRED) */}
          <div className="space-y-1.5">
            <Label htmlFor="demo_user_email" className="text-xs font-semibold">
              Work Email <span className="text-destructive">*</span>
            </Label>
            <Input
              id="demo_user_email"
              name="user_email"
              type="email"
              placeholder="alex@company.com"
              value={formData.user_email}
              onChange={handleChange}
              required
            />
          </div>

          {/* PHONE NUMBER (OPTIONAL) */}
          <div className="space-y-1.5">
            <Label htmlFor="demo_user_phone" className="text-xs font-semibold text-muted-foreground">
              Phone Number <span className="text-[10px] text-muted-foreground/70 font-normal">(Optional)</span>
            </Label>
            <Input
              id="demo_user_phone"
              name="user_phone"
              type="tel"
              placeholder="+1 (555) 000-0000"
              value={formData.user_phone}
              onChange={handleChange}
            />
          </div>

          {/* DESCRIPTION (OPTIONAL) */}
          <div className="space-y-1.5">
            <Label htmlFor="demo_message" className="text-xs font-semibold text-muted-foreground">
              Project Description / Notes <span className="text-[10px] text-muted-foreground/70 font-normal">(Optional)</span>
            </Label>
            <Textarea
              id="demo_message"
              name="message"
              placeholder="Tell us briefly about your goals or preferred schedule..."
              className="min-h-[80px] resize-none text-xs"
              value={formData.message}
              onChange={handleChange}
            />
          </div>

          {/* STATUS MESSAGES */}
          {status === 'error' && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {status === 'success' && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Discovery call requested! We will email you meeting slots within 24 hours.</span>
            </div>
          )}

          <Button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full font-bold shadow-lg shadow-primary/20 hover:shadow-primary/30 mt-2"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                <span>Submitting...</span>
              </>
            ) : (
              <span>Request Discovery Call</span>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default DemoCallModal;
