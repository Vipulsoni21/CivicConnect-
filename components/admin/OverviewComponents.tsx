"use client";

import { CivicIssue } from "@/types";
import { AlertTriangle, Clock, Activity, CheckCircle2 } from "lucide-react";

export function OverviewCards({ issues }: { issues: CivicIssue[] }) {
  const openIssues = issues.filter(i => i.status !== 'resolved').length;
  const criticalIssues = issues.filter(i => i.severityScore >= 8 && i.status !== 'resolved').length;
  const inProgress = issues.filter(i => i.status === 'in_progress').length;
  const resolved = issues.filter(i => i.status === 'resolved').length; // normally "this week"

  const cards = [
    { title: "Total Open Issues", value: openIssues, icon: Activity, color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100" },
    { title: "Critical Issues", value: criticalIssues, icon: AlertTriangle, color: "text-red-600", bg: "bg-red-50", border: "border-red-100" },
    { title: "In Progress", value: inProgress, icon: Clock, color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-100" },
    { title: "Resolved This Week", value: resolved, icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <div key={i} className="bg-background rounded-xl p-5 border shadow-sm flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">{card.title}</p>
              <h3 className="text-3xl font-bold">{card.value}</h3>
            </div>
            <div className={`h-12 w-12 rounded-full flex items-center justify-center ${card.bg} ${card.color} border ${card.border}`}>
              <Icon className="h-6 w-6" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function CriticalIssueCard({ issue, onClick }: { issue: CivicIssue, onClick: (id: string) => void }) {
  if (!issue) return null;
  
  return (
    <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8 relative overflow-hidden shadow-sm">
      <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-red-100 to-transparent pointer-events-none"></div>
      
      <div className="flex flex-col md:flex-row gap-6 relative z-10">
        <div className="h-32 w-48 rounded-lg bg-muted overflow-hidden shrink-0 border border-red-200">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={issue.imageUrl} alt={issue.title} className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-1 flex flex-col justify-center">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 text-xs font-bold uppercase tracking-wider mb-2 w-max">
            <AlertTriangle className="h-3.5 w-3.5" />
            Critical Alert
          </div>
          <h3 className="text-xl font-bold text-red-950 mb-1">{issue.title}</h3>
          <p className="text-sm text-red-900/80 mb-4 line-clamp-1">{issue.location.address}</p>
          
          <div className="grid grid-cols-3 gap-4 text-sm max-w-md">
            <div>
              <div className="text-red-900/60 font-medium text-xs uppercase mb-0.5">AI Severity</div>
              <div className="font-bold text-red-700">{issue.severityScore}/10</div>
            </div>
            <div>
              <div className="text-red-900/60 font-medium text-xs uppercase mb-0.5">Verifications</div>
              <div className="font-bold text-red-700">{issue.upvotes}</div>
            </div>
            <div>
              <div className="text-red-900/60 font-medium text-xs uppercase mb-0.5">Recommended</div>
              <div className="font-bold text-red-700">Immediate inspection</div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center">
          <button 
            onClick={() => onClick(issue.id)}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium shadow-sm transition-colors whitespace-nowrap"
          >
            Review Issue
          </button>
        </div>
      </div>
    </div>
  );
}
