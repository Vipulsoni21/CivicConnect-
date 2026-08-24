"use client";

import Link from "next/link";
import { LayoutDashboard, ListTodo, Map, AlertTriangle, CheckSquare, BarChart3, Settings, LogOut, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export function AdminSidebar({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void }) {
  const navItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "queue", label: "Priority Queue", icon: AlertTriangle },
    { id: "kanban", label: "Issues Kanban", icon: ListTodo },
    { id: "map", label: "Operations Map", icon: Map },
    { id: "resolved", label: "Resolved", icon: CheckSquare },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
  ];

  return (
    <div className="w-64 border-r bg-slate-900 text-slate-300 flex flex-col h-screen shrink-0 hidden md:flex">
      <div className="h-16 flex items-center px-6 border-b border-slate-800 text-white font-bold text-xl gap-2 shrink-0">
        <ShieldAlert className="h-6 w-6 text-blue-500" />
        <span>CivicAdmin</span>
      </div>

      <div className="p-4 flex-1 overflow-y-auto">
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4 px-2">Operations</div>
        <nav className="space-y-1">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  isActive ? "bg-blue-600 text-white" : "hover:bg-slate-800 hover:text-white"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-slate-800 space-y-1 shrink-0">
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors">
          <Settings className="h-4 w-4" />
          Settings
        </button>
        <Link href="/" className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors">
          <LogOut className="h-4 w-4" />
          Exit Admin
        </Link>
      </div>
    </div>
  );
}

export function AdminHeader() {
  const date = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  
  return (
    <header className="h-16 border-b bg-background flex items-center justify-between px-6 shrink-0 sticky top-0 z-40">
      <div>
        <h1 className="font-bold text-lg">Municipal Operations</h1>
        <div className="text-xs text-muted-foreground">{date}</div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="relative cursor-pointer hover:bg-muted p-2 rounded-full transition-colors">
          <div className="absolute top-1.5 right-2 h-2 w-2 rounded-full bg-red-500 border-2 border-background"></div>
          <AlertTriangle className="h-5 w-5 text-muted-foreground" />
        </div>
        
        <div className="flex items-center gap-3 pl-4 border-l">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-semibold">Admin User</div>
            <div className="text-xs text-muted-foreground">Dept. of Public Works</div>
          </div>
          <div className="h-9 w-9 rounded-full bg-slate-200 border flex items-center justify-center font-bold text-slate-600">
            A
          </div>
        </div>
      </div>
    </header>
  );
}
