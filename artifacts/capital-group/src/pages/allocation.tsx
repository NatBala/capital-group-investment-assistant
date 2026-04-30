import { useGetAllocation } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, ZAxis, Label
} from "recharts";
import { AlertCircle, AlertTriangle, CheckCircle, MessageSquare } from "lucide-react";

const ALLOC_COLORS: Record<string, string> = {
  "U.S. Equity": "#3b82f6",
  "International Equity": "#10b981",
  "Core Bond": "#f59e0b",
  "Target Date": "#8b5cf6",
  "Stable Value": "#6b7280",
  "Cash": "#94a3b8",
  "Other": "#ec4899",
};

const POSITION_COLORS: Record<string, string> = {
  overweight: "#ef4444",
  neutral: "#64748b",
  underweight: "#3b82f6",
};

function HeatCell({ position }: { position: string }) {
  const bg = position === "overweight" ? "bg-red-500/30 text-red-400" : position === "underweight" ? "bg-blue-500/30 text-blue-400" : "bg-muted/30 text-muted-foreground";
  return <div className={`text-[9px] text-center px-1 py-0.5 rounded font-medium ${bg}`}>{position === "overweight" ? "OW" : position === "underweight" ? "UW" : "N"}</div>;
}

export default function Allocation() {
  const { data, isLoading } = useGetAllocation();

  if (isLoading || !data) {
    return <div className="p-6 space-y-4"><Skeleton className="h-96 w-full" /></div>;
  }

  const d = data as any;

  const currentPieData = d.currentAllocation.map((c: any) => ({ name: c.category, value: c.currentPct }));
  const proposedPieData = d.currentAllocation.map((c: any) => ({ name: c.category, value: c.proposedPct }));

  const riskReturnData = [
    { name: "Current Lineup", return: d.currentRisk?.annualReturn || 5.6, risk: d.currentRisk?.annualRisk || 9.1, z: 1 },
    { name: "Proposed Lineup", return: d.proposedRisk?.annualReturn || 6.4, risk: d.proposedRisk?.annualRisk || 8.6, z: 1 },
    { name: "Benchmark", return: 5.9, risk: 8.8, z: 1 },
  ];

  const insightIcons: Record<string, React.ElementType> = {
    danger: AlertCircle,
    warning: AlertTriangle,
    success: CheckCircle,
    info: MessageSquare,
  };
  const insightColors: Record<string, string> = {
    danger: "text-red-400",
    warning: "text-amber-400",
    success: "text-emerald-400",
    info: "text-blue-400",
  };

  return (
    <div className="p-5 space-y-4 overflow-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Allocation Analysis</h1>
        <span className="text-xs text-muted-foreground">Data as of May 15, 2024</span>
      </div>

      <div className="grid grid-cols-12 gap-4">
        {/* 1. Allocation Comparison Pies */}
        <Card className="col-span-5 bg-card border-border/50">
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">① Allocation Comparison by Morningstar Category</CardTitle></CardHeader>
          <CardContent className="px-3 pb-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] text-center text-muted-foreground mb-2 font-semibold uppercase tracking-wider">Current Allocation</p>
                <div className="h-[160px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={currentPieData} dataKey="value" cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={2}>
                        {currentPieData.map((e: any, i: number) => <Cell key={i} fill={ALLOC_COLORS[e.name] || "#64748b"} />)}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", fontSize: 10 }} formatter={(v: any) => `${v}%`} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="text-center">
                  <p className="text-[9px] text-muted-foreground">$4.28B Total Assets</p>
                  <p className="text-xs font-bold text-amber-400 mt-0.5">Div. Score: 63 / Moderate</p>
                </div>
              </div>
              <div>
                <p className="text-[10px] text-center text-muted-foreground mb-2 font-semibold uppercase tracking-wider">Proposed Allocation</p>
                <div className="h-[160px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={proposedPieData} dataKey="value" cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={2}>
                        {proposedPieData.map((e: any, i: number) => <Cell key={i} fill={ALLOC_COLORS[e.name] || "#64748b"} />)}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", fontSize: 10 }} formatter={(v: any) => `${v}%`} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="text-center">
                  <p className="text-[9px] text-muted-foreground">$4.28B Total Assets</p>
                  <p className="text-xs font-bold text-emerald-400 mt-0.5">Div. Score: 82 / Strong</p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2 justify-center">
              {d.currentAllocation.map((c: any, i: number) => (
                <div key={i} className="flex items-center gap-1 text-[9px] text-muted-foreground">
                  <span className="w-2 h-2 rounded-full" style={{ background: ALLOC_COLORS[c.category] || "#64748b" }} />
                  {c.category}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 3. Asset-Style Matrix */}
        <Card className="col-span-3 bg-card border-border/50">
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">③ Asset-Style Matrix (vs. Benchmark)</CardTitle></CardHeader>
          <CardContent className="px-3 pb-3">
            <div className="space-y-2">
              <div>
                <p className="text-[9px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">Equity Style</p>
                <div className="grid grid-cols-4 gap-1 text-[9px]">
                  <div className="text-muted-foreground" />
                  {["Value", "Blend", "Growth"].map(h => <div key={h} className="text-center text-muted-foreground font-medium">{h}</div>)}
                  {[
                    { label: "Large", value: "12%", blend: "18%", growth: "22%" },
                    { label: "Mid", label2: "", value: "4%", blend: "7%", growth: "6%" },
                    { label: "Small", value: "1%", blend: "2%", growth: "2%" },
                  ].flatMap((row, i) => [
                    <div key={`l-${i}`} className="text-muted-foreground font-medium text-[9px]">{row.label}</div>,
                    <div key={`v-${i}`} className="text-center py-1 bg-blue-500/20 rounded text-blue-300 font-medium">{row.value}</div>,
                    <div key={`b-${i}`} className="text-center py-1 bg-muted/20 rounded text-muted-foreground">{row.blend}</div>,
                    <div key={`g-${i}`} className="text-center py-1 bg-red-500/20 rounded text-red-300 font-medium">{row.growth}</div>,
                  ])}
                </div>
              </div>
              <div>
                <p className="text-[9px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">Fixed Income Style</p>
                <div className="grid grid-cols-2 gap-1 text-[9px]">
                  {[
                    { label: "Short Duration", pct: "18%" },
                    { label: "Intermediate", pct: "54%" },
                    { label: "Long Duration", pct: "28%" },
                  ].map((row, i) => (
                    <div key={i} className="flex justify-between bg-muted/20 rounded px-2 py-1">
                      <span className="text-muted-foreground">{row.label}</span>
                      <span className="font-medium text-foreground">{row.pct}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Allocation Insights */}
        <Card className="col-span-4 bg-card border-border/50 row-span-3">
          <CardHeader className="pb-2 pt-4 px-4">
            <CardTitle className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Allocation Insights</CardTitle>
          </CardHeader>
          <CardContent className="px-3 pb-3 space-y-4 overflow-y-auto max-h-[560px]">
            {(d.insights || []).map((insight: any, i: number) => {
              const Icon = insightIcons[insight.type] || CheckCircle;
              return (
                <div key={i} className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-3.5 h-3.5 flex-shrink-0 ${insightColors[insight.type]}`} />
                    <span className={`text-xs font-bold ${insightColors[insight.type]}`}>{insight.title}</span>
                  </div>
                  {(insight.bullets || []).map((b: string, j: number) => (
                    <p key={j} className="text-[10px] text-foreground/70 leading-relaxed pl-5">• {b}</p>
                  ))}
                  <button className="text-[9px] text-blue-400 pl-5 hover:underline">View details →</button>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* 2. Allocation Comparison Table */}
        <Card className="col-span-8 bg-card border-border/50">
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">② Allocation Comparison by Morningstar Category</CardTitle></CardHeader>
          <CardContent className="px-3 pb-3">
            <div className="overflow-x-auto">
              <table className="w-full text-[10px]">
                <thead className="border-b border-border/30">
                  <tr className="text-[9px] text-muted-foreground uppercase tracking-wider">
                    <th className="text-left pb-2 font-semibold">Category (Morningstar)</th>
                    <th className="text-right pb-2 font-semibold">Current %</th>
                    <th className="text-right pb-2 font-semibold">Proposed %</th>
                    <th className="text-right pb-2 font-semibold">Change (bps)</th>
                    <th className="text-right pb-2 font-semibold">Benchmark %</th>
                    <th className="text-right pb-2 font-semibold">vs. Benchmark (Cur.)</th>
                    <th className="text-right pb-2 font-semibold">vs. Benchmark (Prop.)</th>
                    <th className="text-left pb-2 font-semibold pl-3">Commentary</th>
                  </tr>
                </thead>
                <tbody>
                  {d.currentAllocation.map((row: any, i: number) => (
                    <tr key={i} className="border-b border-border/20 hover:bg-muted/20">
                      <td className="py-2 font-medium flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: ALLOC_COLORS[row.category] || "#64748b" }} />
                        {row.category}
                      </td>
                      <td className="py-2 text-right">{row.currentPct}%</td>
                      <td className="py-2 text-right font-medium text-foreground">{row.proposedPct}%</td>
                      <td className={`py-2 text-right font-bold ${row.change > 0 ? "text-emerald-400" : row.change < 0 ? "text-red-400" : "text-muted-foreground"}`}>
                        {row.change > 0 ? "+" : ""}{row.change}
                      </td>
                      <td className="py-2 text-right text-muted-foreground">{row.benchmark}%</td>
                      <td className={`py-2 text-right font-medium ${(row.vsCurrentBenchmark || 0) > 0 ? "text-emerald-400" : (row.vsCurrentBenchmark || 0) < 0 ? "text-red-400" : "text-muted-foreground"}`}>
                        {(row.vsCurrentBenchmark || 0) > 0 ? "+" : ""}{row.vsCurrentBenchmark || 0}
                      </td>
                      <td className={`py-2 text-right font-medium ${(row.vsProposedBenchmark || 0) > 0 ? "text-emerald-400" : (row.vsProposedBenchmark || 0) < 0 ? "text-red-400" : "text-muted-foreground"}`}>
                        {(row.vsProposedBenchmark || 0) > 0 ? "+" : ""}{row.vsProposedBenchmark || 0}
                      </td>
                      <td className="py-2 text-muted-foreground pl-3 max-w-[200px] text-[9px] leading-tight">{row.commentary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Section 4: Allocation by Broad Asset Class */}
        <Card className="col-span-8 bg-card border-border/50">
          <CardHeader className="pb-2 pt-3 px-4"><CardTitle className="text-xs font-semibold">④ Allocation by Broad Asset Class</CardTitle></CardHeader>
          <CardContent className="px-3 pb-3 space-y-3">
            {[
              { label: "Current Allocation", alloc: d.currentAllocation, scoreLabel: "Div. Score: 63 / Moderate", scoreColor: "text-amber-400" },
              { label: "Proposed Allocation", alloc: d.currentAllocation.map((c: any) => ({ ...c, currentPct: c.proposedPct })), scoreLabel: "Div. Score: 82 / Strong", scoreColor: "text-emerald-400" },
            ].map((row, ri) => {
              const total = (row.alloc as any[]).reduce((s: number, c: any) => s + (c.currentPct || 0), 0);
              return (
                <div key={ri}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[9px] text-muted-foreground font-semibold">{row.label}</span>
                    <span className={`text-[9px] font-bold ${row.scoreColor}`}>{row.scoreLabel}</span>
                  </div>
                  <div className="flex h-7 rounded-lg overflow-hidden w-full">
                    {(row.alloc as any[]).map((c: any, ci: number) => {
                      const pct = ((c.currentPct || 0) / total) * 100;
                      return (
                        <div
                          key={ci}
                          style={{ width: `${pct}%`, backgroundColor: ALLOC_COLORS[c.category] || "#64748b" }}
                          className="flex items-center justify-center overflow-hidden"
                          title={`${c.category}: ${c.currentPct}%`}
                        >
                          {pct > 8 && <span className="text-[8px] font-bold text-white/90 px-0.5 truncate">{c.currentPct}%</span>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
            <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1">
              {d.currentAllocation.map((c: any, i: number) => (
                <div key={i} className="flex items-center gap-1 text-[9px] text-muted-foreground">
                  <span className="w-2 h-2 rounded-sm" style={{ background: ALLOC_COLORS[c.category] || "#64748b" }} />
                  {c.category}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row: Sector + Regional + Diversification + Risk/Return */}
      <div className="grid grid-cols-12 gap-4">
        {/* Sector Exposure */}
        <Card className="col-span-3 bg-card border-border/50">
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">⑤ Sector Exposure (vs. Benchmark)</CardTitle></CardHeader>
          <CardContent className="px-3 pb-3 space-y-1">
            {(d.sectorExposure || []).map((s: any, i: number) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-[9px] text-muted-foreground w-24 flex-shrink-0">{s.sector}</span>
                <HeatCell position={s.position} />
              </div>
            ))}
            <div className="flex gap-3 mt-2 pt-2 border-t border-border/30">
              {[["bg-red-500/30 text-red-400", "Overweight"], ["bg-muted/30 text-muted-foreground", "Neutral"], ["bg-blue-500/30 text-blue-400", "Underweight"]].map(([cls, label]) => (
                <span key={label} className="flex items-center gap-1 text-[9px] text-muted-foreground">
                  <span className={`px-1.5 py-0.5 rounded text-[8px] font-medium ${cls}`}>{label[0]}</span>{label}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Regional Exposure */}
        <Card className="col-span-3 bg-card border-border/50">
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">⑥ Regional Exposure (vs. Benchmark)</CardTitle></CardHeader>
          <CardContent className="px-3 pb-3 space-y-1">
            {(d.regionalExposure || []).map((r: any, i: number) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-[9px] text-muted-foreground w-28 flex-shrink-0">{r.region}</span>
                <HeatCell position={r.position} />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Diversification Improvement */}
        <Card className="col-span-3 bg-card border-border/50">
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">⑦ Diversification Improvement</CardTitle></CardHeader>
          <CardContent className="px-3 pb-3 space-y-4">
            {[
              { label: "Diversification Score", current: d.diversificationScore || 68, proposed: d.proposedScore || 82, higher: true, note: "Higher is better" },
              { label: "Correlation Score", current: d.correlationScore || 61, proposed: d.proposedCorrelation || 78, higher: true, note: "Higher is better" },
              { label: "Category Balance", current: d.categoryBalance || 0.48, proposed: d.proposedCategoryBalance || 0.32, higher: false, note: "Lower is better" },
            ].map((item, i) => {
              const improved = item.higher ? item.proposed > item.current : item.proposed < item.current;
              return (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] text-muted-foreground">{item.label}</span>
                    <span className={`text-[9px] font-medium ${improved ? "text-emerald-400" : "text-red-400"}`}>{improved ? "Strong" : ""} improvement</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <span className="text-muted-foreground">{item.current}</span>
                    <span className="text-muted-foreground text-xs">→</span>
                    <span className={improved ? "text-emerald-400" : "text-foreground"}>{item.proposed}</span>
                  </div>
                  <p className="text-[9px] text-muted-foreground">{item.note}</p>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Risk/Return */}
        <Card className="col-span-3 bg-card border-border/50">
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">⑧ Risk / Return Analysis (3-Year Horizon)</CardTitle></CardHeader>
          <CardContent className="px-2 pb-3 h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ left: -10, right: 10, top: 10, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" strokeOpacity={0.4} />
                <XAxis dataKey="risk" name="Risk (Std Dev)" tick={{ fontSize: 9, fill: "#64748b" }} label={{ value: "Annualized Risk (Std. Dev.)", position: "insideBottom", offset: -2, fontSize: 9, fill: "#64748b" }} domain={[8, 10]} />
                <YAxis dataKey="return" name="Return" tick={{ fontSize: 9, fill: "#64748b" }} domain={[5, 7]} />
                <ZAxis range={[60, 60]} />
                <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", fontSize: 10 }} cursor={{ strokeDasharray: "3 3" }} formatter={(v: any, name: string) => [`${v}%`, name]} />
                {riskReturnData.map((entry, i) => (
                  <Scatter key={i} name={entry.name} data={[entry]} fill={["#60a5fa", "#34d399", "#f59e0b"][i]} />
                ))}
              </ScatterChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
