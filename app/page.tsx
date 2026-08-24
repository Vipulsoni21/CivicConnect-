import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { 
  ShieldAlert, Camera, BrainCircuit, Users, 
  MapPin, CheckCircle2, AlertTriangle, ArrowRight, 
  Menu, Activity, Award, Clock
} from "lucide-react";
import { mockIssues } from "@/data/mock";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* 1. Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl text-primary">
            <ShieldAlert className="h-6 w-6" />
            <span>CivicPulse</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <Link href="/map" className="hover:text-foreground transition-colors">Map</Link>
            <Link href="/report" className="hover:text-foreground transition-colors">Report Issue</Link>
            <Link href="/leaderboard" className="hover:text-foreground transition-colors">Leaderboard</Link>
          </nav>
          
          <div className="hidden md:flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium hover:text-foreground transition-colors">
              Login
            </Link>
            <Link href="/register" className={cn(buttonVariants(), "rounded-full")}>
              Get Started
            </Link>
          </div>
          
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <main className="flex-1">
        {/* 2. Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-32 lg:pt-32 lg:pb-40 border-b">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
            <div className="inline-flex items-center rounded-full border bg-muted/50 px-3 py-1 text-sm font-medium text-muted-foreground mb-8">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2"></span>
              See a problem. Snap it. We help get it fixed.
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-4xl mb-6 text-foreground">
              Turn Local Problems Into <span className="text-primary">Local Action.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10">
              Report civic issues in seconds. Help authorities prioritize what matters most, and track resolutions in real-time. Join your community in making your neighborhood safer and cleaner.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
              <Link href="/report" className={cn(buttonVariants({ size: "lg" }), "rounded-full h-14 px-8 text-base w-full sm:w-auto shadow-lg shadow-primary/25 group")}>
                Report an Issue
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/map" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "rounded-full h-14 px-8 text-base w-full sm:w-auto")}>
                Explore Issues
              </Link>
            </div>
            
            {/* Hero Visual Mockup */}
            <div className="mt-20 w-full max-w-5xl mx-auto rounded-xl border bg-card shadow-2xl overflow-hidden relative">
              <div className="h-10 bg-muted/50 border-b flex items-center px-4 gap-2">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-400"></div>
                  <div className="h-3 w-3 rounded-full bg-amber-400"></div>
                  <div className="h-3 w-3 rounded-full bg-green-400"></div>
                </div>
                <div className="mx-auto bg-background rounded-md text-[10px] text-muted-foreground px-4 py-1 border shadow-sm flex items-center gap-2">
                  <MapPin className="h-3 w-3" /> civicpulse.city/map
                </div>
              </div>
              <div className="relative aspect-video bg-slate-100 flex items-center justify-center">
                {/* Abstract Map Background */}
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, slate-400 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <MapPin className="h-96 w-96 text-slate-200" />
                </div>
                
                {/* Floating Map Pins */}
                <div className="absolute top-1/4 left-1/4 animate-bounce hover:scale-110 transition-transform">
                  <div className="relative group cursor-pointer">
                    <MapPin className="h-8 w-8 text-red-500 drop-shadow-md fill-white" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] font-bold text-[10px] text-red-600">8</div>
                    <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity bg-background border shadow-lg rounded-lg p-2 top-full mt-2 left-1/2 -translate-x-1/2 w-32 z-10 pointer-events-none">
                      <p className="text-xs font-semibold">Severe Pothole</p>
                      <p className="text-[10px] text-muted-foreground">Reported 2h ago</p>
                    </div>
                  </div>
                </div>
                
                <div className="absolute bottom-1/3 right-1/3 hover:scale-110 transition-transform" style={{ animationDelay: '1s' }}>
                  <div className="relative group cursor-pointer">
                    <MapPin className="h-8 w-8 text-amber-500 drop-shadow-md fill-white" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] font-bold text-[10px] text-amber-600">4</div>
                    <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity bg-background border shadow-lg rounded-lg p-2 top-full mt-2 left-1/2 -translate-x-1/2 w-32 z-10 pointer-events-none">
                      <p className="text-xs font-semibold">Broken Light</p>
                      <p className="text-[10px] text-muted-foreground">In Progress</p>
                    </div>
                  </div>
                </div>
                
                <div className="absolute top-1/3 right-1/4 hover:scale-110 transition-transform">
                  <div className="relative group cursor-pointer">
                    <MapPin className="h-8 w-8 text-emerald-500 drop-shadow-md fill-white" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] font-bold text-[10px] text-emerald-600"><CheckCircle2 className="h-3 w-3 mx-auto" /></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. "How it works" section */}
        <section className="py-24 bg-slate-50 border-b">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Fixing your city is as simple as 1-2-3</h2>
              <p className="text-muted-foreground">No more complicated forms or waiting on hold. We streamline the process from report to resolution.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="flex flex-col items-center text-center p-6 bg-background rounded-2xl shadow-sm border group hover:shadow-md transition-shadow">
                <div className="h-16 w-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Camera className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">1. Snap</h3>
                <p className="text-muted-foreground">Take a quick photo of the civic problem. Our app captures the exact location automatically.</p>
              </div>
              
              <div className="flex flex-col items-center text-center p-6 bg-background rounded-2xl shadow-sm border group hover:shadow-md transition-shadow">
                <div className="h-16 w-16 rounded-2xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <BrainCircuit className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">2. AI Understands</h3>
                <p className="text-muted-foreground">Our AI instantly identifies the issue, categorizes it, and assigns a severity score (1-10).</p>
              </div>
              
              <div className="flex flex-col items-center text-center p-6 bg-background rounded-2xl shadow-sm border group hover:shadow-md transition-shadow">
                <div className="h-16 w-16 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">3. Community Acts</h3>
                <p className="text-muted-foreground">Citizens verify issues, authorities get prioritized lists, and everyone tracks progress to resolution.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. AI-powered reporting section */}
        <section className="py-24 overflow-hidden border-b">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="flex-1 space-y-6">
                <div className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-600">
                  <BrainCircuit className="h-4 w-4 mr-2" /> Powered by AI Vision
                </div>
                <h2 className="text-3xl md:text-4xl font-bold">Auto-Triage that saves hours of administrative work.</h2>
                <p className="text-lg text-muted-foreground">
                  Our advanced AI model analyzes uploaded photos to automatically extract the issue type, write a clear description, and score the severity based on visual danger.
                </p>
                <ul className="space-y-4 pt-4">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-6 w-6 text-emerald-500 mr-3 flex-shrink-0" />
                    <div>
                      <strong className="block text-foreground">Zero Friction</strong>
                      <span className="text-muted-foreground">Citizens just take a picture and hit submit. No lengthy forms.</span>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-6 w-6 text-emerald-500 mr-3 flex-shrink-0" />
                    <div>
                      <strong className="block text-foreground">Smart Duplicate Prevention</strong>
                      <span className="text-muted-foreground">If a similar issue exists within 50m, we prompt the user to upvote instead.</span>
                    </div>
                  </li>
                </ul>
              </div>
              
              {/* AI UI Mockup */}
              <div className="flex-1 w-full max-w-md lg:max-w-none relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-primary/10 rounded-3xl blur-3xl"></div>
                <div className="relative border rounded-2xl shadow-xl bg-background overflow-hidden flex flex-col">
                  <div className="h-48 bg-muted relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={mockIssues[0].imageUrl} alt="Pothole" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                      <div className="text-white flex items-center gap-2 text-sm font-medium">
                        <MapPin className="h-4 w-4" /> Main St & 1st Ave
                      </div>
                    </div>
                  </div>
                  <div className="p-6 space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
                      </div>
                      <span className="text-sm font-medium text-indigo-600">AI Analysis Complete</span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="border rounded-xl p-3 bg-slate-50">
                        <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Category</div>
                        <div className="font-semibold text-sm">Infrastructure (Pothole)</div>
                      </div>
                      <div className="border rounded-xl p-3 bg-red-50">
                        <div className="text-xs text-red-600/70 mb-1 uppercase tracking-wider">Severity Score</div>
                        <div className="font-semibold text-red-600 text-sm flex items-center gap-1">
                          <AlertTriangle className="h-4 w-4" /> 8/10 (High)
                        </div>
                      </div>
                    </div>
                    
                    <div className="border rounded-xl p-3 bg-slate-50">
                      <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Generated Description</div>
                      <p className="text-sm">Deep asphalt pothole approximately 2 feet wide, posing immediate risk of tire damage to passing vehicles and danger to cyclists.</p>
                    </div>
                    
                    <div className="flex items-center gap-2 p-3 rounded-xl bg-amber-50 text-amber-800 text-sm border border-amber-200">
                      <Activity className="h-4 w-4 shrink-0" />
                      <span>Checking for duplicates within 50m... <strong>Clear.</strong></span>
                    </div>
                    
                    <Button className="w-full rounded-xl h-12 shadow-md">Submit Report</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Community & 6. Transparency Section combined */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Gamified Civic Engagement</h2>
              <p className="text-muted-foreground">Reporting issues shouldn't feel like a black hole. Earn karma for helping out, and track exactly when problems get fixed.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Community Karma Card */}
              <div className="bg-background rounded-2xl border shadow-sm p-8 flex flex-col">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-12 w-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Civic Karma</h3>
                    <p className="text-sm text-muted-foreground">Top Heroes this week</p>
                  </div>
                </div>
                
                <div className="space-y-4 mb-8">
                  {[
                    { name: "Jane Doe", points: 120, badge: "🥇" },
                    { name: "Mike R.", points: 85, badge: "🥈" },
                    { name: "Sarah L.", points: 60, badge: "🥉" }
                  ].map((user, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl border bg-slate-50 hover:bg-slate-100 transition-colors">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{user.badge}</span>
                        <span className="font-medium">{user.name}</span>
                      </div>
                      <div className="font-bold text-amber-600">{user.points} pts</div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-auto grid grid-cols-3 gap-2 text-center text-xs font-medium text-muted-foreground">
                  <div className="bg-slate-50 p-2 rounded-lg border">
                    <span className="block text-emerald-600 font-bold mb-1">+10</span>
                    Report
                  </div>
                  <div className="bg-slate-50 p-2 rounded-lg border">
                    <span className="block text-indigo-600 font-bold mb-1">+5</span>
                    Verify
                  </div>
                  <div className="bg-slate-50 p-2 rounded-lg border">
                    <span className="block text-amber-600 font-bold mb-1">+25</span>
                    Resolved
                  </div>
                </div>
              </div>

              {/* Transparency Timeline Card */}
              <div className="bg-background rounded-2xl border shadow-sm p-8">
                <div className="flex items-center gap-3 mb-8">
                  <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Full Transparency</h3>
                    <p className="text-sm text-muted-foreground">Track resolution in real-time</p>
                  </div>
                </div>
                
                <div className="relative pl-6 space-y-8 before:absolute before:inset-y-0 before:left-[11px] before:w-0.5 before:bg-muted">
                  <div className="relative">
                    <span className="absolute -left-[31px] flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 ring-4 ring-background">
                      <CheckCircle2 className="h-3 w-3 text-white" />
                    </span>
                    <h4 className="font-semibold">Issue Reported</h4>
                    <p className="text-xs text-muted-foreground mt-1">Oct 12, 10:42 AM by Jane Doe</p>
                  </div>
                  
                  <div className="relative">
                    <span className="absolute -left-[31px] flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 ring-4 ring-background">
                      <CheckCircle2 className="h-3 w-3 text-white" />
                    </span>
                    <h4 className="font-semibold">Community Verified</h4>
                    <p className="text-xs text-muted-foreground mt-1">Oct 12, 2:15 PM • 12 Upvotes</p>
                  </div>
                  
                  <div className="relative">
                    <span className="absolute -left-[31px] flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 ring-4 ring-background">
                      <Activity className="h-3 w-3 text-white" />
                    </span>
                    <h4 className="font-semibold text-blue-600">In Progress</h4>
                    <p className="text-xs text-muted-foreground mt-1">Oct 13, 9:00 AM • Dept. of Transportation</p>
                  </div>
                  
                  <div className="relative">
                    <span className="absolute -left-[27px] flex h-4 w-4 rounded-full bg-muted ring-4 ring-background"></span>
                    <h4 className="font-semibold text-muted-foreground">Resolved</h4>
                    <p className="text-xs text-muted-foreground mt-1">Pending fix completion</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Final CTA */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-slate-900"></div>
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
          <div className="container relative mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Your neighborhood needs your eyes.</h2>
            <p className="text-slate-300 text-lg mb-10 max-w-2xl mx-auto">
              Join thousands of citizens who are actively improving their communities every day. It takes less than 30 seconds to make a difference.
            </p>
            <Button size="lg" className="rounded-full h-14 px-8 text-base bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20">
              <Link href="/report" className="flex items-center gap-2">
                <Camera className="h-5 w-5" />
                Report a Civic Issue
              </Link>
            </Button>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="border-t py-12 bg-background">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 font-bold text-lg text-primary">
            <ShieldAlert className="h-5 w-5" />
            <span>CivicPulse</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 CivicPulse. Making cities smarter, together.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-muted-foreground hover:text-foreground text-sm">Privacy</Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground text-sm">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
