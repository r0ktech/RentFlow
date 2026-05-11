"use client";

import { Download, FileText, Search, CreditCard, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { formatCurrency, formatDate } from '@/lib/utils';
import { mockPayments } from '@/mock/data';

export default function TenantReceiptsPage() {
  const completedPayments = mockPayments.filter(p => p.status === 'Completed' && p.tenantId === 'ten_101'); // Filter just for mock tenant 101

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Receipts</h1>
          <p className="text-muted-foreground mt-1">Download and view your past payment records.</p>
        </div>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input placeholder="Search receipts by reference..." className="pl-9" />
      </div>

      <div className="grid gap-4 mt-6">
        {completedPayments.length > 0 ? completedPayments.map((payment) => (
          <Card key={payment.id} className="hover:shadow-md transition-shadow group">
            <CardContent className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{formatCurrency(payment.amount)}</h3>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm text-muted-foreground mt-1">
                     <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {formatDate(payment.date)}</span>
                     <span className="hidden sm:inline text-border">•</span>
                     <span className="flex items-center gap-1.5"><CreditCard className="w-3.5 h-3.5" /> {payment.method}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 border-t sm:border-t-0 pt-4 sm:pt-0 shrink-0">
                 <div className="text-sm font-mono bg-muted px-2 py-1 rounded hidden md:block">
                   Ref: {payment.reference}
                 </div>
                 <Button variant="outline" className="w-full sm:w-auto gap-2">
                   <Download className="w-4 h-4" /> Download PDF
                 </Button>
              </div>
            </CardContent>
          </Card>
        )) : (
          <div className="text-center py-12 border-2 border-dashed rounded-xl bg-muted/10">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                 <FileText className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-1">No receipts yet</h3>
              <p className="text-muted-foreground">Your approved payment receipts will appear here.</p>
           </div>
        )}
      </div>
    </div>
  );
}
