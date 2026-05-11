"use client";

import { motion } from 'framer-motion';
import { Home, Calendar, Clock, AlertTriangle, FileText, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatCurrency, formatDate } from '@/lib/utils';
import { mockTenants, mockProperties, mockPayments } from '@/mock/data';
import Link from 'next/link';

export default function TenantOverviewPage() {
  // Let's use the first tenant for mock purposes
  const tenant = mockTenants[0];
  const property = mockProperties.find(p => p.id === tenant.propertyId);
  const recentPayment = mockPayments.find(p => p.tenantId === tenant.id);
  
  const daysUntilDue = Math.ceil((new Date(tenant.nextPaymentDue).getTime() - new Date().getTime()) / (1000 * 3600 * 24));
  const isDueSoon = daysUntilDue <= 14 && daysUntilDue > 0;
  const isOverdue = daysUntilDue < 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome Home</h1>
          <p className="text-muted-foreground mt-1">Here's the current status of your lease and payments.</p>
        </div>
        <div className="flex items-center gap-2">
           {daysUntilDue <= 30 && (
             <Link href="/tenant/pay-rent">
               <Button className="shrink-0">Pay Rent Now</Button>
             </Link>
           )}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* Next Payment Card - Important */}
        <Card className={`relative overflow-hidden ${isOverdue ? 'border-destructive' : isDueSoon ? 'border-amber-500' : ''}`}>
          <div className={`absolute top-0 right-0 w-32 h-32 transform translate-x-12 -translate-y-12 rounded-full opacity-10 ${isOverdue ? 'bg-destructive' : isDueSoon ? 'bg-amber-500' : 'bg-primary'}`}></div>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Next Payment Due</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold mb-2`}>{formatCurrency(tenant.rentAmount)}</div>
            <div className="flex items-center gap-2">
              <span className={`px-2.5 py-1 text-xs font-semibold rounded-md ${
                isOverdue ? 'bg-destructive/10 text-destructive' : 
                isDueSoon ? 'bg-amber-500/10 text-amber-600' : 
                'bg-emerald-500/10 text-emerald-600'
              }`}>
                {isOverdue ? `${Math.abs(daysUntilDue)} days overdue` : `${daysUntilDue} days left`}
              </span>
              <span className="text-xs text-muted-foreground">
                Due {formatDate(tenant.nextPaymentDue)}
              </span>
            </div>
          </CardContent>
        </Card>
        
        {/* Lease Info */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Current Lease</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-xl">
                 <Home className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-lg">{property?.name}</p>
                <p className="text-sm text-muted-foreground">Unit {tenant.unitId.replace('unit_', '').toUpperCase()}</p>
                <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1 border-t pt-2 border-dashed">
                  <Calendar className="w-3 h-3" /> Ends: {formatDate(tenant.leaseEnd)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notices */}
        <Card className="bg-muted/30">
          <CardHeader className="pb-2">
             <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                Recent Notices
             </CardTitle>
          </CardHeader>
          <CardContent>
             <div className="space-y-3">
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-medium">Scheduled Maintenance</p>
                  <p className="text-xs text-muted-foreground">Water supply will be briefy interrupted tomorrow from 1PM - 2PM.</p>
                </div>
             </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="space-y-1">
               <CardTitle>Recent Payments</CardTitle>
               <CardDescription>Your last 3 payment records</CardDescription>
            </div>
            <Link href="/tenant/receipts" className="text-sm font-medium text-primary hover:underline flex items-center">
              View All <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </CardHeader>
          <CardContent>
            {recentPayment ? (
               <div className="flex items-center justify-between py-3 border-b last:border-0 hover:bg-muted/20 px-2 rounded-lg transition-colors">
                  <div className="flex items-center gap-3">
                     <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                       <FileText className="w-5 h-5 text-emerald-600" />
                     </div>
                     <div>
                       <p className="text-sm font-medium">{formatCurrency(recentPayment.amount)}</p>
                       <p className="text-xs text-muted-foreground">{recentPayment.method} • {formatDate(recentPayment.date)}</p>
                     </div>
                  </div>
                  <Button variant="outline" size="sm">Receipt</Button>
               </div>
            ) : (
               <p className="text-sm text-muted-foreground text-center py-6">No recent payments found.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Need Help?</CardTitle>
            <CardDescription>Quick actions for common requests</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="h-auto flex-col py-6 hover:bg-primary/5 hover:border-primary/50 transition-colors gap-3 justify-center">
                   <Clock className="w-6 h-6 text-muted-foreground" />
                   <span className="font-medium text-sm">Request Extension</span>
                </Button>
                <Link href="/tenant/maintenance" passHref legacyBehavior>
                  <Button variant="outline" className="h-auto flex-col py-6 hover:bg-primary/5 hover:border-primary/50 transition-colors gap-3 justify-center w-full">
                     <AlertTriangle className="w-6 h-6 text-muted-foreground" />
                     <span className="font-medium text-sm">Report Issue</span>
                  </Button>
                </Link>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
