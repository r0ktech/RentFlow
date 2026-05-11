"use client";

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { z } from 'zod';
import { Home, ArrowLeft, Loader2, Mail, KeyRound, CheckCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');

  const handleSendReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    setStep(2);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-muted/30 px-4 relative overflow-hidden">
      <Link href="/" className="absolute top-8 left-8 flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
          <Home className="w-5 h-5 text-primary-foreground" />
        </div>
        <span className="text-xl font-bold tracking-tight">RentFlow</span>
      </Link>

      <div className="w-full max-w-md bg-card border rounded-2xl shadow-xl overflow-hidden relative z-10 p-8 text-center">
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <KeyRound className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight mb-2">Forgot Password?</h1>
              <p className="text-muted-foreground mb-8 text-sm text-balance">
                No worries, we'll send you reset instructions.
              </p>

              <form onSubmit={handleSendReset} className="space-y-4 text-left">
                <div className="space-y-2">
                  <Label htmlFor="email">Email address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                  {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : "Reset password"}
                </Button>
              </form>
              
              <Link href="/login" className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors font-medium">
                <ArrowLeft className="w-4 h-4" /> Back to log in
              </Link>
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="mx-auto w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="w-8 h-8 text-emerald-500" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight mb-2">Check your email</h1>
              <p className="text-muted-foreground mb-8 text-sm text-balance">
                We sent a password reset link to <span className="font-medium text-foreground">{email}</span>
              </p>

              <Button className="w-full" size="lg" onClick={() => window.location.href = '/login'}>
                Return to log in
              </Button>
              
              <div className="mt-8 text-sm text-muted-foreground">
                Didn't receive the email? <button className="text-primary font-medium hover:underline focus:outline-none">Click to resend</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
