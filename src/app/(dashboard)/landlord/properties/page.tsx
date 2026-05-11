"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Building, MapPin, MoreVertical, Plus, Edit, Trash2, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

import { mockProperties } from '@/mock/data';

export default function PropertiesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Properties</h1>
          <p className="text-muted-foreground mt-1">Manage all your buildings and units.</p>
        </div>
        <Button className="shrink-0 gap-2">
           <Plus className="w-4 h-4" /> Add Property
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
        {mockProperties.map((property, idx) => (
          <motion.div
            key={property.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.1 }}
          >
            <Card className="overflow-hidden hover:shadow-md transition-all group border-muted">
              <div className="relative h-48 w-full overflow-hidden bg-muted">
                {property.imageUrl ? (
                  <img src={property.imageUrl} alt={property.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Building className="w-12 h-12 text-muted-foreground/30" />
                  </div>
                )}
                <div className="absolute top-3 left-3">
                  <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm shadow-sm">{property.type}</Badge>
                </div>
                <div className="absolute top-3 right-3">
                  <DropdownMenu>
                    <DropdownMenuTrigger className="inline-flex items-center justify-center h-8 w-8 bg-background/80 backdrop-blur-sm rounded-full shadow-sm hover:bg-background focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                      <MoreVertical className="w-4 h-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-[160px]">
                      <DropdownMenuItem><Edit className="w-4 h-4 mr-2" /> Edit Property</DropdownMenuItem>
                      <DropdownMenuItem><Eye className="w-4 h-4 mr-2" /> View Units</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive focus:bg-destructive/10"><Trash2 className="w-4 h-4 mr-2" /> Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
              <CardContent className="pt-5 pb-4">
                <h3 className="font-bold text-xl mb-1 truncate" title={property.name}>{property.name}</h3>
                <p className="text-muted-foreground text-sm flex items-center gap-1.5 mb-4 truncate" title={property.address}>
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  {property.address}
                </p>
                <div className="flex justify-between items-center py-3 border-y border-dashed">
                  <div className="text-center">
                    <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider mb-1">Total Units</p>
                    <p className="font-semibold">{property.totalUnits}</p>
                  </div>
                  <div className="w-px h-8 bg-border"></div>
                  <div className="text-center">
                    <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider mb-1">Occupied</p>
                    <p className="font-semibold text-primary">{property.occupiedUnits}</p>
                  </div>
                  <div className="w-px h-8 bg-border"></div>
                  <div className="text-center">
                    <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider mb-1">Vacant</p>
                    <p className="font-semibold">{property.totalUnits - property.occupiedUnits}</p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="bg-muted/30 pt-3 pb-3">
                <Button variant="link" className="w-full text-primary hover:no-underline font-medium p-0 h-auto flex items-center justify-between">
                  Manage Property <Eye className="w-4 h-4 ml-2" />
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
        
        {/* Empty State / Add New Block */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.3, delay: mockProperties.length * 0.1 }}
           className="h-full min-h-[350px]"
        >
          <Button variant="outline" className="w-full h-full border-dashed border-2 hover:border-primary hover:bg-primary/5 flex flex-col items-center justify-center gap-4 text-muted-foreground hover:text-primary transition-all">
             <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary/20 transition-colors">
               <Plus className="w-8 h-8" />
             </div>
             <div className="text-lg font-medium">Add New Property</div>
             <span className="text-sm font-normal max-w-[200px] text-center text-balance">Expand your portfolio by adding a new residential or commercial property.</span>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
