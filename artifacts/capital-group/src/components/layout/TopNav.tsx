import { Search, Bell, Settings } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";

export function TopNav() {
  return (
    <header
      className="h-14 border-b border-border/70 flex items-center justify-between px-5 shrink-0"
      style={{ background: "hsl(222 38% 12%)" }}
    >
      <div className="flex items-center gap-5">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm shadow-sm shadow-primary/30">
            CG
          </div>
          <span className="font-semibold text-base tracking-tight text-foreground">
            Capital Group Investment Assistant
          </span>
        </div>

        <div className="h-5 w-px bg-border/60 hidden md:block" />

        <div className="hidden md:flex items-center gap-2.5">
          <span className="text-sm font-medium text-foreground/80">Samsung 401(k) Plan</span>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/12 border border-emerald-500/25 text-emerald-400 text-xs font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block" />
            Live Meeting Prep
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative w-56 hidden lg:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            placeholder="Search plans, clients, or insights"
            className="w-full pl-8 bg-background/60 border-border/50 focus-visible:ring-primary h-8 text-sm"
          />
        </div>

        <button className="relative text-muted-foreground hover:text-foreground transition-colors p-1.5 rounded-lg hover:bg-white/6">
          <Bell className="w-4.5 h-4.5" />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-primary rounded-full" />
        </button>
        <button className="text-muted-foreground hover:text-foreground transition-colors p-1.5 rounded-lg hover:bg-white/6">
          <Settings className="w-4.5 h-4.5" />
        </button>

        <Avatar className="w-7 h-7 border border-border/60">
          <AvatarImage src="" />
          <AvatarFallback className="bg-primary/20 text-primary text-[11px] font-semibold">ID</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
