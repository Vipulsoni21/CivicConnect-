import { CheckCircle2, Circle, Clock, Loader2 } from "lucide-react";
import { IssueStatus } from "@/types";

interface StatusTimelineProps {
  currentStatus: IssueStatus;
}

const statusOrder = ['reported', 'verified', 'in_progress', 'resolved'];

export function StatusTimeline({ currentStatus }: StatusTimelineProps) {
  const currentIndex = statusOrder.indexOf(currentStatus);
  
  return (
    <div className="flex flex-col gap-4 w-full">
      <h3 className="font-semibold text-lg">Resolution Status</h3>
      
      <div className="relative pl-6 space-y-6 before:absolute before:inset-y-0 before:left-[11px] before:w-0.5 before:bg-muted">
        {statusOrder.map((status, index) => {
          const isCompleted = index < currentIndex;
          const isCurrent = index === currentIndex;
          const isPending = index > currentIndex;
          
          let Icon = isCompleted ? CheckCircle2 : (isCurrent ? Loader2 : Circle);
          let colorClass = isCompleted ? "bg-emerald-500 text-white" : 
                           (isCurrent ? "bg-blue-500 text-white" : "bg-muted text-muted-foreground");
                           
          let title = status.replace('_', ' ');
          if (title === 'in progress') title = 'Assigned / In Progress';
          if (title === 'verified') title = 'Community Verified';

          return (
            <div key={status} className="relative">
              <span className={`absolute -left-[31px] flex h-6 w-6 items-center justify-center rounded-full ring-4 ring-background ${colorClass}`}>
                <Icon className={`h-3 w-3 ${isCurrent ? 'animate-spin' : ''}`} />
              </span>
              <h4 className={`font-semibold capitalize ${isCurrent ? 'text-blue-600' : (isPending ? 'text-muted-foreground' : '')}`}>
                {title}
              </h4>
              <p className="text-xs text-muted-foreground mt-0.5">
                {isCompleted && "Completed"}
                {isCurrent && "Currently active stage"}
                {isPending && "Pending"}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
