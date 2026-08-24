import Link from 'next/link';
import { Home, Map as MapIcon, PlusCircle, User, Activity } from 'lucide-react';

export function BottomNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex h-16 w-full items-center justify-around border-t bg-background px-4 pb-safe sm:hidden">
      <Link href="/" className="flex flex-col items-center justify-center gap-1 text-muted-foreground hover:text-primary">
        <Home className="h-5 w-5" />
        <span className="text-[10px] font-medium">Home</span>
      </Link>
      <Link href="/map" className="flex flex-col items-center justify-center gap-1 text-muted-foreground hover:text-primary">
        <MapIcon className="h-5 w-5" />
        <span className="text-[10px] font-medium">Map</span>
      </Link>
      <Link href="/report" className="relative -top-5 flex flex-col items-center justify-center gap-1 text-primary">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90">
          <PlusCircle className="h-8 w-8" />
        </div>
        <span className="text-[10px] font-medium">Report</span>
      </Link>
      <Link href="/activity" className="flex flex-col items-center justify-center gap-1 text-muted-foreground hover:text-primary">
        <Activity className="h-5 w-5" />
        <span className="text-[10px] font-medium">Activity</span>
      </Link>
      <Link href="/profile" className="flex flex-col items-center justify-center gap-1 text-muted-foreground hover:text-primary">
        <User className="h-5 w-5" />
        <span className="text-[10px] font-medium">Profile</span>
      </Link>
    </div>
  );
}
