"use client";

import Link from "next/link";
import { useState } from "react";
import { mockIssues } from "@/data/mock";
import { 
  ShieldAlert, Award, Camera, Map, CheckCircle2, 
  ArrowRight, Activity, TrendingUp, ShieldCheck, MapPin, Plus, Menu
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SeverityIndicator } from "@/components/report/SeverityIndicator";

// Mock Data for the Dashboard
const USER_KARMA = 1240;
const KARMA_NEXT_LEVEL = 1500;
const PROGRESS = (USER_KARMA / KARMA_NEXT_LEVEL) * 100;

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("all");
  
  const myReports = mockIssues.filter(i => i.reportedBy === 'user-1');
  const activeReports = myReports.filter(i => i.status !== 'resolved');
  const resolvedReports = myReports.filter(i => i.status === 'resolved');
  
  const displayReports = activeTab === "all" ? myReports 
                       : activeTab === "active" ? activeReports 
                       : resolvedReports;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col pb-20 sm:pb-0">
      <header className="h-16 flex items-center justify-between px-4 sm:px-6 border-b bg-background sticky top-0 z-50">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg text-primary">
          <ShieldAlert className="h-5 w-5" />
          <span>CivicPulse</span>
        </Link>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-1 font-medium bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-sm border border-amber-200">
            <Award className="h-4 w-4" />
            {USER_KARMA} pts
          </div>
          <Button variant="ghost" size="icon" className="sm:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full p-4 sm:p-6 lg:p-8 space-y-8">
        
        {/* Greeting */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Good evening, Vipul 👋</h1>
          <p className="text-muted-foreground mt-1 text-lg">Here&apos;s your civic impact.</p>
        </div>

        {/* Civic Karma Card */}
        <div className="bg-gradient-to-br from-indigo-900 to-indigo-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <ShieldCheck className="w-48 h-48 -mr-10 -mt-10" />
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Award className="h-6 w-6 text-amber-400" />
              <span className="font-semibold text-indigo-100 tracking-wide uppercase text-sm">Neighborhood Guardian</span>
            </div>
            
            <div className="flex items-end gap-2 mb-6">
              <span className="text-5xl sm:text-6xl font-extrabold">{USER_KARMA}</span>
              <span className="text-indigo-200 mb-1.5 font-medium">Civic Karma</span>
            </div>
            
            <div className="mb-6">
              <div className="flex justify-between text-xs font-medium text-indigo-200 mb-2">
                <span>Current Level</span>
                <span>{KARMA_NEXT_LEVEL} to next level</span>
              </div>
              <div className="h-2 w-full bg-indigo-950/50 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400 rounded-full transition-all duration-1000" style={{ width: `${PROGRESS}%` }}></div>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 border-t border-indigo-500/30">
              <div>
                <div className="text-2xl font-bold">42</div>
                <div className="text-xs text-indigo-200">Reported</div>
              </div>
              <div>
                <div className="text-2xl font-bold">18</div>
                <div className="text-xs text-indigo-200">Verified</div>
              </div>
              <div>
                <div className="text-2xl font-bold">7</div>
                <div className="text-xs text-indigo-200">Resolved</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
          {/* Quick Actions */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3">
              <Link href="/report" className="bg-primary hover:bg-primary/90 text-primary-foreground p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-colors shadow-sm text-center">
                <Camera className="h-6 w-6" />
                <span className="font-semibold text-sm">Report Issue</span>
              </Link>
              <Link href="/map" className="bg-background hover:bg-muted border p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-colors shadow-sm text-center">
                <Map className="h-6 w-6 text-blue-500" />
                <span className="font-semibold text-sm">Explore Map</span>
              </Link>
              <Link href="/map" className="bg-background hover:bg-muted border p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-colors shadow-sm text-center">
                <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                <span className="font-semibold text-sm">Verify Nearby</span>
              </Link>
              <Link href="/leaderboard" className="bg-background hover:bg-muted border p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-colors shadow-sm text-center">
                <TrendingUp className="h-6 w-6 text-amber-500" />
                <span className="font-semibold text-sm">Leaderboard</span>
              </Link>
            </div>
          </div>

          {/* Community Impact */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold">Community Impact</h2>
            <div className="bg-background rounded-2xl border p-6 shadow-sm h-[calc(100%-2rem)] flex flex-col justify-center text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-transparent"></div>
              <div className="relative z-10">
                <div className="h-12 w-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <Activity className="h-6 w-6" />
                </div>
                <h3 className="text-3xl font-extrabold text-emerald-700 mb-2">3,200</h3>
                <p className="text-sm font-medium text-muted-foreground">people in your area helped by your reports this year.</p>
              </div>
            </div>
          </div>
        </div>

        {/* My Reports */}
        <div className="space-y-4 pt-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">My Reports</h2>
            <div className="flex bg-muted/50 p-1 rounded-lg border">
              <button onClick={() => setActiveTab("all")} className={cn("px-3 py-1 text-xs font-medium rounded-md transition-colors", activeTab === "all" ? "bg-background shadow-sm" : "text-muted-foreground")}>All</button>
              <button onClick={() => setActiveTab("active")} className={cn("px-3 py-1 text-xs font-medium rounded-md transition-colors", activeTab === "active" ? "bg-background shadow-sm" : "text-muted-foreground")}>Active</button>
              <button onClick={() => setActiveTab("resolved")} className={cn("px-3 py-1 text-xs font-medium rounded-md transition-colors", activeTab === "resolved" ? "bg-background shadow-sm" : "text-muted-foreground")}>Resolved</button>
            </div>
          </div>

          <div className="space-y-4">
            {displayReports.length > 0 ? displayReports.map(issue => (
              <Link href={`/issues/${issue.id}`} key={issue.id} className="block group">
                <div className="bg-background border rounded-2xl p-4 flex flex-col sm:flex-row gap-4 hover:shadow-md transition-shadow">
                  <div className="sm:w-32 h-48 sm:h-auto rounded-xl bg-muted overflow-hidden shrink-0 relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={issue.imageUrl} alt={issue.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    <div className="absolute top-2 left-2 bg-background/90 backdrop-blur px-2 py-0.5 rounded-full text-[10px] font-bold uppercase">
                      {issue.status.replace('_', ' ')}
                    </div>
                  </div>
                  <div className="flex-1 flex flex-col justify-center min-w-0">
                    <h3 className="font-semibold text-lg line-clamp-1 mb-1">{issue.title}</h3>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
                      <MapPin className="h-3 w-3" />
                      <span className="truncate">{issue.location.address}</span>
                      <span>•</span>
                      <span>{new Date(issue.createdAt).toLocaleDateString()}</span>
                    </div>
                    
                    <div className="mb-4">
                      <SeverityIndicator score={issue.severityScore} />
                    </div>
                    
                    <div className="flex items-center justify-between text-xs font-medium">
                      <div className="flex items-center gap-1.5 text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {issue.upvotes} Verifications
                      </div>
                      
                      <span className="text-primary group-hover:underline flex items-center">
                        Details <ArrowRight className="h-3 w-3 ml-1" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            )) : (
              <div className="text-center py-12 bg-background border rounded-2xl border-dashed">
                <p className="text-muted-foreground mb-4">No reports found in this category.</p>
                <Link href="/report" className={cn(buttonVariants({ variant: "outline" }), "rounded-full")}>
                  Report your first issue
                </Link>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
