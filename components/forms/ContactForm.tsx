'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { contactSchema, type ContactFormData } from '@/lib/validations';

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const { register, handleSubmit, formState: { errors } } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { type: 'investor' },
  });
  
  const onSubmit = async (data: ContactFormData) => {
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      if (response.ok) {
        setIsSubmitted(true);
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Failed to submit:', error);
      alert('Failed to submit. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  if (isSubmitted) {
    return (
      <div className="text-center p-8 bg-bg-card rounded-2xl border border-primary-purple/30">
        <div className="text-6xl mb-4">✅</div>
        <h3 className="text-2xl font-bold mb-2 text-white">Message Sent!</h3>
        <p className="text-text-secondary">
          We&apos;ll get back to you within 24-48 hours.
        </p>
      </div>
    );
  }
  
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto space-y-4">
      <Input
        placeholder="Your Name"
        {...register('name')}
        error={errors.name?.message}
        aria-label="Your name"
      />
      
      <Input
        type="email"
        placeholder="Your Email"
        {...register('email')}
        error={errors.email?.message}
        aria-label="Email address"
      />
      
      <Input
        placeholder="Company (optional)"
        {...register('company')}
        error={errors.company?.message}
        aria-label="Company name"
      />
      
      <div>
        <textarea
          placeholder="Your Message"
          {...register('message')}
          className="w-full px-4 py-3 rounded-lg bg-bg-card border-2 border-text-muted/30 text-white placeholder:text-text-muted focus:outline-none focus:border-primary-purple focus:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all duration-200 min-h-[120px]"
          aria-label="Your message"
        />
        {errors.message && (
          <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>
        )}
      </div>
      
      <div className="flex gap-2">
        <label className="flex-1">
          <input
            type="radio"
            value="investor"
            {...register('type')}
            className="sr-only peer"
          />
          <div className="px-4 py-2 text-center rounded-lg border-2 border-text-muted text-text-muted cursor-pointer transition-all peer-checked:border-primary-purple peer-checked:text-white peer-checked:bg-primary-purple/20">
            Investor
          </div>
        </label>
        <label className="flex-1">
          <input
            type="radio"
            value="partner"
            {...register('type')}
            className="sr-only peer"
          />
          <div className="px-4 py-2 text-center rounded-lg border-2 border-text-muted text-text-muted cursor-pointer transition-all peer-checked:border-primary-purple peer-checked:text-white peer-checked:bg-primary-purple/20">
            Partner
          </div>
        </label>
      </div>
      
      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={isLoading}
        className="w-full"
      >
        {isLoading ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  );
}

