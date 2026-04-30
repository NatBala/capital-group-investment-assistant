import { useState } from "react";
import { Link, useLocation } from "wouter";
import { TopNav } from "./TopNav";
import {
  Bot,
  LineChart,
  PieChart,
  Briefcase,
  FileText,
  Users,
  BookOpen,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "AI Advisor Copilot", icon: Bot },
  { href: "/plan-snapshot", label: "Plan Snapshot", icon: LineChart },
  { href: "/allocation", label: "Allocation Analysis", icon: PieChart },
  { href: "/holdings", label: "Holdings Analysis", icon: Briefcase },
  { href: "/proposals", label: "Proposal Builder", icon: FileText },
  { href: "/participant-outcomes", label: "Participant Outcomes", icon: Users },
  { href: "/pitch-book", label: "Pitch Book", icon: BookOpen },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen flex-col bg-background text-foreground overflow-hidden">
      <TopNav />
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`relative border-r border-border/60 flex-col hidden md:flex flex-shrink-0 transition-all duration-200 ${
            collapsed ? "w-[60px]" : "w-60"
          }`}
          style={{ background: "hsl(222 38% 12%)" }}
        >
          {/* Collapse toggle */}
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="absolute -right-3.5 top-5 z-20 w-7 h-7 rounded-full flex items-center justify-center shadow-md border border-border/80 hover:border-primary/60 transition-colors"
            style={{ background: "hsl(222 34% 18%)" }}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
            ) : (
              <ChevronLeft className="w-3.5 h-3.5 text-muted-foreground" />
            )}
          </button>

          <nav className="flex-1 p-3 pt-5 space-y-0.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = location === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  className={`flex items-center gap-3 rounded-lg text-sm font-medium transition-all duration-150 ${
                    collapsed ? "justify-center px-2 py-2.5" : "px-3 py-2.5"
                  } ${
                    isActive
                      ? "bg-primary/15 text-primary border border-primary/25 shadow-sm"
                      : "text-muted-foreground hover:bg-white/5 hover:text-foreground border border-transparent"
                  }`}
                >
                  <Icon className={`flex-shrink-0 transition-colors ${collapsed ? "w-5 h-5" : "w-4.5 h-4.5"} ${isActive ? "text-primary" : ""}`} />
                  {!collapsed && <span className="truncate leading-none">{item.label}</span>}
                </Link>
              );
            })}
          </nav>

          {/* Bottom branding */}
          {!collapsed && (
            <div className="px-4 pb-4 pt-2 border-t border-border/40">
              <p className="text-[10px] text-muted-foreground/50 leading-tight">Capital Group</p>
              <p className="text-[10px] text-muted-foreground/35 leading-tight">Institutional Advisor Platform</p>
            </div>
          )}
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
