"use client";

import { motion } from 'framer-motion';
import { Download, Filter, Search, ArrowUpRight, Clock, CheckCircle2, TrendingUp, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatCurrency, formatDate } from '@/lib/utils';
import { mockPayments, mockTenants, mockProperties } from '@/mock/data';

export default function PaymentsPage() {
  const totalCollected = mockPayments.filter(p => p.status === 'Completed').reduce((acc, p) => acc + p.amount, 0);
  const pendingAmount = mockPayments.filter(p => p.status === 'Pending').reduce((acc, p) => acc + p.amount, 0);

  return (
    <div className="space-y-6 flex flex-col min-h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Payments</h1>
          <p className="text-muted-foreground mt-1">Track rent payments, outstanding balances, and financial records.</p>
        </div>
        <Button variant="outline" className="shrink-0 gap-2">
           <Download className="w-4 h-4" /> Export CSV
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-primary text-primary-foreground border-none">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-primary-foreground/80">Total Collected YTD</CardTitle>
            <DollarSign className="w-4 h-4 opacity-80" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalCollected)}</div>
            <p className="text-xs text-primary-foreground/70 mt-1 flex items-center">
              <TrendingUp className="w-3 h-3 mr-1" /> On track for yearly goal
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Payments</CardTitle>
            <Clock className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(pendingAmount)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              From {mockPayments.filter(p => p.status === 'Pending').length} tenants
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recent Transactions</CardTitle>
            <CheckCircle2 className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockPayments.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Processed in the last 30 days
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center gap-4 shrink-0 mt-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input placeholder="Search payment reference..." className="pl-9" />
        </div>
        <Button variant="outline" className="gap-2 shrink-0">
           <Filter className="w-4 h-4" /> Filter Status
        </Button>
      </div>

      <Card className="flex-1 mt-4">
         <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b">
              <tr>
                <th className="px-6 py-4 font-medium">Tenant & Property</th>
                <th className="px-6 py-4 font-medium">Amount</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Method</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 text-right">Reference</th>
              </tr>
            </thead>
            <tbody>
              {mockPayments.map((payment) => {
                const tenant = mockTenants.find(t => t.id === payment.tenantId);
                const property = mockProperties.find(p => p.id === payment.propertyId);
                
                return (
                  <tr key={payment.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium">Tenant {tenant?.id.slice(-3)}</div>
                      <div className="text-xs text-muted-foreground">{property?.name}</div>
                    </td>
                    <td className="px-6 py-4 font-medium">
                      {formatCurrency(payment.amount)}
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={payment.status === 'Completed' ? 'default' : payment.status === 'Pending' ? 'secondary' : 'destructive'} 
                             className={payment.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 shadow-none border-none' : ''}>
                        {payment.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {payment.method}
                    </td>
                    <td className="px-6 py-4">
                      {formatDate(payment.date)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center text-xs font-mono bg-muted px-2 py-1 rounded">
                         {payment.reference}
                      </div>
                    </td>
                  </tr>
                )}
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
