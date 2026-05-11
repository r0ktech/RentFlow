"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Home, Eye, EyeOff, Loader2 } from 'lucide-react';

import { useAuthStore } from '@/store/useAuthStore';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(1, { message: "Password is required" }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const setRole = useAuthStore(state => state.setRole);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{email?: string; password?: string}>({});
  const [formData, setFormData] = useState({email: '', password: ''});

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setIsLoading(true);

    try {
      loginSchema.parse(formData);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // For demo, if email contains 'tenant', we login as tenant, else landlord
      if (formData.email.includes('tenant')) {
        setRole('TENANT');
        router.push('/tenant/pay-rent');
      } else {
        setRole('LANDLORD');
        router.push('/landlord/properties');
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: any = {};
        error.issues.forEach(err => {
          if (err.path[0]) newErrors[String(err.path[0])] = err.message;
        });
        setErrors(newErrors);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      {/* Auth Form Side */}
      <div className="flex flex-col justify-center px-8 md:px-24 bg-background z-10 relative">
        <Link href="/" className="absolute top-8 left-8 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Home className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight">RentFlow</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-md w-full mx-auto"
        >
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome back</h1>
            <p className="text-muted-foreground">Enter your credentials to access your account</p>
          </div>

          <form onSubmit={onSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="text"
                placeholder="chinedu@rentflow.demo"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className={errors.email ? "border-destructive focus-visible:ring-destructive" : ""}
              />
              {errors.email && <p className="text-sm text-destructive font-medium">{errors.email}</p>}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link href="/forgot-password" className="text-sm text-primary hover:underline font-medium">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className={errors.password ? "border-destructive focus-visible:ring-destructive pr-10" : "pr-10"}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground focus:outline-none"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-sm text-destructive font-medium">{errors.password}</p>}
            </div>

            <div className="p-3 bg-muted/50 rounded-lg border text-sm text-muted-foreground mb-4">
               <strong>Demo Tip:</strong> Use any email. Add "tenant" to the email (e.g., <code>tenant@demo.com</code>) to see the Tenant view, otherwise it loads the Landlord view.
            </div>

            <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
              {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : "Sign in"}
            </Button>
          </form>

          <div className="mt-8 text-center text-sm">
            <span className="text-muted-foreground">Don't have an account? </span>
            <Link href="/signup" className="text-primary font-medium hover:underline">
              Create an account
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Decorative Side */}
      <div className="hidden md:flex flex-col justify-center items-center bg-primary p-12 overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-white to-transparent mix-blend-overlay"></div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative z-10 max-w-lg text-primary-foreground"
        >
          <div className="w-16 h-16 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-8 shadow-lg border border-white/20">
             <Home className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl font-bold tracking-tight mb-4">Manage your properties with absolute ease.</h2>
          <p className="text-white/80 text-lg leading-relaxed">
            "RentFlow completely transformed how I handle my 20 units in Lagos. Everything is automated, and my tenants love the transparency."
          </p>
          <div className="mt-8 flex items-center gap-4">
             <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/30 bg-white/10">
               <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Testimonial" className="w-full h-full object-cover" />
             </div>
             <div>
               <div className="font-semibold">Chinedu Okeke</div>
               <div className="text-white/70 text-sm">Property Owner</div>
             </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
