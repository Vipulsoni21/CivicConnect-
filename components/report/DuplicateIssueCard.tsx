import { MapPin, Users, Activity, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DuplicateIssueCardProps {
  onVerifyExisting: () => void;
  onReportAnyway: () => void;
}

export function DuplicateIssueCard({ onVerifyExisting, onReportAnyway }: DuplicateIssueCardProps) {
  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Wait, we found a similar report!</h2>
        <p className="text-muted-foreground text-sm">
          Verifying an existing issue helps prioritize it faster and prevents duplicate work for city officials.
        </p>
      </div>

      <div className="rounded-2xl border shadow-sm bg-amber-50/50 p-1 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <MapPin className="h-24 w-24" />
        </div>
        
        <div className="bg-background rounded-xl p-5 relative z-10 border shadow-sm">
          <div className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-600 mb-4 border border-blue-100">
            <Activity className="h-3 w-3 mr-1" />
            Under Review
          </div>
          
          <h3 className="font-bold text-lg mb-1">Large pothole near Main Road</h3>
          <p className="text-sm text-muted-foreground mb-4">Reported 2 days ago</p>
          
          <div className="grid grid-cols-2 gap-3 mb-2">
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span><strong className="text-foreground">32 meters</strong> away</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span><strong className="text-foreground">24 people</strong> verified</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 mt-2">
        <Button onClick={onVerifyExisting} size="lg" className="w-full rounded-xl h-14 text-base shadow-md bg-emerald-600 hover:bg-emerald-700 gap-2">
          <CheckCircle2 className="h-5 w-5" />
          Verify Existing Issue (+5 Karma)
        </Button>
        <Button onClick={onReportAnyway} variant="outline" size="lg" className="w-full rounded-xl h-12 text-sm text-muted-foreground">
          No, this is a different issue
        </Button>
      </div>
    </div>
  );
}
