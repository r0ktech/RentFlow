"use client";

import { useState } from 'react';
import { Save, User, Bell, Lock, Globe, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuthStore } from '@/store/useAuthStore';

export default function LandlordSettingsPage() {
  const { user } = useAuthStore();
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account preferences and configurations.</p>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="mb-6 bg-muted/50 w-full justify-start overflow-x-auto rounded-xl h-14 p-1">
          <TabsTrigger value="profile" className="flex gap-2 rounded-lg data-[state=active]:bg-background"><User className="w-4 h-4" /> Profile</TabsTrigger>
          <TabsTrigger value="business" className="flex gap-2 rounded-lg data-[state=active]:bg-background"><Building className="w-4 h-4" /> Business Info</TabsTrigger>
          <TabsTrigger value="notifications" className="flex gap-2 rounded-lg data-[state=active]:bg-background"><Bell className="w-4 h-4" /> Notifications</TabsTrigger>
          <TabsTrigger value="security" className="flex gap-2 rounded-lg data-[state=active]:bg-background"><Lock className="w-4 h-4" /> Security</TabsTrigger>
        </TabsList>
        
        <TabsContent value="profile">
           <form onSubmit={handleSave}>
              <Card>
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>Update your personal details and public profile.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                   <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b">
                      <Avatar className="w-24 h-24 border-4 border-muted">
                        <AvatarImage src={user?.avatar} />
                        <AvatarFallback className="text-2xl">{user?.name?.charAt(0) || 'U'}</AvatarFallback>
                      </Avatar>
                      <div className="flex gap-3">
                         <Button type="button" variant="outline">Change Avatar</Button>
                         <Button type="button" variant="ghost" className="text-destructive hover:text-destructive hover:bg-destructive/10">Remove</Button>
                      </div>
                   </div>
                   
                   <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                         <Label htmlFor="firstName">Full Name</Label>
                         <Input id="firstName" defaultValue={user?.name || ''} />
                      </div>
                      <div className="space-y-2">
                         <Label htmlFor="email">Email Address</Label>
                         <Input id="email" type="email" defaultValue={user?.email || ''} />
                      </div>
                      <div className="space-y-2">
                         <Label htmlFor="phone">Phone Number</Label>
                         <Input id="phone" type="tel" defaultValue="+234 800 123 4567" />
                      </div>
                      <div className="space-y-2">
                         <Label htmlFor="timezone">Timezone</Label>
                         <select className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary">
                            <option>West Africa Time (WAT)</option>
                            <option>Central Africa Time (CAT)</option>
                            <option>Greenwich Mean Time (GMT)</option>
                         </select>
                      </div>
                   </div>
                </CardContent>
                <CardFooter className="border-t px-6 py-4 flex justify-end">
                   <Button type="submit" disabled={isSaving}>
                      {isSaving ? "Saving..." : "Save Changes"}
                   </Button>
                </CardFooter>
              </Card>
           </form>
        </TabsContent>

        <TabsContent value="business">
           <Card>
             <CardHeader>
               <CardTitle>Business Information</CardTitle>
               <CardDescription>Details shown on tenant leases and invoices.</CardDescription>
             </CardHeader>
             <CardContent className="space-y-4">
                <div className="space-y-2">
                   <Label>Company Name</Label>
                   <Input defaultValue="Chinedu Okeke Properties Ltd" />
                </div>
                <div className="space-y-2">
                   <Label>Business Address</Label>
                   <Input defaultValue="Plot 12, Phase 1, Lekki" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                   <div className="space-y-2">
                      <Label>Tax ID / TIN</Label>
                      <Input defaultValue="TIN-938472918" type="password" />
                   </div>
                   <div className="space-y-2">
                      <Label>Primary Bank Account</Label>
                      <div className="flex items-center gap-2">
                         <Globe className="w-5 h-5 text-muted-foreground" />
                         <span className="font-medium text-sm">Guaranty Trust Bank (**** 5678)</span>
                         <Button variant="link" size="sm" className="ml-auto">Edit</Button>
                      </div>
                   </div>
                </div>
             </CardContent>
           </Card>
        </TabsContent>

        <TabsContent value="notifications">
           <Card>
             <CardHeader>
               <CardTitle>Notifications</CardTitle>
               <CardDescription>Choose how and when you want to be alerted.</CardDescription>
             </CardHeader>
             <CardContent className="space-y-6">
                <div className="space-y-4">
                   <h3 className="font-medium text-sm">Rent & Payments</h3>
                   <div className="flex items-center justify-between">
                      <div>
                         <p className="font-medium">Rent Payment Received</p>
                         <p className="text-sm text-muted-foreground">Get notified when a tenant pays rent.</p>
                      </div>
                      <input type="checkbox" className="toggle" defaultChecked />
                   </div>
                   <div className="flex items-center justify-between">
                      <div>
                         <p className="font-medium">Overdue Rent Alerts</p>
                         <p className="text-sm text-muted-foreground">Get notified when rent passes due date.</p>
                      </div>
                      <input type="checkbox" className="toggle" defaultChecked />
                   </div>
                </div>
                <div className="h-px w-full bg-border"></div>
                <div className="space-y-4">
                   <h3 className="font-medium text-sm">Maintenance</h3>
                   <div className="flex items-center justify-between">
                      <div>
                         <p className="font-medium">New Requests</p>
                         <p className="text-sm text-muted-foreground">When a tenant submits a repair request.</p>
                      </div>
                      <input type="checkbox" className="toggle" defaultChecked />
                   </div>
                </div>
             </CardContent>
           </Card>
        </TabsContent>

        <TabsContent value="security">
           <Card>
             <CardHeader>
               <CardTitle>Security</CardTitle>
               <CardDescription>Protect your property management account.</CardDescription>
             </CardHeader>
             <CardContent className="space-y-4">
                <div className="space-y-2">
                   <Label>Current Password</Label>
                   <Input type="password" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                   <div className="space-y-2">
                      <Label>New Password</Label>
                      <Input type="password" />
                   </div>
                   <div className="space-y-2">
                      <Label>Confirm New Password</Label>
                      <Input type="password" />
                   </div>
                </div>
                <Button className="mt-2">Update Password</Button>

                <div className="mt-8 p-4 border rounded-xl flex items-center justify-between bg-muted/20">
                   <div>
                      <h4 className="font-medium flex items-center gap-2"><Lock className="w-4 h-4 text-emerald-500" /> Two-Factor Authentication</h4>
                      <p className="text-sm text-muted-foreground mt-1 text-balance">Add an extra layer of security to your account.</p>
                   </div>
                   <Button variant="outline">Enable 2FA</Button>
                </div>
             </CardContent>
           </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
