'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Map,
  Hotel,
  Ticket,
  Wand2,
  Github,
} from 'lucide-react';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarContent,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/icons';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/itinerary', label: 'Itinerary AI', icon: Wand2 },
  { href: '/destinations', label: 'Destinations', icon: Map },
  { href: '/map', label: 'Interactive Map', icon: Map },
  { href: '/accommodations', label: 'Stays', icon: Hotel },
  { href: '/activities', label: 'Experiences', icon: Ticket },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2.5">
          <Logo className="h-8 w-8 text-primary" />
          <span
            className={cn(
              'truncate font-headline text-lg font-bold',
              'group-data-[collapsible=icon]:hidden'
            )}
          >
            Marrakech Navigator
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <a>
                    <item.icon />
                    <span>{item.label}</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="group-data-[collapsible=icon]:hidden">
        <div className="rounded-lg border bg-card p-3 text-center">
            <p className="text-sm font-medium">Enjoying the app?</p>
            <p className="text-xs text-muted-foreground">Star it on GitHub!</p>
            <Button asChild variant="secondary" size="sm" className="mt-2 w-full">
                <a href="https://github.com/firebase/studio" target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2"/>
                    Star on GitHub
                </a>
            </Button>
        </div>
      </SidebarFooter>
    </>
  );
}
