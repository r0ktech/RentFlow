"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Building, Building2, CheckCircle, ArrowRight, Loader2, ShieldCheck, Banknote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatCurrency } from '@/lib/utils';
import { mockTenants } from '@/mock/data';

export default function PayRentPage() {
  const tenant = mockTenants[0]; // mock tenant
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'transfer'>('card');
  
  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate transaction delay
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    setIsProcessing(false);
    setPaymentSuccess(true);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Pay Rent</h1>
        <p className="text-muted-foreground mt-1">Securely complete your rent payment for the upcoming period.</p>
      </div>

      <AnimatePresence mode="wait">
        {paymentSuccess ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center p-12 text-center bg-card rounded-2xl border shadow-sm"
          >
            <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6">
              <CheckCircle className="w-10 h-10 text-emerald-500" />
            </div>
            <h2 className="text-3xl font-bold mb-2">Payment Successful!</h2>
            <p className="text-muted-foreground max-w-md text-balance mb-8">
              Your rent payment of {formatCurrency(tenant.rentAmount)} has been processed successfully. A receipt has been sent to your email.
            </p>
            <div className="flex gap-4">
              <Button variant="outline">Download Receipt</Button>
              <Button onClick={() => window.location.href = '/tenant/overview'}>Back to Dashboard</Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="payment-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-5 gap-8"
          >
            {/* Payment Summary */}
            <div className="md:col-span-2 space-y-6">
              <Card className="bg-muted/30 border-dashed">
                <CardHeader className="pb-4 border-b border-dashed">
                  <CardTitle className="text-lg">Payment Summary</CardTitle>
                </CardHeader>
                <CardContent className="pt-4 space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Rent Amount</span>
                    <span className="font-medium">{formatCurrency(tenant.rentAmount)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Service Fee (1.5%)</span>
                    <span className="font-medium">{formatCurrency(tenant.rentAmount * 0.015)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm pt-4 border-t">
                    <span className="font-bold text-base">Total Due</span>
                    <span className="font-bold text-xl text-primary">{formatCurrency(tenant.rentAmount * 1.015)}</span>
                  </div>
                </CardContent>
              </Card>

              <div className="bg-primary/5 rounded-xl p-4 flex gap-3 text-sm border border-primary/20">
                <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
                <p className="text-muted-foreground">Payments are securely processed by Paystack and protected with 256-bit encryption.</p>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="md:col-span-3">
              <Card>
                <CardHeader>
                  <CardTitle>Payment Method</CardTitle>
                  <CardDescription>Select how you want to pay.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="card" onValueChange={(v) => setPaymentMethod(v as any)} className="w-full">
                    <TabsList className="grid w-full grid-cols-2 mb-6">
                      <TabsTrigger value="card" className="flex gap-2"><CreditCard className="w-4 h-4" /> Card</TabsTrigger>
                      <TabsTrigger value="transfer" className="flex gap-2"><Building2 className="w-4 h-4" /> Bank Transfer</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="card">
                      <form onSubmit={handlePayment} className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="card-name">Name on Card</Label>
                          <Input id="card-name" placeholder="Jane Doe" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="card-number">Card Number</Label>
                          <div className="relative">
                            <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input id="card-number" placeholder="0000 0000 0000 0000" className="pl-9" required maxLength={19} />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="expiry">Expiry (MM/YY)</Label>
                            <Input id="expiry" placeholder="MM/YY" required maxLength={5} />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cvv">CVV</Label>
                            <Input id="cvv" placeholder="123" required maxLength={4} type="password" />
                          </div>
                        </div>
                        <Button className="w-full mt-4 h-12 text-lg" disabled={isProcessing}>
                          {isProcessing ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : 'Pay Now'}
                          {!isProcessing && <ArrowRight className="w-5 h-5 ml-2" />}
                        </Button>
                      </form>
                    </TabsContent>

                    <TabsContent value="transfer">
                      <div className="space-y-6">
                        <div className="bg-muted p-6 rounded-xl border text-center space-y-4">
                          <Banknote className="w-8 h-8 mx-auto text-primary" />
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">Transfer exactly</p>
                            <p className="text-2xl font-bold">{formatCurrency(tenant.rentAmount * 1.015)}</p>
                          </div>
                          <div className="pt-4 border-t space-y-3">
                             <div className="flex justify-between text-sm">
                               <span className="text-muted-foreground">Bank</span>
                               <span className="font-semibold">Guaranty Trust Bank</span>
                             </div>
                             <div className="flex justify-between text-sm">
                               <span className="text-muted-foreground">Account Name</span>
                               <span className="font-semibold">RentFlow - Pstk</span>
                             </div>
                             <div className="flex justify-between items-center text-sm">
                               <span className="text-muted-foreground">Account Number</span>
                               <span className="font-mono font-bold text-lg bg-background px-2 py-1 rounded">0123456789</span>
                             </div>
                          </div>
                        </div>
                        
                        <p className="text-sm text-center text-muted-foreground">
                          This account number expires in <span className="font-semibold text-foreground">30:00</span> minutes.
                        </p>
                        
                        <Button className="w-full h-12" variant="outline" onClick={handlePayment} disabled={isProcessing}>
                          {isProcessing ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : "I've sent the money"}
                        </Button>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
