"use client";

import { Download, Home, FileSignature, MapPin, Calendar, Clock, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatCurrency, formatDate } from '@/lib/utils';
import { mockTenants, mockProperties } from '@/mock/data';

export default function TenantLeasePage() {
  const tenant = mockTenants[0]; // Filter just for mock tenant 101
  const property = mockProperties.find(p => p.id === tenant.propertyId);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Lease Details</h1>
          <p className="text-muted-foreground mt-1">Review your current residential agreement.</p>
        </div>
        <Button className="shrink-0 gap-2">
           <Download className="w-4 h-4" /> Download Lease Agreement
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3 mt-6">
        <Card className="md:col-span-2">
           <CardHeader>
             <CardTitle className="flex items-center gap-2">
                <FileSignature className="w-5 h-5 text-primary" /> Active Lease Agreement
             </CardTitle>
             <CardDescription>Term details and conditions for your current residence.</CardDescription>
           </CardHeader>
           <CardContent className="space-y-6">
              <div className="flex items-center gap-4 p-4 border rounded-xl bg-muted/20">
                 <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Home className="w-8 h-8 text-primary" />
                 </div>
                 <div>
                    <h3 className="font-bold text-xl">{property?.name}</h3>
                    <p className="text-muted-foreground flex items-center gap-1 mt-1"><MapPin className="w-3.5 h-3.5" /> {property?.address}</p>
                 </div>
                 <div className="ml-auto">
                    <Badge variant="outline" className="text-sm px-3 py-1 bg-background shadow-sm">Unit {tenant.unitId.replace('unit_', '').toUpperCase()}</Badge>
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                 <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1 uppercase tracking-wider flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Start Date</p>
                    <p className="font-bold text-lg">{formatDate(tenant.leaseStart)}</p>
                 </div>
                 <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1 uppercase tracking-wider flex items-center gap-1.5"><Clock className="w-4 h-4" /> End Date</p>
                    <p className="font-bold text-lg">{formatDate(tenant.leaseEnd)}</p>
                 </div>
                 <div className="col-span-2 pt-6 border-t">
                    <p className="text-sm font-medium text-muted-foreground mb-1 uppercase tracking-wider flex items-center gap-1.5"><CreditCard className="w-4 h-4" /> Rent Amount</p>
                    <div className="flex items-end gap-2">
                      <span className="font-bold text-3xl">{formatCurrency(tenant.rentAmount)}</span>
                      <span className="text-muted-foreground mb-1">/ year</span>
                    </div>
                 </div>
                 <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1 mt-2">Next Payment Due</p>
                    <p className="font-semibold">{formatDate(tenant.nextPaymentDue)}</p>
                 </div>
                 <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1 mt-2">Status</p>
                    <Badge className="bg-emerald-500 hover:bg-emerald-600 shadow-none border-none">Active Lease</Badge>
                 </div>
              </div>
           </CardContent>
        </Card>

        <div className="space-y-6">
           <Card>
              <CardHeader>
                <CardTitle className="text-base">Landlord Information</CardTitle>
              </CardHeader>
              <CardContent>
                 <div className="space-y-4">
                    <div>
                       <p className="text-sm text-muted-foreground">Name / Company</p>
                       <p className="font-medium">Chinedu Okeke Properties</p>
                    </div>
                    <div>
                       <p className="text-sm text-muted-foreground">Contact Email</p>
                       <p className="font-medium text-primary hover:underline cursor-pointer">chinedu@rentflow.demo</p>
                    </div>
                    <div>
                       <p className="text-sm text-muted-foreground">Emergency Support</p>
                       <p className="font-medium">+234 800 123 4567</p>
                    </div>
                 </div>
              </CardContent>
           </Card>

           <Card className="bg-muted/30">
              <CardContent className="p-6 text-center">
                 <p className="text-sm mb-4">Are you moving out soon?</p>
                 <Button variant="outline" className="w-full">Submit Move-Out Notice</Button>
                 <p className="text-xs text-muted-foreground mt-3 text-balance">Notices must be submitted at least 30 days before moving out.</p>
              </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}
