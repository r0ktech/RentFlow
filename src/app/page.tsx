import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Home, Shield, PieChart } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      {/* Navigation */}
      <nav className="w-full flex items-center justify-between px-6 py-4 md:px-12 fixed top-0 bg-background/80 backdrop-blur-md z-50 border-b">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Home className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight">RentFlow</span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground tracking-wide">
          <Link href="#features" className="hover:text-foreground transition-colors">Features</Link>
          <Link href="#testimonials" className="hover:text-foreground transition-colors">Testimonials</Link>
          <Link href="#pricing" className="hover:text-foreground transition-colors">Pricing</Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">
            Log in
          </Link>
          <Link href="/signup">
            <Button className="rounded-full shadow-sm px-6">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center pt-32 pb-20 px-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          RentFlow v1.0 is now live
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter max-w-4xl text-balance bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70 mb-6">
          Modern Property Management for the Next Generation
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl text-balance mb-10 tracking-wide">
          Streamline rent collection, tenant communication, and property analytics. The all-in-one platform designed specifically for African real estate.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link href="/signup">
            <Button size="lg" className="rounded-full h-14 px-8 text-lg font-medium">
              Start for free <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-lg font-medium border-2 hover:bg-muted">
              View Demo
            </Button>
          </Link>
        </div>

        {/* Dashboard Preview Mockup */}
        <div className="mt-20 w-full max-w-6xl rounded-2xl border-4 border-muted/50 bg-background shadow-2xl relative overflow-hidden flex items-center justify-center aspect-video mx-auto">
           {/* Abstract minimalist representation of the dashboard */}
           <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>
           <div className="grid grid-cols-12 w-full h-full gap-4 p-4 md:p-8">
             <div className="col-span-3 rounded-xl bg-card border shadow-sm p-4 hidden md:flex flex-col gap-4">
               <div className="w-full h-6 rounded bg-muted"></div>
               <div className="w-3/4 h-4 rounded bg-muted/50"></div>
               <div className="w-full h-4 rounded bg-muted/50"></div>
               <div className="w-5/6 h-4 rounded bg-muted/50"></div>
             </div>
             <div className="col-span-12 md:col-span-9 flex flex-col gap-4">
                <div className="flex justify-between items-center h-12 w-full">
                  <div className="w-48 h-6 rounded-md bg-muted"></div>
                  <div className="w-10 h-10 rounded-full bg-primary/20"></div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="rounded-xl bg-sidebar p-4 h-32 border shadow-sm"></div>
                  <div className="rounded-xl bg-sidebar p-4 h-32 border shadow-sm"></div>
                  <div className="rounded-xl bg-sidebar p-4 h-32 border shadow-sm"></div>
                </div>
                <div className="w-full flex-1 rounded-xl bg-card border shadow-sm p-6 mt-4">
                   <div className="w-32 h-6 bg-muted rounded-md mb-6"></div>
                   <div className="w-full h-[100px] border-b border-dashed border-muted relative">
                     <div className="absolute bottom-0 left-10 w-8 h-[60px] bg-primary rounded-t-sm opacity-80"></div>
                     <div className="absolute bottom-0 left-24 w-8 h-[40px] bg-primary rounded-t-sm opacity-80"></div>
                     <div className="absolute bottom-0 left-36 w-8 h-[80px] bg-primary rounded-t-sm opacity-80"></div>
                   </div>
                </div>
             </div>
           </div>
        </div>
      </main>

      {/* Features Section */}
      <section id="features" className="py-24 bg-muted/30 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Everything you need to manage properties</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Say goodbye to spreadsheets and WhatsApp messages. RentFlow brings all your property management tasks into one beautiful interface.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <PieChart className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Financial Analytics</h3>
              <p className="text-muted-foreground">Track rent payments, outstanding balances, and total revenue with beautiful charts and automated reporting.</p>
            </div>
            
            <div className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Tenant Verification</h3>
              <p className="text-muted-foreground">Onboard tenants seamlessly with built-in identity verification and automated lease generation.</p>
            </div>
            
            <div className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <CheckCircle className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Automated Reminders</h3>
              <p className="text-muted-foreground">Never chase rent again. Our system automatically sends SMS and email reminders before and on due dates.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background py-12 border-t px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Home className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold tracking-tight">RentFlow</span>
          </div>
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} RentFlow Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
