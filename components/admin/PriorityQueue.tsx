"use client";

import { CivicIssue } from "@/types";
import { ChevronRight } from "lucide-react";

export function PriorityQueue({ issues, onIssueClick }: { issues: CivicIssue[], onIssueClick: (id: string) => void }) {
  // Calculate mock priority score: (Severity * 6) + (Upvotes * 0.5) + (Age in days * 2). Max 100
  const getPriorityScore = (issue: CivicIssue) => {
    const ageDays = (Date.now() - new Date(issue.createdAt).getTime()) / (1000 * 3600 * 24);
    let score = (issue.severityScore * 6) + (issue.upvotes * 0.5) + (ageDays * 2);
    return Math.min(Math.round(score), 100);
  };

  const sortedIssues = [...issues]
    .filter(i => i.status !== 'resolved')
    .sort((a, b) => getPriorityScore(b) - getPriorityScore(a));

  return (
    <div className="bg-background rounded-xl border shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-muted-foreground uppercase bg-slate-50 border-b">
            <tr>
              <th className="px-6 py-4 font-medium">Priority</th>
              <th className="px-6 py-4 font-medium">Issue</th>
              <th className="px-6 py-4 font-medium">Category & Location</th>
              <th className="px-6 py-4 font-medium">Severity</th>
              <th className="px-6 py-4 font-medium">Verifications</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sortedIssues.map((issue) => {
              const score = getPriorityScore(issue);
              return (
                <tr key={issue.id} className="hover:bg-slate-50 transition-colors group cursor-pointer" onClick={() => onIssueClick(issue.id)}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs ${
                        score >= 80 ? 'bg-red-100 text-red-700' :
                        score >= 50 ? 'bg-orange-100 text-orange-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {score}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-900 max-w-[200px] truncate">
                    {issue.title}
                    <div className="text-xs text-muted-foreground font-normal mt-0.5">{issue.id}</div>
                  </td>
                  <td className="px-6 py-4 max-w-[200px] truncate">
                    <div className="capitalize">{issue.category.replace('_', ' ')}</div>
                    <div className="text-xs text-muted-foreground mt-0.5 truncate">{issue.location.address}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      <span className={`h-2 w-2 rounded-full ${issue.severityScore >= 8 ? 'bg-red-500' : issue.severityScore >= 5 ? 'bg-orange-500' : 'bg-green-500'}`}></span>
                      {issue.severityScore}/10
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium">{issue.upvotes}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-md text-xs font-medium capitalize ${
                      issue.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                      issue.status === 'verified' ? 'bg-emerald-100 text-emerald-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {issue.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary p-1 rounded-md hover:bg-primary/10 transition-colors">
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
