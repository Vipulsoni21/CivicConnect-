"use client";
import { Users, ArrowUpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CommunityVerification({ upvotes }: { upvotes: number }) {
  return (
    <div className="bg-background border rounded-2xl p-5 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
          <Users className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-semibold">Community Verification</h3>
          <p className="text-sm text-muted-foreground">{upvotes} citizens verified this issue</p>
        </div>
      </div>
      
      <div className="flex gap-3">
        <Button className="flex-1 gap-2 rounded-xl" variant="outline">
          <Users className="h-4 w-4" />
          Verify Issue
        </Button>
        <Button className="flex-1 gap-2 rounded-xl bg-amber-100 text-amber-700 hover:bg-amber-200 shadow-none border-none">
          <ArrowUpCircle className="h-4 w-4" />
          Upvote (+5 Karma)
        </Button>
      </div>
    </div>
  );
}

export function AIAnalysisCard({ category, description, severity }: { category: string, description: string, severity: number }) {
  return (
    <div className="bg-slate-50 border rounded-2xl p-5 shadow-sm relative overflow-hidden">
      <div className="absolute top-0 right-0 rounded-bl-xl bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
        AI Generated
      </div>
      
      <h3 className="font-semibold mb-4 text-indigo-900">Initial Assessment</h3>
      
      <div className="space-y-4">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">AI Category</p>
          <p className="text-sm font-medium capitalize">{category.replace('_', ' ')}</p>
        </div>
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">AI Description</p>
          <p className="text-sm text-slate-700">{description}</p>
        </div>
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">AI Severity</p>
          <div className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${severity >= 7 ? 'bg-red-500' : severity >= 4 ? 'bg-orange-500' : 'bg-green-500'}`}></span>
            <span className="text-sm font-medium">{severity}/10 Score</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ResolutionCard({ isResolved, date }: { isResolved: boolean, date?: string }) {
  if (!isResolved) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-center">
        <h3 className="font-semibold text-amber-800 mb-1">Waiting for city action</h3>
        <p className="text-sm text-amber-700/80">Authorities have been notified and this issue is in the queue.</p>
      </div>
    );
  }

  return (
    <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5">
      <h3 className="font-semibold text-emerald-800 mb-2">Issue Resolved!</h3>
      <p className="text-sm text-emerald-700/80 mb-4">Resolved on {date || "Recently"}</p>
      
      {/* Mock resolution photo */}
      <div className="h-32 bg-emerald-100 rounded-xl overflow-hidden relative flex items-center justify-center border border-emerald-200">
        <span className="text-sm font-medium text-emerald-700">Resolution Photo Verified</span>
      </div>
    </div>
  );
}
