import Link from "next/link";
import { CheckCircle2, Award, ArrowRight, Map } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SubmissionSuccess() {
  return (
    <div className="flex flex-col items-center gap-6 w-full text-center py-8">
      <div className="relative">
        <div className="absolute inset-0 bg-emerald-500 rounded-full blur-2xl opacity-20 animate-pulse"></div>
        <div className="h-24 w-24 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 relative z-10 mx-auto">
          <CheckCircle2 className="h-12 w-12" />
        </div>
      </div>

      <div>
        <h2 className="text-3xl font-bold mb-2">Your report is live!</h2>
        <p className="text-muted-foreground text-sm max-w-[250px] mx-auto">
          Thank you for making your neighborhood a better place.
        </p>
      </div>

      <div className="w-full rounded-2xl border shadow-sm bg-card p-6 flex flex-col gap-4 max-w-sm mt-4">
        <div className="flex items-center justify-between border-b pb-4">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-amber-500" />
            <span className="font-semibold text-sm">Civic Karma</span>
          </div>
          <span className="font-bold text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full text-sm">
            +10 Earned
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Report ID</span>
          <span className="font-mono text-sm font-medium">CP-10482</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Status</span>
          <span className="text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
            Submitted
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-3 mt-8 w-full max-w-sm">
        <Link href="/dashboard" className={cn(buttonVariants({ size: "lg" }), "w-full rounded-xl h-14 text-base shadow-md group")}>
          Track Issue
          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </Link>
        <Link href="/map" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full rounded-xl h-14 text-base gap-2")}>
          <Map className="h-4 w-4" />
          Explore Nearby Issues
        </Link>
      </div>
    </div>
  );
}
