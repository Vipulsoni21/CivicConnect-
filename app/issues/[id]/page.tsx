import Link from "next/link";
import { mockIssues } from "@/data/mock";
import { ShieldAlert, ArrowLeft, Share2, MapPin, AlertTriangle, Clock } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { StatusTimeline } from "@/components/issues/StatusTimeline";
import { CommunityVerification, AIAnalysisCard, ResolutionCard } from "@/components/issues/DetailComponents";
import { notFound } from "next/navigation";
import { SeverityIndicator } from "@/components/report/SeverityIndicator";

// Simple static map fallback since react-leaflet is client-only
function StaticMapFallback({ location }: { location: any }) {
  return (
    <div className="h-48 bg-slate-200 rounded-2xl relative overflow-hidden flex items-center justify-center border">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, slate-400 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
      <MapPin className="h-8 w-8 text-primary drop-shadow-md z-10" />
      <div className="absolute bottom-2 left-2 right-2 bg-background/90 backdrop-blur text-xs px-3 py-2 rounded-lg font-medium shadow-sm truncate">
        {location.address}
      </div>
    </div>
  );
}

export default async function IssueDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  // Fix Next.js 15 sync params issue by awaiting params
  const { id } = await params;
  
  const issue = mockIssues.find(i => i.id === id) || mockIssues[0]; // Fallback for demo
  
  if (!issue) {
    notFound();
  }

  const nearbyIssues = mockIssues.filter(i => i.id !== issue.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="h-16 flex items-center justify-between px-4 sm:px-6 border-b bg-background sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <Link href="/map" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full -ml-2")}>
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="font-semibold hidden sm:block">Issue Details</div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="rounded-full gap-2">
            <Share2 className="h-4 w-4" />
            <span className="hidden sm:inline">Share</span>
          </Button>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full p-4 sm:p-6 lg:p-8 grid md:grid-cols-3 gap-6 lg:gap-8">
        
        {/* Left Column - Main Details */}
        <div className="md:col-span-2 space-y-6">
          {/* Issue Photo */}
          <div className="rounded-2xl overflow-hidden bg-muted aspect-video relative border shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={issue.imageUrl} alt={issue.title} className="w-full h-full object-cover" />
            
            <div className="absolute top-4 left-4 flex gap-2">
              <div className="bg-background/90 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold shadow-sm flex items-center gap-1.5 uppercase tracking-wider">
                <AlertTriangle className="h-3.5 w-3.5 text-muted-foreground" />
                {issue.category.replace('_', ' ')}
              </div>
            </div>
          </div>

          {/* Issue Info */}
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">{issue.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                Reported {new Date(issue.createdAt).toLocaleDateString()}
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {issue.location.address}
              </div>
              <div className="px-2 py-0.5 rounded bg-muted font-mono text-xs">
                {issue.id}
              </div>
            </div>
            
            <p className="text-slate-700 leading-relaxed mb-6">
              {issue.description}
            </p>

            <div className="mb-6">
              <SeverityIndicator score={issue.severityScore} />
            </div>
          </div>

          <hr />

          {/* Location Map */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Location</h3>
            <StaticMapFallback location={issue.location} />
          </div>
          
          {/* AI Analysis section */}
          <AIAnalysisCard 
            category={issue.category} 
            description={issue.description} 
            severity={issue.severityScore} 
          />
        </div>

        {/* Right Column - Status & Community */}
        <div className="space-y-6">
          <div className="bg-background border rounded-2xl p-5 shadow-sm">
            <StatusTimeline currentStatus={issue.status} />
          </div>

          <ResolutionCard isResolved={issue.status === 'resolved'} date="August 24, 2026" />

          <CommunityVerification upvotes={issue.upvotes} />

          {/* Nearby Issues */}
          <div>
            <h3 className="font-semibold text-lg mb-4 mt-8">Nearby Issues</h3>
            <div className="space-y-3">
              {nearbyIssues.map(nearby => (
                <Link key={nearby.id} href={`/issues/${nearby.id}`} className="block group">
                  <div className="flex gap-3 bg-background border rounded-xl p-3 hover:shadow-md transition-all">
                    <div className="h-16 w-16 rounded-lg bg-muted overflow-hidden shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={nearby.imageUrl} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="flex-1 min-w-0 py-0.5">
                      <h4 className="font-semibold text-sm line-clamp-1 group-hover:text-primary transition-colors">{nearby.title}</h4>
                      <p className="text-xs text-muted-foreground line-clamp-1">{nearby.location.address}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`h-2 w-2 rounded-full ${nearby.severityScore >= 7 ? 'bg-red-500' : nearby.severityScore >= 4 ? 'bg-orange-500' : 'bg-green-500'}`}></span>
                        <span className="text-[10px] font-medium uppercase">{nearby.status.replace('_', ' ')}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
