"use client";

import { useState } from "react";
import { CivicIssue } from "@/types";
import { GripVertical, MessageSquare, AlertTriangle } from "lucide-react";

const columns = [
  { id: 'reported', label: 'Reported', color: 'bg-amber-100 text-amber-800' },
  { id: 'verified', label: 'Verified', color: 'bg-emerald-100 text-emerald-800' },
  { id: 'in_progress', label: 'In Progress', color: 'bg-blue-100 text-blue-800' },
  { id: 'resolved', label: 'Resolved', color: 'bg-slate-100 text-slate-800' },
];

export function KanbanBoard({ issues, onIssueClick }: { issues: CivicIssue[], onIssueClick: (id: string) => void }) {
  const [boardIssues, setBoardIssues] = useState(issues);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData("issueId", id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, status: string) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("issueId");
    if (!id) return;

    setBoardIssues(prev => prev.map(issue => 
      issue.id === id ? { ...issue, status: status as any } : issue
    ));
  };

  return (
    <div className="flex gap-4 h-[calc(100vh-140px)] overflow-x-auto pb-4">
      {columns.map(col => {
        const colIssues = boardIssues.filter(i => 
          i.status === col.id || (col.id === 'in_progress' && i.status === 'assigned' as any)
        );

        return (
          <div 
            key={col.id}
            className="flex-shrink-0 w-80 flex flex-col bg-slate-50/50 rounded-xl border border-slate-200"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, col.id)}
          >
            <div className="p-3 border-b flex items-center justify-between bg-slate-50 rounded-t-xl shrink-0">
              <div className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${col.color}`}>
                {col.label}
              </div>
              <div className="text-xs font-semibold text-muted-foreground bg-white px-2 py-0.5 rounded border">
                {colIssues.length}
              </div>
            </div>

            <div className="p-3 flex-1 overflow-y-auto space-y-3">
              {colIssues.map(issue => (
                <div 
                  key={issue.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, issue.id)}
                  onClick={() => onIssueClick(issue.id)}
                  className="bg-background p-3 rounded-lg border shadow-sm cursor-pointer hover:shadow-md transition-shadow group relative"
                >
                  <div className="absolute top-3 right-3 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing">
                    <GripVertical className="h-4 w-4" />
                  </div>
                  
                  <div className="text-[10px] text-muted-foreground font-mono mb-1">{issue.id}</div>
                  <h4 className="font-semibold text-sm mb-2 pr-5 line-clamp-2">{issue.title}</h4>
                  
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded border ${issue.severityScore >= 8 ? 'bg-red-50 text-red-700 border-red-100' : 'bg-slate-50 text-slate-600'}`}>
                      Severity: {issue.severityScore}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded border bg-slate-50 text-slate-600">
                      {issue.upvotes} Votes
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t">
                    <div className="flex items-center gap-1">
                      <AlertTriangle className="h-3 w-3" />
                      {issue.category.split(' ')[0]}
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="h-3 w-3" />
                      Notes
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
