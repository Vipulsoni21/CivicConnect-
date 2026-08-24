import { ReportWizard } from "@/components/report/ReportWizard";
import { ShieldAlert, X } from "lucide-react";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function ReportPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="h-16 flex items-center justify-between px-4 sm:px-6 border-b bg-background sticky top-0 z-50">
        <div className="flex items-center gap-2 font-bold text-lg text-primary">
          <ShieldAlert className="h-5 w-5" />
          <span className="hidden sm:inline">CivicPulse</span>
        </div>
        
        <Link href="/" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full h-8 w-8 text-muted-foreground hover:bg-muted")}>
          <X className="h-5 w-5" />
        </Link>
      </header>

      <main className="flex-1 flex flex-col pt-6 pb-12 px-4">
        <ReportWizard />
      </main>
    </div>
  );
}
