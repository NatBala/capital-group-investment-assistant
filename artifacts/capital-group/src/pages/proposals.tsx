import { useState } from "react";
import { useGetProposals } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronRight, CheckCircle, ChevronLeft, Maximize2, Download, Sparkles, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const TYPE_COLORS: Record<string, string> = {
  Swap: "bg-blue-500/20 text-blue-400 border-blue-500/40",
  Add: "bg-emerald-500/20 text-emerald-400 border-emerald-500/40",
  Trim: "bg-amber-500/20 text-amber-400 border-amber-500/40",
  Watch: "bg-slate-500/20 text-slate-400 border-slate-500/40",
};
const PRIORITY_COLORS: Record<string, string> = {
  High: "text-emerald-400",
  Medium: "text-amber-400",
  Low: "text-muted-foreground",
};

const SLIDES = [
  {
    id: 1,
    title: "Executive Overview",
    description: "Plan health, key metrics & fee savings story",
    src: "/pitch-slide-1.png",
    badge: "Slide 1 of 2",
  },
  {
    id: 2,
    title: "Proposed Lineup & Outcomes",
    description: "Fund changes, participant outcomes & fiduciary scorecard",
    src: "/pitch-slide-2.png",
    badge: "Slide 2 of 2",
  },
];

function PitchBookViewer() {
  const [active, setActive] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const slide = SLIDES[active];

  return (
    <div className="space-y-3">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-violet-500/20 border border-violet-500/40 flex items-center justify-center">
            <BookOpen className="w-3.5 h-3.5 text-violet-400" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-foreground">AI-Generated Pitch Book</h2>
            <p className="text-[10px] text-muted-foreground">Samsung 401(k) Plan · Capital Group · May 2024</p>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <div className="flex items-center gap-1 bg-violet-500/10 border border-violet-500/30 rounded-full px-2.5 py-1">
            <Sparkles className="w-3 h-3 text-violet-400" />
            <span className="text-[10px] text-violet-400 font-semibold">AI Generated</span>
          </div>
          <button
            onClick={() => window.open(slide.src, "_blank")}
            className="flex items-center gap-1.5 text-[10px] text-muted-foreground hover:text-foreground bg-white/4 hover:bg-white/8 border border-border/40 rounded-lg px-2.5 py-1.5 transition-all"
          >
            <Download className="w-3 h-3" /> Export slide
          </button>
          <button
            onClick={() => setFullscreen(!fullscreen)}
            className="flex items-center gap-1.5 text-[10px] text-muted-foreground hover:text-foreground bg-white/4 hover:bg-white/8 border border-border/40 rounded-lg px-2.5 py-1.5 transition-all"
          >
            <Maximize2 className="w-3 h-3" /> {fullscreen ? "Collapse" : "Fullscreen"}
          </button>
        </div>
      </div>

      {/* Slide tabs */}
      <div className="flex gap-2">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setActive(i)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-all ${
              active === i
                ? "bg-violet-500/15 border-violet-500/50 text-violet-300"
                : "bg-white/3 border-border/40 text-muted-foreground hover:border-border/70 hover:text-foreground"
            }`}
          >
            <span className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold flex-shrink-0 ${active === i ? "bg-violet-500/30 text-violet-300" : "bg-white/8 text-muted-foreground"}`}>
              {s.id}
            </span>
            {s.title}
          </button>
        ))}
      </div>

      {/* Main slide viewer */}
      <div className={`relative bg-black/40 border border-border/40 rounded-2xl overflow-hidden transition-all duration-300 ${fullscreen ? "h-[75vh]" : "h-[52vh]"}`}>
        <AnimatePresence mode="wait">
          <motion.img
            key={slide.src}
            src={slide.src}
            alt={slide.title}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full object-contain"
          />
        </AnimatePresence>

        {/* Overlay nav */}
        <div className="absolute inset-0 flex items-center justify-between px-4 pointer-events-none">
          <button
            onClick={() => setActive(Math.max(0, active - 1))}
            disabled={active === 0}
            className={`w-9 h-9 rounded-full flex items-center justify-center border backdrop-blur-sm pointer-events-auto transition-all ${
              active === 0
                ? "opacity-30 cursor-not-allowed bg-black/20 border-white/10"
                : "bg-black/50 border-white/20 hover:bg-black/70 text-white"
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setActive(Math.min(SLIDES.length - 1, active + 1))}
            disabled={active === SLIDES.length - 1}
            className={`w-9 h-9 rounded-full flex items-center justify-center border backdrop-blur-sm pointer-events-auto transition-all ${
              active === SLIDES.length - 1
                ? "opacity-30 cursor-not-allowed bg-black/20 border-white/10"
                : "bg-black/50 border-white/20 hover:bg-black/70 text-white"
            }`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom info strip */}
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent px-5 py-3 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold text-white">{slide.title}</p>
            <p className="text-[10px] text-white/60">{slide.description}</p>
          </div>
          <div className="flex items-center gap-2 mb-0.5">
            {SLIDES.map((_, i) => (
              <button key={i} onClick={() => setActive(i)} className={`w-1.5 h-1.5 rounded-full transition-all ${active === i ? "bg-violet-400 w-4" : "bg-white/30 hover:bg-white/60"}`} />
            ))}
          </div>
        </div>
      </div>

      {/* Thumbnail strip */}
      <div className="grid grid-cols-2 gap-3">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setActive(i)}
            className={`relative rounded-xl overflow-hidden border transition-all ${
              active === i ? "border-violet-500/60 ring-1 ring-violet-500/30" : "border-border/40 hover:border-border/70"
            }`}
          >
            <img src={s.src} alt={s.title} className="w-full aspect-video object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end px-3 py-2">
              <div className="text-left">
                <p className="text-[9px] font-bold text-white">{s.badge}</p>
                <p className="text-[9px] text-white/70">{s.title}</p>
              </div>
              {active === i && (
                <div className="ml-auto w-2 h-2 rounded-full bg-violet-400 animate-pulse flex-shrink-0" />
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Proposals() {
  const { data, isLoading } = useGetProposals();

  if (isLoading || !data) {
    return (
      <div className="p-6 space-y-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-[52vh] w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  const d = data as any; // eslint-disable-line @typescript-eslint/no-explicit-any

  return (
    <div className="p-5 space-y-5 overflow-auto">

      {/* Page header */}
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Pitch Book</h1>
          <p className="text-xs text-muted-foreground mt-0.5">AI-generated pitch book + proposal builder for Samsung Electronics America 401(k).</p>
        </div>
        <div className="ml-auto flex gap-2">
          <button className="text-xs px-3 py-1.5 rounded-lg bg-emerald-600/20 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-600/30 font-medium">✓ Approve Proposal</button>
          <button className="text-xs px-3 py-1.5 rounded-lg bg-muted/30 border border-border/40 text-muted-foreground hover:bg-muted/50">↓ Export PDF</button>
        </div>
      </div>

      {/* ── AI Pitch Book Viewer ── */}
      <div className="bg-card/50 border border-border/50 rounded-2xl p-5">
        <PitchBookViewer />
      </div>

      {/* ── KPI Bar ── */}
      <div className="grid grid-cols-6 gap-3">
        {[
          { label: "Total Position Changes", value: `${d.totalChanges || 14} / ${d.totalEligible || 18}`, sub: `${d.assetsImpacted || 77.8}% of assets impacted` },
          { label: "Adds", value: String(d.adds || 4), sub: `${d.addsAssetsImpacted || 23.6}% of assets`, color: "text-emerald-400" },
          { label: "Reductions", value: String(d.reductions || 5), sub: `${d.reductionsAssetsImpacted || 18.4}% of assets`, color: "text-red-400" },
          { label: "Estimated Turnover", value: `${d.estimatedTurnover || 28.7}%`, sub: "Within target range" },
          { label: "Fee Impact (Est.)", value: `-$${Math.abs(d.feeImpact || 1.02)}M`, sub: `${d.feeDelta || -2.6} bps blended`, color: "text-emerald-400" },
          { label: "Committee Readiness", value: d.committeeReadiness || "High", sub: "Strong case & alignment", color: "text-emerald-400" },
        ].map((kpi, i) => (
          <Card key={i} className="bg-card border-border/50">
            <CardContent className="pt-3 px-3 pb-3">
              <p className="text-[9px] text-muted-foreground uppercase tracking-wider mb-1 leading-tight">{kpi.label}</p>
              <p className={`text-xl font-bold ${kpi.color || "text-foreground"}`}>{kpi.value}</p>
              <p className="text-[9px] text-muted-foreground mt-0.5">{kpi.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* ── Proposal table + sidebar ── */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-9">
          <Card className="bg-card border-border/50">
            <CardHeader className="pb-2 pt-4 px-4">
              <div className="flex items-center gap-3">
                <CardTitle className="text-sm font-semibold">Proposal Builder – Changes in Positions</CardTitle>
                <div className="ml-auto flex gap-2">
                  {["Category: All", "Committee Priority: All", "Phase: All"].map((f, i) => (
                    <select key={i} className="text-[9px] bg-muted/30 border border-border/40 rounded px-2 py-1 text-muted-foreground">
                      <option>{f}</option>
                    </select>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent className="px-3 pb-3">
              <div className="overflow-x-auto">
                <table className="w-full text-[10px]">
                  <thead className="border-b border-border/30">
                    <tr className="text-[9px] text-muted-foreground uppercase tracking-wider">
                      <th className="text-left pb-2 pr-2">Type</th>
                      <th className="text-left pb-2">Current Holding</th>
                      <th className="text-right pb-2">Wt%</th>
                      <th className="text-left pb-2 pl-2">Ticker</th>
                      <th className="text-left pb-2">Proposed American Funds Fund</th>
                      <th className="text-right pb-2">Prop. Wt%</th>
                      <th className="text-right pb-2">Chg (bps)</th>
                      <th className="text-right pb-2">Fee Δ (bps)</th>
                      <th className="text-right pb-2">1Y</th>
                      <th className="text-right pb-2">3Y</th>
                      <th className="text-right pb-2">5Y</th>
                      <th className="text-left pb-2 pl-2">Rationale</th>
                      <th className="text-center pb-2">Priority</th>
                      <th className="text-center pb-2">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(d.positions || []).map((row: any, i: number) => ( // eslint-disable-line @typescript-eslint/no-explicit-any
                      <tr key={i} className="border-b border-border/20 hover:bg-muted/20">
                        <td className="py-2 pr-2">
                          <span className={`text-[9px] px-1.5 py-0.5 rounded border font-medium ${TYPE_COLORS[row.type] || "bg-muted/30 text-muted-foreground border-border/40"}`}>
                            {row.type}
                          </span>
                        </td>
                        <td className="py-2 font-medium max-w-[110px]"><div className="truncate">{row.currentHolding || "—"}</div></td>
                        <td className="py-2 text-right text-muted-foreground">{row.currentWeight > 0 ? `${row.currentWeight}%` : "—"}</td>
                        <td className="py-2 pl-2 font-mono text-[9px] text-blue-400">{row.ticker}</td>
                        <td className="py-2 font-medium max-w-[160px]"><div className="truncate text-foreground">{row.proposedFund || "—"}</div></td>
                        <td className="py-2 text-right font-medium">{row.proposedWeight > 0 ? `${row.proposedWeight}%` : "—"}</td>
                        <td className={`py-2 text-right font-bold ${row.change > 0 ? "text-emerald-400" : row.change < 0 ? "text-red-400" : "text-muted-foreground"}`}>
                          {row.change > 0 ? "+" : ""}{row.change}
                        </td>
                        <td className={`py-2 text-right ${row.feeDelta < 0 ? "text-emerald-400" : row.feeDelta > 0 ? "text-red-400" : "text-muted-foreground"}`}>
                          {row.feeDelta > 0 ? "+" : ""}{row.feeDelta}
                        </td>
                        <td className="py-2 text-right text-muted-foreground">{row.return1y}</td>
                        <td className="py-2 text-right text-muted-foreground">{row.return3y}</td>
                        <td className="py-2 text-right text-muted-foreground">{row.return5y}</td>
                        <td className="py-2 pl-2 text-[9px] text-muted-foreground max-w-[130px] leading-tight">{row.rationale}</td>
                        <td className={`py-2 text-center text-[9px] font-semibold ${PRIORITY_COLORS[row.priority] || "text-muted-foreground"}`}>{row.priority}</td>
                        <td className="py-2 text-center">
                          <span className={`text-[9px] px-1.5 py-0.5 rounded border font-medium ${row.status === "Watchlist" ? "bg-slate-500/20 text-slate-400 border-slate-500/40" : "bg-blue-500/10 text-blue-400 border-blue-500/20"}`}>{row.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="text-[9px] text-muted-foreground mt-2">Showing 1 to {(d.positions || []).length} of 14 changes &nbsp;|&nbsp; Page size: 10</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="col-span-3 space-y-3">
          <Card className="bg-card border-border/50">
            <CardHeader className="pb-2 pt-4 px-4">
              <CardTitle className="text-xs font-semibold">Recommendation Summary</CardTitle>
            </CardHeader>
            <CardContent className="px-4 pb-4 space-y-3">
              <div>
                <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5">Top Swaps</p>
                {(d.recommendationSummary?.topSwaps || []).map((swap: any, i: number) => ( // eslint-disable-line @typescript-eslint/no-explicit-any
                  <div key={i} className="flex items-center gap-1.5 text-[9px] mb-1 flex-wrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                    <span className="text-muted-foreground">{swap.from}</span>
                    <span className="text-muted-foreground">→</span>
                    <span className="text-foreground">{swap.to}</span>
                    <span className={`ml-auto flex-shrink-0 font-bold ${swap.change > 0 ? "text-emerald-400" : "text-red-400"}`}>({swap.change > 0 ? "+" : ""}{swap.change})</span>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5">Strategic Rationale</p>
                <p className="text-[9px] text-foreground/70 leading-relaxed">{d.recommendationSummary?.strategicRationale}</p>
              </div>
              <div>
                <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5">Implementation Notes</p>
                {(d.recommendationSummary?.implementationNotes || []).map((note: string, i: number) => (
                  <p key={i} className="text-[9px] text-foreground/70 leading-relaxed">• {note}</p>
                ))}
              </div>
              <div>
                <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5">Suggested Talking Points</p>
                {(d.recommendationSummary?.talkingPoints || []).map((tp: string, i: number) => (
                  <div key={i} className="flex items-start gap-1.5 mb-1">
                    <CheckCircle className="w-2.5 h-2.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <p className="text-[9px] text-foreground/70 leading-relaxed">{tp}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border/50">
            <CardHeader className="pb-2 pt-4 px-4 flex flex-row items-center justify-between">
              <CardTitle className="text-xs font-semibold">Likely Questions from Samsung</CardTitle>
              <span className="text-[9px] text-blue-400">Suggested Responses</span>
            </CardHeader>
            <CardContent className="px-4 pb-4 space-y-2.5">
              {(d.likelyQuestions || []).map((qa: any, i: number) => ( // eslint-disable-line @typescript-eslint/no-explicit-any
                <div key={i} className="space-y-0.5 pb-2 border-b border-border/20 last:border-0">
                  <div className="flex items-start gap-1">
                    <p className="text-[9px] font-semibold text-foreground/80 leading-relaxed flex-1">{qa.question}</p>
                    <ChevronRight className="w-3 h-3 text-muted-foreground flex-shrink-0 mt-0.5" />
                  </div>
                  <p className="text-[9px] text-emerald-400 leading-relaxed">{qa.response}</p>
                </div>
              ))}
              <button className="text-[9px] text-blue-400 hover:underline">View all questions & responses →</button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
