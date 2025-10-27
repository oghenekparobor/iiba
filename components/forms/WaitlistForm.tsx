'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { waitlistSchema, type WaitlistFormData } from '@/lib/validations';
import confetti from 'canvas-confetti';

export function WaitlistForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const { register, handleSubmit, formState: { errors } } = useForm<WaitlistFormData>({
    resolver: zodResolver(waitlistSchema),
    defaultValues: { userType: 'player' },
  });
  
  const onSubmit = async (data: WaitlistFormData) => {
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      if (response.ok) {
        setIsSubmitted(true);
        
        // Trigger confetti
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#8B5CF6', '#3B82F6', '#EC4899'],
        });
        
        // Track conversion
        if (typeof window !== 'undefined' && (window as any).gtag) {
          (window as any).gtag('event', 'waitlist_signup', {
            user_type: data.userType,
          });
        }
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
        <div className="text-6xl mb-4">🎉</div>
        <h3 className="text-2xl font-bold mb-2 text-white">You&apos;re On The List!</h3>
        <p className="text-text-secondary">
          Check your email for confirmation and exclusive updates.
        </p>
      </div>
    );
  }
  
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto">
      <div className="flex flex-col gap-4">
        <div>
          <Input
            type="email"
            placeholder="Enter your email"
            {...register('email')}
            error={errors.email?.message}
            aria-label="Email address"
          />
        </div>
        
        <div className="flex gap-2 flex-wrap">
          {(['player', 'investor', 'partner', 'creator'] as const).map((type) => (
            <label key={type} className="flex-1 min-w-[100px]">
              <input
                type="radio"
                value={type}
                {...register('userType')}
                className="sr-only peer"
              />
              <div className="px-3 py-2 text-center rounded-lg border-2 border-text-muted text-text-muted cursor-pointer transition-all peer-checked:border-primary-purple peer-checked:text-white peer-checked:bg-primary-purple/20 hover:border-primary-purple/50">
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </div>
            </label>
          ))}
        </div>
        
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isLoading}
          className="w-full"
        >
          {isLoading ? 'Joining...' : 'Join Waitlist'}
        </Button>
      </div>
      
      <p className="text-sm text-text-muted mt-4 text-center">
        Early access + exclusive $BATTLE airdrops 🎁
      </p>
    </form>
  );
}

