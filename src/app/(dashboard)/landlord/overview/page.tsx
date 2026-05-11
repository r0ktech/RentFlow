"use client";

import { motion } from 'framer-motion';
import { 
  Building, Users, Wallet, ArrowUpRight, TrendingUp, AlertCircle 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line 
} from 'recharts';

import { mockProperties, mockTenants, mockPayments } from '@/mock/data';

const revenueData = [
  { name: 'Jan', total: 4500000 },
  { name: 'Feb', total: 5200000 },
  { name: 'Mar', total: 5000000 },
  { name: 'Apr', total: 7500000 },
  { name: 'May', total: 8200000 },
  { name: 'Jun', total: 7800000 },
];

export default function LandlordOverview() {
  const totalProperties = mockProperties.length;
  const totalUnits = mockProperties.reduce((acc, p) => acc + p.totalUnits, 0);
  const occupiedUnits = mockProperties.reduce((acc, p) => acc + p.occupiedUnits, 0);
  const occupancyRate = totalUnits > 0 ? Math.round((occupiedUnits / totalUnits) * 100) : 0;
  
  const revenue = revenueData[revenueData.length - 1].total;
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
          <p className="text-muted-foreground mt-1">Here's what's happening with your properties today.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">Download Report</Button>
          <Button>Add Property</Button>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue (Monthly)</CardTitle>
            <Wallet className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(revenue)}</div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center">
              <span className="text-emerald-500 flex items-center mr-1">
                <ArrowUpRight className="w-3 h-3 mr-0.5" />
                +12.5%
              </span> 
              from last month
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Properties</CardTitle>
            <Building className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProperties}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Spread across {totalUnits} units in total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Occupancy Rate</CardTitle>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{occupancyRate}%</div>
            <div className="mt-2 h-2 w-full bg-muted rounded-full overflow-hidden">
               <div className="h-full bg-primary" style={{ width: `${occupancyRate}%` }}></div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {occupiedUnits} out of {totalUnits} units rented
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Tenants</CardTitle>
            <Users className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockTenants.filter(t => t.status === 'Active').length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {mockTenants.filter(t => t.status === 'Pending').length} pending leases
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly rent collection performance across all properties.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted))" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    className="text-xs text-muted-foreground mt-2" 
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    className="text-xs text-muted-foreground"
                    tickFormatter={(value) => `₦${value / 1000000}M`}
                  />
                  <RechartsTooltip 
                    cursor={{ fill: 'hsl(var(--muted))' }}
                    contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                    formatter={(value: any) => [`₦${(value || 0).toLocaleString()}`, "Revenue"]}
                  />
                  <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 hover:shadow-sm transition-shadow">
          <CardHeader>
            <CardTitle>Upcoming Payments</CardTitle>
            <CardDescription>Rent due in the next 30 days.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {mockTenants.map((tenant, i) => (
                <div key={tenant.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium leading-none mb-1">
                        Unit {tenant.unitId.replace('unit_', '').toUpperCase()} - {mockProperties.find(p => p.id === tenant.propertyId)?.name}
                      </p>
                      <p className="text-xs text-muted-foreground flex items-center">
                        <AlertCircle className="w-3 h-3 mr-1" />
                        Due: {new Date(tenant.nextPaymentDue).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="font-medium text-sm">
                    {formatCurrency(tenant.rentAmount)}
                  </div>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-4 text-primary hover:text-primary/90">
              View All Approaching Due Dates
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
