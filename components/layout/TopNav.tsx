import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ShieldAlert, PlusCircle } from 'lucide-react';

export function TopNav() {
  return (
    <header className="sticky top-0 z-50 hidden h-16 w-full items-center border-b bg-background/95 px-6 backdrop-blur sm:flex">
      <div className="flex items-center gap-2 font-bold text-xl text-primary mr-8">
        <ShieldAlert className="h-6 w-6" />
        <span>CivicPulse</span>
      </div>
      
      <nav className="flex flex-1 items-center gap-6 text-sm font-medium text-muted-foreground">
        <Link href="/" className="hover:text-primary transition-colors">Dashboard</Link>
        <Link href="/map" className="hover:text-primary transition-colors">Map</Link>
        <Link href="/activity" className="hover:text-primary transition-colors">Activity</Link>
      </nav>
      
      <div className="flex items-center gap-4">
        <Link href="/profile" className="text-sm font-medium hover:text-primary">
          Jane Doe <span className="ml-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-700">120 Karma</span>
        </Link>
        <Link href="/report" className={cn(buttonVariants(), "gap-2 rounded-full")}>
          <PlusCircle className="h-4 w-4" />
          Report Issue
        </Link>
      </div>
    </header>
  );
}
