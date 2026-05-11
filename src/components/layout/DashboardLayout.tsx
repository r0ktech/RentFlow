"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  Building, Users, CreditCard, Settings, Home, 
  Menu, Bell, Search, LogOut, ChevronDown, Wrench, FileText
} from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

interface NavItem {
  icon: React.ElementType;
  label: string;
  href: string;
}

const landlordNav: NavItem[] = [
  { icon: Home, label: 'Overview', href: '/landlord/overview' },
  { icon: Building, label: 'Properties', href: '/landlord/properties' },
  { icon: Users, label: 'Tenants', href: '/landlord/tenants' },
  { icon: CreditCard, label: 'Payments', href: '/landlord/payments' },
  { icon: Settings, label: 'Settings', href: '/landlord/settings' },
];

const tenantNav: NavItem[] = [
  { icon: Home, label: 'Overview', href: '/tenant/overview' },
  { icon: CreditCard, label: 'Pay Rent', href: '/tenant/pay-rent' },
  { icon: FileText, label: 'Receipts', href: '/tenant/receipts' },
  { icon: FileText, label: 'Lease Details', href: '/tenant/lease' },
  { icon: Wrench, label: 'Maintenance', href: '/tenant/maintenance' },
];

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  
  const isLandlord = user?.role === 'LANDLORD';
  const navItems = isLandlord ? landlordNav : tenantNav;

  const NavLinks = () => (
    <div className="space-y-1">
      {navItems.map((item) => {
        const isActive = pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setIsMobileOpen(false)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
              isActive 
                ? 'bg-primary/10 text-primary font-medium' 
                : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
            }`}
          >
            <item.icon className={`w-5 h-5 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
            {item.label}
          </Link>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen bg-muted/20 flex w-full">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col fixed inset-y-0 z-50 bg-card border-r">
        <div className="h-16 flex items-center px-6 border-b">
          <Link href="/" className="flex items-center gap-2">
             <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
               <Home className="w-5 h-5 text-primary-foreground" />
             </div>
             <span className="text-xl font-bold tracking-tight">RentFlow</span>
          </Link>
        </div>
        <div className="flex-1 overflow-y-auto py-4 px-4">
           <div className="text-xs font-semibold text-muted-foreground tracking-wider mb-4 px-3 uppercase">
             {isLandlord ? 'Landlord Dashboard' : 'Tenant Portal'}
           </div>
           <NavLinks />
        </div>
        <div className="p-4 border-t">
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-3 w-full p-2 hover:bg-muted/50 rounded-lg transition-colors text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                <Avatar className="w-9 h-9 border">
                  <AvatarImage src={user?.avatar} />
                  <AvatarFallback>{user?.name?.charAt(0) || 'U'}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{user?.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{user?.email}</div>
                </div>
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[200px]">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile Settings</DropdownMenuItem>
              <DropdownMenuItem>Help & Support</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={logout} className="text-destructive focus:bg-destructive/10 cursor-pointer">
                <LogOut className="w-4 h-4 mr-2" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col md:pl-64 min-h-screen">
        {/* Top Header */}
        <header className="h-16 flex items-center justify-between px-4 sm:px-6 md:px-8 border-b bg-card/50 backdrop-blur-md sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
              <SheetTrigger className="md:hidden inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-9 w-9">
                  <Menu className="w-5 h-5" />
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0">
                <div className="h-16 flex items-center px-6 border-b">
                  <Link href="/" className="flex items-center gap-2">
                     <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                       <Home className="w-5 h-5 text-primary-foreground" />
                     </div>
                     <span className="text-xl font-bold tracking-tight">RentFlow</span>
                  </Link>
                </div>
                <div className="py-4 px-4 overflow-y-auto">
                   <div className="text-xs font-semibold text-muted-foreground tracking-wider mb-4 px-3 uppercase">
                     {isLandlord ? 'Landlord Dashboard' : 'Tenant Portal'}
                   </div>
                   <NavLinks />
                </div>
              </SheetContent>
            </Sheet>

            <div className="hidden sm:flex relative w-64 max-w-sm">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full h-9 pl-9 pr-4 rounded-md border bg-muted/30 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:bg-background transition-colors"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" className="rounded-full relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive border border-background"></span>
            </Button>
            
            <div className="md:hidden">
              <Avatar className="w-8 h-8 border">
                <AvatarImage src={user?.avatar} />
                <AvatarFallback>{user?.name?.charAt(0) || 'U'}</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-4 sm:p-6 md:p-8 max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
