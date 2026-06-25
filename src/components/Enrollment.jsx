import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';

import { motion } from 'framer-motion';
import { Heart, CheckCircle2, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function Enrollment() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    parent_name: '', email: '', phone: '', child_name: '', child_age: '', desired_start_date: '', message: ''
  });

  const mutation = useMutation({
  mutationFn: async (data) => {
  const response = await fetch('https://formspree.io/f/xlgydvnn', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to submit form');
  }

  return await response.json();
},
    onSuccess: () => setSubmitted(true)
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate({ ...form, child_age: Number(form.child_age), status: 'new' });
  };

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  if (submitted) {
    return (
      <section id="enroll" className="py-20 md:py-32 bg-background">
        <div className="max-w-lg mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}>
            
            <CheckCircle2 className="w-16 h-16 text-sage mx-auto mb-6" />
            <h3 className="font-display text-3xl text-foreground mb-3">We've received your inquiry!</h3>
            <p className="font-body text-muted-foreground text-lg">
              Thank you for your interest in Woodland Way. We'll be in touch soon to discuss your child's spot.
            </p>
          </motion.div>
        </div>
      </section>);

  }

  return (
    <section id="enroll" className="py-20 md:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}>
            
            <p className="font-body text-sm uppercase tracking-widest text-sage mb-3">Enrollment</p>
            <h2 className="font-display text-3xl md:text-5xl text-foreground mb-4">Join Our Waitlist</h2>
            <p className="font-body text-lg text-muted-foreground leading-relaxed mb-8">We are currently accepting inquiries for September 2026. Each spot is reserved with care to ensure a nurturing ratio of attention.

            </p>


            <div className="mt-0 bg-card rounded-2xl p-6 border border-border">
              <p className="font-body text-sm text-muted-foreground mb-1">Currently accepting inquiries for children ages 2–5 years old · Starting September 2026</p>
              
              
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="bg-card rounded-3xl p-8 border-2 border-terracotta/20 shadow-lg shadow-terracotta/5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}>
            
            <div className="space-y-5">
              <div>
                <Label className="font-body text-sm text-foreground mb-1.5 block">Parent/Guardian Name *</Label>
                <Input value={form.parent_name} onChange={(e) => update('parent_name', e.target.value)} required className="rounded-xl h-12" placeholder="Your full name" />
              </div>
              <div>
                <Label className="font-body text-sm text-foreground mb-1.5 block">Email Address *</Label>
                <Input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} required className="rounded-xl h-12" placeholder="you@example.com" />
              </div>
              <div>
                <Label className="font-body text-sm text-foreground mb-1.5 block">Phone Number</Label>
                <Input value={form.phone} onChange={(e) => update('phone', e.target.value)} className="rounded-xl h-12" placeholder="(555) 123-4567" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="font-body text-sm text-foreground mb-1.5 block">Child's Name *</Label>
                  <Input value={form.child_name} onChange={(e) => update('child_name', e.target.value)} required className="rounded-xl h-12" placeholder="First name" />
                </div>
                <div>
                  <Label className="font-body text-sm text-foreground mb-1.5 block">Child's Age *</Label>
                  <Select value={form.child_age} onValueChange={(v) => update('child_age', v)}>
                    <SelectTrigger className="rounded-xl h-12">
                      <SelectValue placeholder="Select age" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2">2 years old</SelectItem>
                      <SelectItem value="3">3 years old</SelectItem>
                      <SelectItem value="4">4 years old</SelectItem>
                      <SelectItem value="5">5 years old</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label className="font-body text-sm text-foreground mb-1.5 block">Desired Start Date</Label>
                <Input value={form.desired_start_date} onChange={(e) => update('desired_start_date', e.target.value)} className="rounded-xl h-12" placeholder="e.g., September 2026" />
              </div>
              <div>
                <Label className="font-body text-sm text-foreground mb-1.5 block">Tell us about your family</Label>
                <Textarea value={form.message} onChange={(e) => update('message', e.target.value)} className="rounded-xl min-h-[100px]" placeholder="What drew you to nature-based childcare?" />
              </div>
              <button
                type="submit"
                disabled={mutation.isPending}
                className="w-full bg-terracotta text-white font-body font-medium py-3.5 rounded-full text-base hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center justify-center gap-2 min-h-[48px]">
                
                {mutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Submit Inquiry'}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>);

}