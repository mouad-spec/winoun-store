'use client';

import * as React from 'react';
import { Send, Check } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export function ContactForm() {
  const [status, setStatus] = React.useState<'idle' | 'loading' | 'done'>('idle');
  const [topic, setTopic] = React.useState('order');

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, topic }),
      });
      if (!res.ok) throw new Error();
      setStatus('done');
      toast.success('Message sent', { description: 'Our concierge will reply within 24 hours.' });
      form.reset();
      setTimeout(() => setStatus('idle'), 3500);
    } catch {
      setStatus('idle');
      toast.error('Something went wrong. Please try again.');
    }
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" required placeholder="Your full name" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required placeholder="you@email.com" />
        </div>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="topic">How can we help?</Label>
        <Select value={topic} onValueChange={setTopic}>
          <SelectTrigger id="topic"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="order">An existing order</SelectItem>
            <SelectItem value="product">Product or shade advice</SelectItem>
            <SelectItem value="fragrance">Fragrance profiling</SelectItem>
            <SelectItem value="returns">Returns & exchanges</SelectItem>
            <SelectItem value="other">Something else</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" name="message" required placeholder="Tell us how we can help…" className="min-h-[150px]" />
      </div>

      <Button type="submit" variant="gold" size="lg" disabled={status !== 'idle'} className="justify-self-start">
        {status === 'done' ? (<><Check className="h-4 w-4" /> Sent</>) : status === 'loading' ? 'Sending…' : (<>Send Message <Send className="h-4 w-4" /></>)}
      </Button>
    </form>
  );
}
