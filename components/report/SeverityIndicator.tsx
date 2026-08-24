import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

interface SeverityIndicatorProps {
  score: number; // 1-10
  className?: string;
}

export function SeverityIndicator({ score, className }: SeverityIndicatorProps) {
  // 1–3 Low, 4–6 Moderate, 7–8 High, 9–10 Critical
  let label = "Low";
  let colorClass = "text-green-600 bg-green-50 border-green-200";
  let barColor = "bg-green-500";
  
  if (score >= 4 && score <= 6) {
    label = "Moderate";
    colorClass = "text-amber-600 bg-amber-50 border-amber-200";
    barColor = "bg-amber-500";
  } else if (score >= 7 && score <= 8) {
    label = "High";
    colorClass = "text-orange-600 bg-orange-50 border-orange-200";
    barColor = "bg-orange-500";
  } else if (score >= 9) {
    label = "Critical";
    colorClass = "text-red-600 bg-red-50 border-red-200";
    barColor = "bg-red-500";
  }

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className={cn("flex items-center gap-1.5 px-2.5 py-1 rounded-md border w-max", colorClass)}>
        <AlertTriangle className="h-3.5 w-3.5" />
        <span className="text-xs font-semibold">{score}/10 — {label}</span>
      </div>
      
      <div className="flex h-1.5 w-full gap-1">
        {[...Array(10)].map((_, i) => (
          <div 
            key={i} 
            className={cn(
              "h-full flex-1 rounded-full transition-colors", 
              i < score ? barColor : "bg-muted"
            )}
          />
        ))}
      </div>
    </div>
  );
}
