"use client";

import { CivicIssue } from "@/types";
import { X, MapPin, BrainCircuit, Users, Clock, ArrowRight, User } from "lucide-react";

export function IssueDrawer({ issue, onClose }: { issue: CivicIssue | null, onClose: () => void }) {
  if (!issue) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/20 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-background h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between p-4 border-b bg-slate-50 shrink-0">
          <div>
            <div className="text-xs text-muted-foreground font-mono">{issue.id}</div>
            <h2 className="font-bold text-lg">Issue Details</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-200 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Photo */}
          <div className="h-48 bg-muted relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={issue.imageUrl} alt={issue.title} className="w-full h-full object-cover" />
            <div className={`absolute bottom-3 right-3 px-2 py-1 rounded text-xs font-bold uppercase shadow-sm ${
              issue.status === 'resolved' ? 'bg-emerald-500 text-white' :
              issue.status === 'in_progress' ? 'bg-blue-500 text-white' : 'bg-amber-500 text-white'
            }`}>
              {issue.status.replace('_', ' ')}
            </div>
          </div>

          <div className="p-5 space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-2">{issue.title}</h3>
              <div className="flex items-start gap-2 text-sm text-muted-foreground mb-4">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>{issue.location.address}</span>
              </div>
              <p className="text-sm bg-slate-50 p-3 rounded-lg border">{issue.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-indigo-50 border border-indigo-100 p-3 rounded-xl">
                <div className="flex items-center gap-1.5 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-1">
                  <BrainCircuit className="h-3.5 w-3.5" /> AI Severity
                </div>
                <div className="text-2xl font-black text-indigo-900">{issue.severityScore}<span className="text-sm text-indigo-400 font-normal">/10</span></div>
              </div>
              
              <div className="bg-blue-50 border border-blue-100 p-3 rounded-xl">
                <div className="flex items-center gap-1.5 text-blue-700 text-xs font-bold uppercase tracking-wider mb-1">
                  <Users className="h-3.5 w-3.5" /> Verifications
                </div>
                <div className="text-2xl font-black text-blue-900">{issue.upvotes}</div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-sm mb-3 uppercase tracking-wider text-muted-foreground">Timeline</h4>
              <div className="space-y-4 relative pl-4 before:absolute before:inset-y-0 before:left-[5px] before:w-0.5 before:bg-slate-200">
                <div className="relative">
                  <span className="absolute -left-[15px] top-1 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-background"></span>
                  <div className="text-sm font-medium">Reported by Citizen</div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5"><Clock className="h-3 w-3" /> {new Date(issue.createdAt).toLocaleString()}</div>
                </div>
                {issue.upvotes > 0 && (
                  <div className="relative">
                    <span className="absolute -left-[15px] top-1 h-2.5 w-2.5 rounded-full bg-blue-500 ring-4 ring-background"></span>
                    <div className="text-sm font-medium">Community Verification Threshold Reached</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Admin Actions */}
        <div className="p-4 border-t bg-slate-50 shrink-0 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Admin Actions</h4>
          <div className="grid grid-cols-2 gap-2">
            <button className="bg-white border hover:bg-slate-50 text-sm font-medium py-2 rounded-lg flex items-center justify-center gap-2 transition-colors">
              <User className="h-4 w-4 text-slate-400" />
              Assign Dept
            </button>
            <button className="bg-white border hover:bg-slate-50 text-sm font-medium py-2 rounded-lg flex items-center justify-center gap-2 transition-colors">
              Change Status
            </button>
          </div>
          <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-sm">
            Mark as Resolved
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
