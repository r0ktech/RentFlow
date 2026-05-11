"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Wrench, FileUp, Clock, Plus, Loader2, MessageSquare, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "@/components/ui/sheet";
import { mockMaintenance } from '@/mock/data';

export default function MaintenancePage() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSheetOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Maintenance</h1>
          <p className="text-muted-foreground mt-1">Report issues and track repair progress.</p>
        </div>
        <Button onClick={() => setIsSheetOpen(true)} className="shrink-0 gap-2">
           <Plus className="w-4 h-4" /> New Request
        </Button>
      </div>

      <div className="grid gap-6 mt-4">
        {mockMaintenance.map((req, idx) => (
           <motion.div
             key={req.id}
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.3, delay: idx * 0.1 }}
           >
             <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                   <div className="flex flex-col md:flex-row gap-6">
                      <div className="shrink-0">
                         <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                           req.status === 'Open' ? 'bg-amber-500/10 text-amber-500' :
                           req.status === 'In Progress' ? 'bg-blue-500/10 text-blue-500' :
                           'bg-emerald-500/10 text-emerald-500'
                         }`}>
                           <Wrench className="w-6 h-6" />
                         </div>
                      </div>
                      
                      <div className="flex-1 space-y-3">
                         <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                            <div>
                              <h3 className="text-lg font-bold">{req.title}</h3>
                              <p className="text-sm text-muted-foreground mt-1">{req.description}</p>
                            </div>
                            <Badge variant={req.status === 'Resolved' ? 'default' : 'secondary'} 
                                   className={req.status === 'Open' ? 'bg-amber-500/10 text-amber-600 hover:bg-amber-500/20' : 
                                              req.status === 'In Progress' ? 'bg-blue-500/10 text-blue-600 hover:bg-blue-500/20' : 
                                              'bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20'}>
                              {req.status}
                            </Badge>
                         </div>
                         
                         <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground pt-3 border-t">
                            <span className="flex items-center gap-1.5 font-medium">
                              <AlertTriangle className={`w-3.5 h-3.5 ${req.priority === 'High' ? 'text-destructive' : ''}`} />
                              {req.priority} Priority
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5" />
                              Reported: {new Date(req.createdAt).toLocaleDateString()}
                            </span>
                         </div>
                      </div>
                      
                      <div className="flex md:flex-col gap-2 shrink-0 border-t md:border-t-0 md:border-l pt-4 md:pt-0 md:pl-6 justify-center">
                         <Button variant="outline" size="sm" className="w-full gap-2">
                            <MessageSquare className="w-4 h-4" /> Updates
                         </Button>
                      </div>
                   </div>
                </CardContent>
             </Card>
           </motion.div>
        ))}

        {mockMaintenance.length === 0 && (
           <div className="text-center py-12 border-2 border-dashed rounded-xl bg-muted/10">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                 <Wrench className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-1">No maintenance requests</h3>
              <p className="text-muted-foreground">You haven't reported any issues yet.</p>
           </div>
        )}
      </div>

      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent className="w-full sm:max-w-md overflow-y-auto">
          <SheetHeader>
            <SheetTitle>New Maintenance Request</SheetTitle>
            <SheetDescription>
              Please provide details about the issue. We'll send someone to check it out.
            </SheetDescription>
          </SheetHeader>
          
          <form onSubmit={handleSubmit} className="space-y-6 mt-6">
            <div className="space-y-2">
              <Label htmlFor="title">Issue Title</Label>
              <Input id="title" placeholder="e.g. Leaking faucet in the kitchen" required />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select defaultValue="plumbing">
                <SelectTrigger>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="plumbing">Plumbing</SelectItem>
                  <SelectItem value="electrical">Electrical</SelectItem>
                  <SelectItem value="hvac">AC & Heating</SelectItem>
                  <SelectItem value="appliances">Appliances</SelectItem>
                  <SelectItem value="structural">Structural</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="priority">Priority</Label>
              <Select defaultValue="medium">
                <SelectTrigger>
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low - When convenient</SelectItem>
                  <SelectItem value="medium">Medium - Fix soon</SelectItem>
                  <SelectItem value="high">High - Urgent / Emergency</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Detailed Description</Label>
              <Textarea 
                id="description" 
                placeholder="Explain the issue in detail. When did it start? How bad is it?" 
                className="min-h-[120px]"
                required
              />
            </div>
            
            <div className="border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-muted/30 transition-colors cursor-pointer">
               <FileUp className="w-8 h-8 text-muted-foreground mb-4" />
               <p className="font-medium text-sm">Click to upload photos</p>
               <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 5MB</p>
            </div>

            <SheetFooter className="mt-8 pt-4 border-t">
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : 'Submit Request'}
              </Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>
    </div>
  );
}
