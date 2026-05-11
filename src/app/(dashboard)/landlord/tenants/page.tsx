"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, MoreHorizontal, Mail, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { formatCurrency } from '@/lib/utils';
import { mockTenants, mockProperties } from '@/mock/data';

export default function TenantsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6 flex flex-col h-[calc(100vh-100px)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tenants</h1>
          <p className="text-muted-foreground mt-1">View and manage the people living in your properties.</p>
        </div>
        <Button className="shrink-0 gap-2">
           <Plus className="w-4 h-4" /> Add Tenant
        </Button>
      </div>

      <div className="flex items-center gap-4 shrink-0 mt-2">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input 
            placeholder="Search by name, email, or unit..." 
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" className="gap-2">
           <Filter className="w-4 h-4" /> Filters
        </Button>
      </div>

      <motion.div 
        className="rounded-xl border bg-card shadow-sm flex-1 overflow-hidden flex flex-col mt-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b">
              <tr>
                <th className="px-6 py-4 font-medium">Tenant</th>
                <th className="px-6 py-4 font-medium">Property & Unit</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Rent Amount</th>
                <th className="px-6 py-4 font-medium">Next Due</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockTenants.map((tenant) => {
                const property = mockProperties.find(p => p.id === tenant.propertyId);
                const isLate = new Date(tenant.nextPaymentDue) < new Date();
                
                return (
                  <tr key={tenant.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarFallback className="bg-primary/10 text-primary font-medium">
                            {tenant.id.slice(-1)}T
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">Tenant {tenant.id.slice(-3)}</p>
                          <p className="text-xs text-muted-foreground">tenant{tenant.id.slice(-3)}@demo.com</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium">{property?.name || 'Unknown'}</div>
                      <div className="text-xs text-muted-foreground">Unit {tenant.unitId.split('_')[1].toUpperCase()}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={tenant.status === 'Active' ? 'default' : tenant.status === 'Pending' ? 'secondary' : 'outline'} 
                             className={tenant.status === 'Active' ? 'bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 shadow-none border-none' : ''}>
                        {tenant.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-medium">
                      {formatCurrency(tenant.rentAmount)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`p-1.5 px-2.5 rounded-md inline-block text-xs font-medium ${
                        isLate 
                          ? 'bg-destructive/10 text-destructive' 
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {new Date(tenant.nextPaymentDue).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger className="inline-flex items-center justify-center h-8 w-8 hover:bg-muted rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                            <MoreHorizontal className="w-4 h-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem><Mail className="w-4 h-4 mr-2" /> Send Email</DropdownMenuItem>
                          <DropdownMenuItem><MessageSquare className="w-4 h-4 mr-2" /> Message</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>View Profile</DropdownMenuItem>
                          <DropdownMenuItem>View Lease Document</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                )}
              )}
            </tbody>
          </table>
          {mockTenants.length === 0 && (
            <div className="p-8 text-center text-muted-foreground">
              No tenants found.
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
