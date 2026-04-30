import { useGetHoldings } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid, Cell } from "recharts";
import { CheckCircle, Info, AlertTriangle } from "lucide-react";

function HeatCell({ position }: { position: string }) {
  const bg = position === "overweight" ? "bg-red-500/30 text-red-400" : position === "underweight" ? "bg-blue-500/30 text-blue-400" : "bg-muted/30 text-muted-foreground";
  return <div className={`text-[9px] text-center px-1 py-0.5 rounded font-medium ${bg}`}>{position === "overweight" ? "OW" : position === "underweight" ? "UW" : "N"}</div>;
}

const SECTOR_POSITIONS: Record<string, string> = {
  "Technology": "overweight", "Financials": "neutral", "Health Care": "underweight",
  "Consumer Disc.": "overweight", "Comm. Services": "overweight", "Consumer Staples": "neutral",
  "Industrials": "neutral", "Energy": "underweight", "Utilities": "underweight",
  "Real Estate": "underweight", "Materials": "neutral",
};

export default function Holdings() {
  const { data, isLoading } = useGetHoldings();

  if (isLoading || !data) {
    return <div className="p-6 space-y-4"><Skeleton className="h-32 w-full" /><Skeleton className="h-96 w-full" /></div>;
  }

  const d = data as any;

  const insightIcons: Record<string, React.ElementType> = {
    success: CheckCircle,
    info: Info,
    warning: AlertTriangle,
  };
  const insightColors: Record<string, string> = {
    success: "text-emerald-400",
    info: "text-blue-400",
    warning: "text-amber-400",
  };

  const marketCapData = [
    { name: "Large Cap", current: d.marketCapExposure?.current?.largeCap || 78, proposed: d.marketCapExposure?.proposed?.largeCap || 67 },
    { name: "Mid Cap", current: d.marketCapExposure?.current?.midCap || 14, proposed: d.marketCapExposure?.proposed?.midCap || 23 },
    { name: "Small Cap", current: d.marketCapExposure?.current?.smallCap || 8, proposed: d.marketCapExposure?.proposed?.smallCap || 10 },
  ];

  const styleData = [
    { name: "Growth", current: d.styleExposure?.current?.growth || 62, proposed: d.styleExposure?.proposed?.growth || 45 },
    { name: "Blend", current: d.styleExposure?.current?.blend || 26, proposed: d.styleExposure?.proposed?.blend || 33 },
    { name: "Value", current: d.styleExposure?.current?.value || 12, proposed: d.styleExposure?.proposed?.value || 22 },
  ];

  return (
    <div className="p-5 space-y-4 overflow-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Holdings Analysis</h1>
        <span className="text-xs text-muted-foreground">Risk metrics based on 3-year monthly data</span>
      </div>

      {/* 5 KPI metrics */}
      <div className="grid grid-cols-5 gap-3">
        {[
          { label: "Holdings Overlap", value: "18%", sub: "Overlap by Weight", subNote: "26% Current vs 19.6% Proposed", color: "text-foreground" },
          { label: "Concentration Risk", value: "-7.7 pts", sub: "Improvement in HHI", subNote: "26.3% → 19.6%", color: "text-emerald-400" },
          { label: "Active Share", value: "63%", sub: "High active share", subNote: "vs. Benchmark", color: "text-blue-400" },
          { label: "Top 10 Exposure", value: "-6.1 pts", sub: "Reduction in top 10", subNote: "26.4% → 20.3%", color: "text-emerald-400" },
          { label: "Diversification Impr.", value: "+14%", sub: "Increase in div. score", subNote: "0-100 scale", color: "text-emerald-400" },
        ].map((kpi, i) => (
          <Card key={i} className="bg-card border-border/50">
            <CardContent className="pt-4 px-4 pb-4">
              <p className="text-[9px] text-muted-foreground uppercase tracking-wider mb-1">{kpi.label}</p>
              <p className={`text-2xl font-bold ${kpi.color}`}>{kpi.value}</p>
              <p className="text-[9px] text-muted-foreground mt-0.5">{kpi.sub}</p>
              <p className="text-[9px] text-muted-foreground/60">{kpi.subNote}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-4">
        {/* Holdings Overlap Venn + Correlation + Concentration */}
        <div className="col-span-3 space-y-3">
          <Card className="bg-card border-border/50">
            <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">Holdings Overlap by Weight</CardTitle></CardHeader>
            <CardContent className="px-4 pb-4">
              {/* SVG Venn Diagram */}
              <svg viewBox="0 0 200 120" className="w-full h-28">
                <circle cx="75" cy="60" r="50" fill="#3b82f620" stroke="#3b82f6" strokeWidth="1.5" />
                <circle cx="125" cy="60" r="50" fill="#10b98120" stroke="#10b981" strokeWidth="1.5" />
                <text x="55" y="50" textAnchor="middle" className="fill-blue-400" fontSize="8" fontWeight="bold">Current</text>
                <text x="55" y="62" textAnchor="middle" className="fill-blue-300" fontSize="9" fontWeight="bold">26.3%</text>
                <text x="100" y="65" textAnchor="middle" className="fill-white" fontSize="10" fontWeight="bold">18%</text>
                <text x="145" y="50" textAnchor="middle" className="fill-emerald-400" fontSize="8" fontWeight="bold">Proposed</text>
                <text x="145" y="62" textAnchor="middle" className="fill-emerald-300" fontSize="9" fontWeight="bold">19.6%</text>
              </svg>
              <div className="flex justify-between text-[9px] text-muted-foreground">
                <span>● Current Lineup (26.3%)</span>
                <span>● Proposed (19.6%)</span>
              </div>
              <div className="text-[9px] text-muted-foreground text-center mt-1">● Overlap (18%)</div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border/50">
            <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">Correlation Overview</CardTitle></CardHeader>
            <CardContent className="px-4 pb-4">
              <table className="w-full text-[9px]">
                <thead><tr className="text-muted-foreground"><th className="text-left pb-1" /><th className="text-right pb-1">Current</th><th className="text-right pb-1">Proposed</th><th className="text-right pb-1">Benchmark</th></tr></thead>
                <tbody>
                  <tr><td className="py-0.5 text-muted-foreground">Current Lineup</td><td className="text-right font-medium">1.00</td><td className="text-right font-medium">{d.correlationMatrix?.currentToProposed || 0.82}</td><td className="text-right font-medium">{d.correlationMatrix?.currentToBenchmark || 0.91}</td></tr>
                  <tr><td className="py-0.5 text-muted-foreground">Proposed Lineup</td><td className="text-right font-medium">{d.correlationMatrix?.currentToProposed || 0.82}</td><td className="text-right font-medium">1.00</td><td className="text-right font-medium">{d.correlationMatrix?.proposedToBenchmark || 0.88}</td></tr>
                  <tr><td className="py-0.5 text-muted-foreground">Benchmark</td><td className="text-right font-medium">{d.correlationMatrix?.currentToBenchmark || 0.91}</td><td className="text-right font-medium">{d.correlationMatrix?.proposedToBenchmark || 0.88}</td><td className="text-right font-medium">1.00</td></tr>
                </tbody>
              </table>
            </CardContent>
          </Card>

          <Card className="bg-card border-border/50">
            <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">Concentration Summary</CardTitle></CardHeader>
            <CardContent className="px-4 pb-4 space-y-2">
              <div className="grid grid-cols-3 gap-2 text-[9px] text-center">
                <div /><div className="text-muted-foreground font-semibold">Current</div><div className="text-muted-foreground font-semibold">Proposed</div>
                <div className="text-left text-muted-foreground">HHI (Index)</div><div className="font-bold text-foreground">19.6%</div><div className="font-bold text-emerald-400">19.6%</div>
                <div className="text-left text-muted-foreground">Effective #</div><div className="font-bold text-foreground">{d.effectiveHoldingsCurrent || 34}</div><div className="font-bold text-emerald-400">{d.effectiveHoldingsProposed || 52}</div>
              </div>
              <p className="text-[9px] text-emerald-400 font-medium">▲ 7.7 pts improvement in HHI</p>
              <p className="text-[9px] text-emerald-400 font-medium">▲ 18 more effective holdings</p>
            </CardContent>
          </Card>
        </div>

        {/* Top Holdings Comparison */}
        <div className="col-span-5 space-y-3">
          <Card className="bg-card border-border/50">
            <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">Top Holdings Comparison (by Weight)</CardTitle></CardHeader>
            <CardContent className="px-3 pb-3">
              <table className="w-full text-[10px]">
                <thead className="border-b border-border/30">
                  <tr className="text-[9px] text-muted-foreground uppercase tracking-wider">
                    <th className="text-right pb-2 w-5">#</th>
                    <th className="text-left pb-2 pl-2">Company</th>
                    <th className="text-right pb-2">Current</th>
                    <th className="text-right pb-2">Proposed</th>
                    <th className="text-right pb-2">Delta (bps)</th>
                    <th className="text-left pb-2 pl-2">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {(d.topHoldings || []).map((row: any, i: number) => (
                    <tr key={i} className="border-b border-border/20 hover:bg-muted/20">
                      <td className="py-1.5 text-right text-muted-foreground">{row.rank || i + 1}.</td>
                      <td className="py-1.5 pl-2">
                        <div className="font-medium text-foreground">{row.company}</div>
                        <div className="text-[9px] text-muted-foreground">{row.sector}</div>
                      </td>
                      <td className="py-1.5 text-right font-medium">{row.currentExposure.toFixed(2)}%</td>
                      <td className="py-1.5 text-right font-medium">{row.proposedExposure.toFixed(2)}%</td>
                      <td className={`py-1.5 text-right font-bold ${row.delta < 0 ? "text-emerald-400" : "text-orange-400"}`}>
                        {row.delta > 0 ? "+" : ""}{row.delta}
                      </td>
                      <td className="py-1.5 pl-2 text-[9px] text-muted-foreground leading-tight max-w-[140px]">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button className="text-[9px] text-blue-400 mt-2 hover:underline">View Full Holdings Comparison →</button>
            </CardContent>
          </Card>

          {/* Top Adds & Decreases */}
          <div className="grid grid-cols-2 gap-3">
            <Card className="bg-card border-border/50">
              <CardHeader className="pb-2 pt-3 px-4"><CardTitle className="text-xs font-semibold text-emerald-400">Top Adds in Exposure (bps)</CardTitle></CardHeader>
              <CardContent className="px-4 pb-3 space-y-1">
                {(d.topAdds || []).map((item: any, i: number) => (
                  <div key={i} className="flex justify-between items-center text-[10px]">
                    <span className="text-muted-foreground truncate mr-2">{item.company}</span>
                    <span className="font-bold text-emerald-400 flex-shrink-0">+{item.bps}</span>
                  </div>
                ))}
                <div className="border-t border-border/30 pt-1 flex justify-between text-[10px] font-bold">
                  <span className="text-muted-foreground">Total Adds</span>
                  <span className="text-emerald-400">+200</span>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border/50">
              <CardHeader className="pb-2 pt-3 px-4"><CardTitle className="text-xs font-semibold text-red-400">Top Decreases in Exposure (bps)</CardTitle></CardHeader>
              <CardContent className="px-4 pb-3 space-y-1">
                {(d.topDecreases || []).map((item: any, i: number) => (
                  <div key={i} className="flex justify-between items-center text-[10px]">
                    <span className="text-muted-foreground truncate mr-2">{item.company}</span>
                    <span className="font-bold text-red-400 flex-shrink-0">{item.bps}</span>
                  </div>
                ))}
                <div className="border-t border-border/30 pt-1 flex justify-between text-[10px] font-bold">
                  <span className="text-muted-foreground">Total Decreases</span>
                  <span className="text-red-400">-415</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right: Sector Balance + Portfolio Insights */}
        <div className="col-span-4 space-y-3">
          <Card className="bg-card border-border/50">
            <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">Sector Balance (vs. Benchmark)</CardTitle></CardHeader>
            <CardContent className="px-3 pb-3 space-y-1">
              {Object.entries(SECTOR_POSITIONS).map(([sector, pos]) => (
                <div key={sector} className="flex items-center gap-2">
                  <span className="text-[9px] text-muted-foreground w-24 flex-shrink-0">{sector}</span>
                  <HeatCell position={pos} />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-card border-border/50 row-span-2">
            <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Portfolio Insights</CardTitle></CardHeader>
            <CardContent className="px-3 pb-3 space-y-3 overflow-y-auto max-h-[240px]">
              {(d.portfolioInsights || []).map((insight: any, i: number) => {
                const Icon = insightIcons[insight.type] || CheckCircle;
                return (
                  <div key={i} className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Icon className={`w-3.5 h-3.5 flex-shrink-0 ${insightColors[insight.type]}`} />
                      <span className={`text-xs font-bold ${insightColors[insight.type]}`}>{insight.title}</span>
                    </div>
                    {(insight.bullets || []).map((b: string, j: number) => (
                      <p key={j} className="text-[10px] text-foreground/70 leading-relaxed pl-5">• {b}</p>
                    ))}
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Market Cap & Style + Risk Attribution */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-card border-border/50">
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">Market Cap / Style Exposure (vs. Benchmark)</CardTitle></CardHeader>
          <CardContent className="px-2 pb-3 h-[160px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={marketCapData} layout="vertical" margin={{ left: 10, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" strokeOpacity={0.3} horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 9, fill: "#64748b" }} tickFormatter={(v) => `${v}%`} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 9, fill: "#64748b" }} width={55} />
                <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", fontSize: 10 }} formatter={(v: any) => `${v}%`} />
                <Bar dataKey="current" name="Current" fill="#3b82f6" radius={2} />
                <Bar dataKey="proposed" name="Proposed" fill="#10b981" radius={2} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-card border-border/50">
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">Style Exposure (vs. Benchmark)</CardTitle></CardHeader>
          <CardContent className="px-2 pb-3 h-[160px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={styleData} layout="vertical" margin={{ left: 10, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" strokeOpacity={0.3} horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 9, fill: "#64748b" }} tickFormatter={(v) => `${v}%`} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 9, fill: "#64748b" }} width={35} />
                <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", fontSize: 10 }} formatter={(v: any) => `${v}%`} />
                <Bar dataKey="current" name="Current" fill="#3b82f6" radius={2} />
                <Bar dataKey="proposed" name="Proposed" fill="#10b981" radius={2} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-card border-border/50">
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">Risk Attribution (Contribution to Risk)</CardTitle></CardHeader>
          <CardContent className="px-2 pb-3 h-[160px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={d.riskAttribution || []} layout="vertical" margin={{ left: 40, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" strokeOpacity={0.3} horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 9, fill: "#64748b" }} tickFormatter={(v) => `${v}%`} />
                <YAxis dataKey="factor" type="category" tick={{ fontSize: 9, fill: "#64748b" }} width={95} />
                <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", fontSize: 10 }} formatter={(v: any) => `${v}%`} />
                <Bar dataKey="value" radius={2}>
                  {(d.riskAttribution || []).map((entry: any, i: number) => (
                    <Cell key={i} fill={entry.value >= 0 ? "#3b82f6" : "#10b981"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
