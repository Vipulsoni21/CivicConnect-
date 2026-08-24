"use client";

import dynamic from "next/dynamic";
import { useState, useMemo } from "react";
import { mockIssues, MOCK_CITY_CENTER } from "@/data/mock";
import { Search, Filter, Plus, Clock, MapPin, AlertTriangle, ShieldAlert, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

// Dynamic import for Leaflet to avoid SSR issues
const IssueMap = dynamic(() => import("@/components/map/IssueMap"), { 
  ssr: false,
  loading: () => <div className="h-full w-full bg-slate-100 animate-pulse flex items-center justify-center text-muted-foreground">Loading Map...</div>
});

export default function MapPage() {
  const [activeIssueId, setActiveIssueId] = useState<string | undefined>(undefined);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [mobileListOpen, setMobileListOpen] = useState(false);

  const filteredIssues = useMemo(() => {
    return mockIssues.filter(issue => {
      const matchesSearch = issue.title.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = filter === "all" || issue.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">
      {/* Mobile Header */}
      <header className="md:hidden h-14 flex items-center justify-between px-4 border-b bg-background z-10 shrink-0">
        <div className="flex items-center gap-2 font-bold text-lg text-primary">
          <ShieldAlert className="h-5 w-5" />
          <span>CivicPulse</span>
        </div>
        <Link href="/" className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}>
          <X className="h-5 w-5" />
        </Link>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Desktop Sidebar / Mobile Bottom Sheet */}
        <div className={`
          absolute md:relative z-20 md:z-0 w-full md:w-[380px] bg-background border-r flex flex-col h-full transition-transform duration-300 ease-in-out
          ${mobileListOpen ? 'translate-y-0' : 'translate-y-[calc(100%-60px)] md:translate-y-0'}
        `}>
          {/* Mobile Handle */}
          <div 
            className="md:hidden h-[60px] flex items-center justify-between px-4 border-b bg-background rounded-t-2xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] cursor-pointer shrink-0"
            onClick={() => setMobileListOpen(!mobileListOpen)}
          >
            <div className="font-semibold">{filteredIssues.length} Issues Nearby</div>
            <div className="w-10 h-1.5 bg-muted rounded-full mx-auto absolute left-1/2 -translate-x-1/2 top-3"></div>
            <Button variant="ghost" size="sm" className="h-8">
              {mobileListOpen ? 'Close' : 'View List'}
            </Button>
          </div>

          <div className="p-4 border-b shrink-0 bg-background hidden md:flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
              <ShieldAlert className="h-6 w-6" />
              <span>CivicPulse</span>
            </Link>
            <Link href="/" className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}>
              <X className="h-5 w-5" />
            </Link>
          </div>

          <div className="p-4 border-b shrink-0 space-y-3 bg-background">
            <h2 className="font-semibold text-lg hidden md:block">Community Issues</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search this area..." 
                className="w-full h-10 pl-9 pr-4 rounded-lg bg-muted/50 border-transparent focus:border-primary focus:bg-background outline-none transition-colors text-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              <Button 
                variant={filter === 'all' ? 'default' : 'secondary'} 
                size="sm" 
                className="rounded-full shrink-0 h-7 text-xs"
                onClick={() => setFilter('all')}
              >
                All
              </Button>
              <Button 
                variant={filter === 'reported' ? 'default' : 'secondary'} 
                size="sm" 
                className="rounded-full shrink-0 h-7 text-xs"
                onClick={() => setFilter('reported')}
              >
                Reported
              </Button>
              <Button 
                variant={filter === 'verified' ? 'default' : 'secondary'} 
                size="sm" 
                className="rounded-full shrink-0 h-7 text-xs"
                onClick={() => setFilter('verified')}
              >
                Verified
              </Button>
              <Button 
                variant={filter === 'resolved' ? 'default' : 'secondary'} 
                size="sm" 
                className="rounded-full shrink-0 h-7 text-xs"
                onClick={() => setFilter('resolved')}
              >
                Resolved
              </Button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
            {filteredIssues.map(issue => (
              <div 
                key={issue.id} 
                className={`bg-background border rounded-xl p-4 cursor-pointer hover:shadow-md transition-shadow ${activeIssueId === issue.id ? 'ring-2 ring-primary' : ''}`}
                onClick={() => setActiveIssueId(issue.id)}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    {issue.category.replace('_', ' ')}
                  </div>
                  <div className={`text-[10px] font-bold px-2 py-0.5 rounded-full capitalize ${
                    issue.status === 'resolved' ? 'bg-emerald-100 text-emerald-700' :
                    issue.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>
                    {issue.status.replace('_', ' ')}
                  </div>
                </div>
                
                <h3 className="font-bold mb-1 line-clamp-1">{issue.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{issue.description}</p>
                
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-1 font-medium text-foreground">
                    <span className={`h-2 w-2 rounded-full ${issue.severityScore >= 7 ? 'bg-red-500' : issue.severityScore >= 4 ? 'bg-orange-500' : 'bg-green-500'}`}></span>
                    Severity {issue.severityScore}/10
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    2h ago
                  </div>
                </div>
              </div>
            ))}
            
            {filteredIssues.length === 0 && (
              <div className="text-center text-muted-foreground py-8">
                No issues found matching your filters.
              </div>
            )}
          </div>
        </div>

        {/* Map Area */}
        <div className="flex-1 relative bg-slate-100">
          <IssueMap issues={filteredIssues} center={MOCK_CITY_CENTER} activeIssueId={activeIssueId} />
          
          {/* Floating Report Button */}
          <div className="absolute bottom-6 right-6 z-[400] md:bottom-8 md:right-8">
            <Link href="/report" className={cn(buttonVariants({ size: "lg" }), "rounded-full shadow-lg shadow-primary/30 h-14 px-6 text-base gap-2")}>
              <Plus className="h-5 w-5" />
              Report Issue
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
