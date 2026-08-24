"use client";

import { useState } from "react";
import { mockIssues } from "@/data/mock";
import { AdminSidebar, AdminHeader } from "@/components/admin/AdminLayout";
import { OverviewCards, CriticalIssueCard } from "@/components/admin/OverviewComponents";
import { PriorityQueue } from "@/components/admin/PriorityQueue";
import { KanbanBoard } from "@/components/admin/KanbanBoard";
import { IssueDrawer } from "@/components/admin/IssueDrawer";
import { CivicIssue } from "@/types";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);

  const selectedIssue = selectedIssueId 
    ? mockIssues.find(i => i.id === selectedIssueId) || null 
    : null;

  // Find a critical issue to highlight (score 10)
  const criticalIssue = mockIssues.find(i => i.severityScore === 10 && i.status !== 'resolved');

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <AdminHeader />
        
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          {activeTab === "overview" && (
            <div className="animate-in fade-in duration-300">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Dashboard Overview</h2>
              </div>
              
              <OverviewCards issues={mockIssues} />
              
              {criticalIssue && (
                <div className="mb-8">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3">Attention Required</h3>
                  <CriticalIssueCard issue={criticalIssue} onClick={setSelectedIssueId} />
                </div>
              )}
              
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold">Priority Queue Top 5</h3>
                  <button onClick={() => setActiveTab('queue')} className="text-sm font-medium text-primary hover:underline">View All</button>
                </div>
                <PriorityQueue issues={mockIssues.filter(i => i.status !== 'resolved')} onIssueClick={setSelectedIssueId} />
              </div>
            </div>
          )}

          {activeTab === "queue" && (
            <div className="animate-in fade-in duration-300 h-full flex flex-col">
              <div className="flex items-center justify-between mb-6 shrink-0">
                <h2 className="text-2xl font-bold">Priority Triage Queue</h2>
              </div>
              <p className="text-muted-foreground mb-6 shrink-0 max-w-3xl">
                Issues are automatically sorted by a calculated priority score combining AI severity, community verification density, and report age. Address highest scores first.
              </p>
              <div className="flex-1">
                <PriorityQueue issues={mockIssues} onIssueClick={setSelectedIssueId} />
              </div>
            </div>
          )}

          {activeTab === "kanban" && (
            <div className="animate-in fade-in duration-300 h-full flex flex-col">
              <div className="flex items-center justify-between mb-6 shrink-0">
                <h2 className="text-2xl font-bold">Operations Board</h2>
              </div>
              <div className="flex-1 overflow-hidden">
                <KanbanBoard issues={mockIssues} onIssueClick={setSelectedIssueId} />
              </div>
            </div>
          )}

          {['map', 'resolved', 'analytics'].includes(activeTab) && (
            <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground animate-in fade-in">
              <div className="h-20 w-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-3xl">🚧</span>
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2">Module Under Construction</h2>
              <p className="max-w-md">This view is currently being implemented for the next release.</p>
            </div>
          )}
        </main>
      </div>

      <IssueDrawer issue={selectedIssue} onClose={() => setSelectedIssueId(null)} />
    </div>
  );
}
