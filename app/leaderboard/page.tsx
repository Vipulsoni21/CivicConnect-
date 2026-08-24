"use client";

import Link from "next/link";
import { useState } from "react";
import { 
  ShieldAlert, Award, ArrowLeft, Trophy, Medal, MapPin, Search, Menu
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Mock Leaderboard Data
const leaderboard = [
  { rank: 1, name: "Ananya Sharma", points: 2840, badge: "Civic Champion", reports: 86, verifications: 140, impact: 8200, isCurrentUser: false },
  { rank: 2, name: "Rahul Verma", points: 2410, badge: "Problem Solver", reports: 72, verifications: 110, impact: 6500, isCurrentUser: false },
  { rank: 3, name: "Priya Desai", points: 1850, badge: "Neighborhood Guardian", reports: 55, verifications: 89, impact: 4100, isCurrentUser: false },
  { rank: 4, name: "Vipul (You)", points: 1240, badge: "Neighborhood Guardian", reports: 42, verifications: 18, impact: 3200, isCurrentUser: true },
  { rank: 5, name: "Arjun Singh", points: 950, badge: "Community Watcher", reports: 28, verifications: 45, impact: 2100, isCurrentUser: false },
];

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState("neighborhood");

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col pb-12">
      <header className="h-16 flex items-center justify-between px-4 sm:px-6 border-b bg-background sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full -ml-2")}>
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="font-semibold hidden sm:block">Leaderboard</div>
        </div>
        <Link href="/" className="flex items-center gap-2 font-bold text-primary">
          <ShieldAlert className="h-5 w-5" />
          <span className="hidden sm:inline">CivicPulse</span>
        </Link>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full p-4 sm:p-6 lg:p-8">
        
        {/* Top Hero Section */}
        <div className="text-center mb-10 mt-4">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-600 mb-4 shadow-sm border border-amber-200">
            <Trophy className="h-8 w-8" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">Civic Heroes</h1>
          <p className="text-lg text-muted-foreground max-w-lg mx-auto">
            Small actions. Better neighborhoods. See who&apos;s making the biggest impact in your community.
          </p>
        </div>

        {/* User Summary Card */}
        <div className="bg-gradient-to-r from-primary to-indigo-700 rounded-2xl p-1 mb-8 shadow-md">
          <div className="bg-background rounded-xl p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xl border-2 border-primary/20">
                #4
              </div>
              <div>
                <h3 className="font-bold text-lg">Your Current Rank</h3>
                <p className="text-sm text-muted-foreground font-medium flex items-center gap-1">
                  <Award className="h-3.5 w-3.5 text-amber-500" />
                  1,240 Civic Karma
                </p>
              </div>
            </div>
            <div className="text-sm font-medium bg-amber-50 text-amber-700 px-4 py-2 rounded-lg border border-amber-200 text-center w-full sm:w-auto">
              Only 260 points to reach Rank #3!
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Leaderboard */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center justify-between border-b pb-2">
              <div className="flex gap-4">
                <button 
                  onClick={() => setActiveTab("neighborhood")} 
                  className={cn("text-sm font-semibold pb-2 border-b-2 transition-colors", activeTab === "neighborhood" ? "border-primary text-primary" : "border-transparent text-muted-foreground")}
                >
                  Neighborhood
                </button>
                <button 
                  onClick={() => setActiveTab("city")} 
                  className={cn("text-sm font-semibold pb-2 border-b-2 transition-colors", activeTab === "city" ? "border-primary text-primary" : "border-transparent text-muted-foreground")}
                >
                  City
                </button>
                <button 
                  onClick={() => setActiveTab("alltime")} 
                  className={cn("text-sm font-semibold pb-2 border-b-2 transition-colors", activeTab === "alltime" ? "border-primary text-primary" : "border-transparent text-muted-foreground")}
                >
                  All Time
                </button>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              {leaderboard.map((user) => (
                <div 
                  key={user.rank} 
                  className={cn(
                    "flex flex-col sm:flex-row gap-4 p-4 rounded-xl border transition-all",
                    user.isCurrentUser ? "bg-primary/5 border-primary shadow-sm" : "bg-background hover:bg-slate-50"
                  )}
                >
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <div className={cn(
                      "flex items-center justify-center font-bold h-8 w-8 rounded-full text-sm shrink-0",
                      user.rank === 1 ? "bg-amber-100 text-amber-700 border border-amber-200" :
                      user.rank === 2 ? "bg-slate-200 text-slate-700 border border-slate-300" :
                      user.rank === 3 ? "bg-orange-100 text-orange-700 border border-orange-200" :
                      "bg-muted text-muted-foreground font-medium"
                    )}>
                      {user.rank}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold truncate text-base flex items-center gap-2">
                        {user.name} 
                        {user.isCurrentUser && <span className="text-[10px] bg-primary text-primary-foreground px-2 py-0.5 rounded-full uppercase tracking-wider">You</span>}
                      </h3>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Medal className="h-3 w-3 text-amber-500" /> {user.badge}
                      </p>
                    </div>
                    <div className="text-right sm:hidden">
                      <div className="font-bold text-primary">{user.points}</div>
                      <div className="text-[10px] text-muted-foreground">Karma</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between sm:justify-end flex-1 gap-4 sm:gap-6 pt-3 border-t sm:pt-0 sm:border-t-0">
                    <div className="text-center">
                      <div className="text-xs font-semibold">{user.reports}</div>
                      <div className="text-[10px] text-muted-foreground">Reports</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs font-semibold">{user.verifications}</div>
                      <div className="text-[10px] text-muted-foreground">Verifications</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs font-semibold">{user.impact.toLocaleString()}</div>
                      <div className="text-[10px] text-muted-foreground">Impact</div>
                    </div>
                    <div className="text-right hidden sm:block w-16">
                      <div className="font-bold text-primary">{user.points}</div>
                      <div className="text-[10px] text-muted-foreground font-medium">Karma</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Sidebar - Karma Rules & Badges */}
          <div className="space-y-6">
            <div className="bg-background rounded-2xl border p-5 shadow-sm">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Award className="h-5 w-5 text-amber-500" />
                How Karma Works
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center justify-between p-2 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-100">
                  <span className="text-sm font-medium">Report a valid issue</span>
                  <span className="font-bold text-emerald-600">+10</span>
                </li>
                <li className="flex items-center justify-between p-2 rounded-lg bg-blue-50 text-blue-900 border border-blue-100">
                  <span className="text-sm font-medium">Verify existing issue</span>
                  <span className="font-bold text-blue-600">+5</span>
                </li>
                <li className="flex items-center justify-between p-2 rounded-lg bg-amber-50 text-amber-900 border border-amber-100">
                  <span className="text-sm font-medium">Issue resolved</span>
                  <span className="font-bold text-amber-600">+25</span>
                </li>
                <li className="flex items-center justify-between p-2 rounded-lg bg-slate-100 text-slate-800 border border-slate-200">
                  <span className="text-sm font-medium">Helpful contribution</span>
                  <span className="font-bold text-slate-600">+5</span>
                </li>
              </ul>
            </div>

            <div className="bg-background rounded-2xl border p-5 shadow-sm">
              <h3 className="font-bold text-lg mb-4">Progression Badges</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3 opacity-50">
                  <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0 border">
                    <span className="text-lg">🌱</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">First Report</h4>
                    <p className="text-xs text-muted-foreground">Unlocked at 10 pts</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 opacity-50">
                  <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0 border border-blue-200">
                    <span className="text-lg">👀</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">Community Watcher</h4>
                    <p className="text-xs text-muted-foreground">Unlocked at 100 pts</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 relative">
                  <div className="absolute -left-2 top-2 h-2 w-2 rounded-full bg-primary animate-pulse"></div>
                  <div className="h-10 w-10 rounded-full bg-indigo-50 flex items-center justify-center shrink-0 border border-indigo-200">
                    <span className="text-lg">🛡️</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-primary">Neighborhood Guardian</h4>
                    <p className="text-xs font-medium text-primary/80">Current Badge</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 opacity-30 grayscale">
                  <div className="h-10 w-10 rounded-full bg-amber-50 flex items-center justify-center shrink-0 border border-amber-200">
                    <span className="text-lg">🔧</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">Problem Solver</h4>
                    <p className="text-xs text-muted-foreground">Unlocks at 2500 pts</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 opacity-30 grayscale">
                  <div className="h-10 w-10 rounded-full bg-purple-50 flex items-center justify-center shrink-0 border border-purple-200">
                    <span className="text-lg">👑</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">Civic Champion</h4>
                    <p className="text-xs text-muted-foreground">Unlocks at 5000 pts</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
