"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { z } from 'zod';
import { Home, Eye, EyeOff, Loader2, User, Building, ArrowRight, ArrowLeft } from 'lucide-react';

import { useAuthStore } from '@/store/useAuthStore';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

export default function SignupPage() {
  const router = useRouter();
  const setRole = useAuthStore(state => state.setRole);
  
  const [step, setStep] = useState<1 | 2>(1);
  const [role, setSelectedRole] = useState<'LANDLORD' | 'TENANT' | null>(null);
  
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const onNext = () => {
    if (role) setStep(2);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password || !role) return;
    
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setRole(role);
      if (role === 'TENANT') {
        router.push('/tenant/pay-rent');
      } else {
        router.push('/landlord/properties');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-muted/30 px-4 relative overflow-hidden">
      <Link href="/" className="absolute top-8 left-8 flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
          <Home className="w-5 h-5 text-primary-foreground" />
        </div>
        <span className="text-xl font-bold tracking-tight">RentFlow</span>
      </Link>

      <div className="w-full max-w-md bg-card border rounded-2xl shadow-xl overflow-hidden relative z-10">
        {/* Progress bar */}
        <div className="h-1 w-full bg-muted">
           <div className={`h-full bg-primary transition-all duration-500 ${step === 1 ? 'w-1/2' : 'w-full'}`} />
        </div>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h1 className="text-2xl font-bold tracking-tight mb-2">How do you want to use RentFlow?</h1>
                <p className="text-muted-foreground mb-8">Select a role to customize your platform experience.</p>
                
                <div className="space-y-4 mb-8">
                  <button
                    onClick={() => setSelectedRole('LANDLORD')}
                    className={`w-full flex items-start gap-4 p-4 rounded-xl border-2 text-left transition-all ${
                      role === 'LANDLORD' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className={`p-3 rounded-lg ${role === 'LANDLORD' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                      <Building className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold text-lg">Property Owner</div>
                      <div className="text-sm text-muted-foreground mt-1">Manage units, collect rent, and communicate with tenants.</div>
                    </div>
                  </button>

                  <button
                    onClick={() => setSelectedRole('TENANT')}
                    className={`w-full flex items-start gap-4 p-4 rounded-xl border-2 text-left transition-all ${
                      role === 'TENANT' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className={`p-3 rounded-lg ${role === 'TENANT' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                      <User className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold text-lg">Tenant</div>
                      <div className="text-sm text-muted-foreground mt-1">Pay rent, view leases, and submit maintenance requests.</div>
                    </div>
                  </button>
                </div>

                <Button 
                  className="w-full" 
                  size="lg" 
                  disabled={!role} 
                  onClick={onNext}
                >
                  Continue <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-2 mb-6">
                  <button onClick={() => setStep(1)} className="p-1 hover:bg-muted rounded-full">
                    <ArrowLeft className="w-5 h-5 text-muted-foreground" />
                  </button>
                  <h1 className="text-2xl font-bold tracking-tight">Create your account</h1>
                </div>
                
                <form onSubmit={onSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Create Password</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                        className="pr-10"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground focus:outline-none"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <Button type="submit" className="w-full mt-6" size="lg" disabled={isLoading}>
                    {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : "Complete Registration"}
                  </Button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <div className="p-4 border-t bg-muted/10 text-center text-sm">
          <span className="text-muted-foreground">Already have an account? </span>
          <Link href="/login" className="text-primary font-medium hover:underline">
            Log in instead
          </Link>
        </div>
      </div>

      {/* Decorative background gradients */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
    </div>
  );
}
