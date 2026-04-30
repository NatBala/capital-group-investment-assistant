import { useGetPlanSnapshot } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid
} from "recharts";
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Lightbulb, MessageSquare } from "lucide-react";

const AGE_COLORS = ["#60a5fa", "#34d399", "#f59e0b", "#a78bfa", "#f87171"];
const MS_COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#6b7280", "#94a3b8"];

function ScoreBar({ score, label, color }: { score: number; label: string; color: string }) {
  return (
    <div className="relative h-2 bg-muted/40 rounded-full overflow-hidden">
      <div className={`absolute left-0 top-0 h-full rounded-full ${color}`} style={{ width: `${score}%` }} />
    </div>
  );
}

function KpiCard({ label, value, sub, subColor = "text-emerald-400" }: { label: string; value: string; sub?: string; subColor?: string }) {
  return (
    <div className="bg-card border border-border/50 rounded-xl px-4 py-3 flex flex-col gap-1 min-w-0">
      <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider truncate">{label}</span>
      <span className="text-xl font-bold text-foreground leading-tight">{value}</span>
      {sub && <span className={`text-xs font-medium ${subColor}`}>{sub}</span>}
    </div>
  );
}

export default function PlanSnapshot() {
  const { data, isLoading } = useGetPlanSnapshot();

  if (isLoading || !data) {
    return (
      <div className="p-6 space-y-4">
        <Skeleton className="h-20 w-full" />
        <div className="grid grid-cols-4 gap-4"><Skeleton className="h-24" /><Skeleton className="h-24" /><Skeleton className="h-24" /><Skeleton className="h-24" /></div>
        <div className="grid grid-cols-2 gap-4"><Skeleton className="h-64" /><Skeleton className="h-64" /></div>
      </div>
    );
  }

  const d = data as any;

  return (
    <div className="p-5 space-y-4 overflow-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Plan Snapshot</h1>
        <span className="text-xs text-muted-foreground">Data as of May 31, 2024</span>
      </div>

      {/* 8 KPI Cards */}
      <div className="grid grid-cols-8 gap-2">
        <KpiCard label="Participants" value="48,732" sub="▲ 3.2% QoQ" />
        <KpiCard label="Plan Assets" value="$4.28B" sub="▲ 2.8% QoQ" />
        <KpiCard label="Avg Balance" value="$87,846" sub="▲ 0.6% QoQ" />
        <KpiCard label="Participation Rate" value="87%" sub="▲ 1.4 pts QoQ" />
        <KpiCard label="Avg Contribution" value="6.4%" sub="▲ 0.2 pts QoQ" />
        <KpiCard label="Employer Match" value="4.8%" sub="of Payroll" subColor="text-muted-foreground" />
        <KpiCard label="Net Flows (QoQ)" value="$112.4M" sub="▲ 2.6% QoQ" />
        <KpiCard label="Div. Score" value="63/100" sub="Moderate" subColor="text-amber-400" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-card border-border/50">
          <CardHeader className="pb-2 pt-4 px-4 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-semibold">Assets Growth & Participant Growth</CardTitle>
            <span className="text-[10px] text-muted-foreground bg-muted/30 px-2 py-1 rounded">12 Quarters</span>
          </CardHeader>
          <CardContent className="px-2 pb-3 h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={d.assetGrowthData} margin={{ left: -10, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" strokeOpacity={0.4} />
                <XAxis dataKey="quarter" tick={{ fontSize: 9, fill: "#64748b" }} interval={2} />
                <YAxis yAxisId="left" tick={{ fontSize: 9, fill: "#64748b" }} tickFormatter={(v) => `$${v}B`} domain={["auto", "auto"]} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 9, fill: "#64748b" }} tickFormatter={(v) => `${(v/1000).toFixed(0)}K`} />
                <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", fontSize: 11 }} />
                <Line yAxisId="left" type="monotone" dataKey="assets" stroke="#3b82f6" strokeWidth={2} dot={false} name="Assets ($B)" />
                <Line yAxisId="right" type="monotone" dataKey="participants" stroke="#10b981" strokeWidth={2} dot={false} name="Participants" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-card border-border/50">
          <CardHeader className="pb-2 pt-4 px-4 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-semibold">Contribution Trends by Quarter</CardTitle>
            <span className="text-[10px] text-muted-foreground bg-muted/30 px-2 py-1 rounded">12 Quarters</span>
          </CardHeader>
          <CardContent className="px-2 pb-3 h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={d.contributionTrendData} margin={{ left: -10, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" strokeOpacity={0.4} />
                <XAxis dataKey="quarter" tick={{ fontSize: 9, fill: "#64748b" }} interval={2} />
                <YAxis yAxisId="left" tick={{ fontSize: 9, fill: "#64748b" }} tickFormatter={(v) => `${v}%`} domain={[5, 7]} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 9, fill: "#64748b" }} tickFormatter={(v) => `$${v}`} />
                <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", fontSize: 11 }} />
                <Bar yAxisId="right" dataKey="avgDeferral" fill="#3b82f640" name="Avg Deferral ($)" />
                <Line yAxisId="left" type="monotone" dataKey="deferralRate" stroke="#f59e0b" strokeWidth={2} dot={false} name="Deferral Rate (%)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Demographics + Lineup + Executive Insights */}
      <div className="grid grid-cols-12 gap-4">
        {/* Age Distribution */}
        <Card className="col-span-2 bg-card border-border/50">
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">Participant Age Distribution</CardTitle></CardHeader>
          <CardContent className="px-3 pb-3">
            <div className="h-[140px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={d.ageDistribution || []} dataKey="pct" nameKey="label" cx="50%" cy="50%" innerRadius={35} outerRadius={55} paddingAngle={2}>
                    {(d.ageDistribution || []).map((_: any, i: number) => <Cell key={i} fill={AGE_COLORS[i % AGE_COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", fontSize: 10 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-1 mt-1">
              {(d.ageDistribution || []).map((item: any, i: number) => (
                <div key={i} className="flex items-center justify-between text-[10px]">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: AGE_COLORS[i % AGE_COLORS.length] }} />
                    <span className="text-muted-foreground">{item.label}</span>
                  </span>
                  <span className="font-medium text-foreground">{item.pct}%</span>
                </div>
              ))}
            </div>
            <div className="text-center text-[9px] text-muted-foreground mt-2 font-medium">48,732 Participants</div>
          </CardContent>
        </Card>

        {/* Plan Demographics */}
        <Card className="col-span-3 bg-card border-border/50">
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">Plan Demographics</CardTitle></CardHeader>
          <CardContent className="px-3 pb-3 space-y-3">
            <div>
              <p className="text-[9px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Tenure</p>
              {(d.tenureDistribution || []).map((item: any, i: number) => (
                <div key={i} className="flex items-center gap-2 mb-1">
                  <span className="text-[9px] text-muted-foreground w-16 flex-shrink-0">{item.label}</span>
                  <div className="flex-1 h-1.5 bg-muted/30 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500/70 rounded-full" style={{ width: `${item.pct * 4}%` }} />
                  </div>
                  <span className="text-[9px] font-medium text-foreground w-6 text-right">{item.pct}%</span>
                </div>
              ))}
              <p className="text-[9px] text-muted-foreground mt-1">Average Tenure: <span className="font-semibold text-foreground">6.7 years</span></p>
            </div>
            <div>
              <p className="text-[9px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Salary Bands</p>
              {(d.salaryBands || []).map((item: any, i: number) => (
                <div key={i} className="flex items-center gap-2 mb-1">
                  <span className="text-[9px] text-muted-foreground w-20 flex-shrink-0">{item.label}</span>
                  <div className="flex-1 h-1.5 bg-muted/30 rounded-full overflow-hidden">
                    <div className="h-full bg-violet-500/70 rounded-full" style={{ width: `${item.pct * 4}%` }} />
                  </div>
                  <span className="text-[9px] font-medium text-foreground w-6 text-right">{item.pct}%</span>
                </div>
              ))}
              <p className="text-[9px] text-muted-foreground mt-1">Average Salary: <span className="font-semibold text-foreground">$94,872</span></p>
            </div>
          </CardContent>
        </Card>

        {/* Morningstar Lineup */}
        <Card className="col-span-4 bg-card border-border/50">
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">Current Lineup Inventory by Morningstar Category</CardTitle></CardHeader>
          <CardContent className="px-3 pb-3">
            <table className="w-full text-[10px]">
              <thead>
                <tr className="text-muted-foreground uppercase tracking-wider border-b border-border/30">
                  <th className="text-left pb-1.5 font-semibold">Category</th>
                  <th className="text-right pb-1.5 font-semibold">Funds</th>
                  <th className="text-right pb-1.5 font-semibold">Plan Assets</th>
                  <th className="text-right pb-1.5 font-semibold">% Assets</th>
                  <th className="text-right pb-1.5 font-semibold">vs Target</th>
                </tr>
              </thead>
              <tbody>
                {(d.morningstarCategories || []).map((row: any, i: number) => (
                  <tr key={i} className="border-b border-border/20">
                    <td className="py-1.5 font-medium text-foreground flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: MS_COLORS[i % MS_COLORS.length] }} />
                      {row.category}
                    </td>
                    <td className="py-1.5 text-right text-muted-foreground">{row.funds}</td>
                    <td className="py-1.5 text-right text-muted-foreground">${row.planAssets.toFixed(2)}B</td>
                    <td className="py-1.5 text-right text-muted-foreground">{row.percentAssets}%</td>
                    <td className={`py-1.5 text-right font-semibold ${row.vsTarget > 0 ? "text-emerald-400" : "text-red-400"}`}>
                      {row.vsTarget > 0 ? "+" : ""}{row.vsTarget}%
                    </td>
                  </tr>
                ))}
                <tr className="border-t border-border/50 font-semibold text-foreground">
                  <td className="py-1.5">Total</td>
                  <td className="py-1.5 text-right">36</td>
                  <td className="py-1.5 text-right">$4.28B</td>
                  <td className="py-1.5 text-right">100%</td>
                  <td className="py-1.5 text-right">—</td>
                </tr>
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* Executive Insights */}
        <Card className="col-span-3 bg-card border-border/50">
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Executive Insights</CardTitle></CardHeader>
          <CardContent className="px-3 pb-3 space-y-3 overflow-y-auto max-h-[280px]">
            <div>
              <div className="flex items-center gap-1.5 mb-1.5"><CheckCircle className="w-3 h-3 text-emerald-400" /><span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wide">Major Strengths</span></div>
              {(d.executiveInsights?.strengths || []).map((s: string, i: number) => <p key={i} className="text-[10px] text-foreground/70 leading-relaxed pl-4">• {s}</p>)}
            </div>
            <div>
              <div className="flex items-center gap-1.5 mb-1.5"><AlertTriangle className="w-3 h-3 text-amber-400" /><span className="text-[10px] font-bold text-amber-400 uppercase tracking-wide">Key Risks</span></div>
              {(d.executiveInsights?.keyRisks || []).map((s: string, i: number) => <p key={i} className="text-[10px] text-foreground/70 leading-relaxed pl-4">• {s}</p>)}
            </div>
            <div>
              <div className="flex items-center gap-1.5 mb-1.5"><Lightbulb className="w-3 h-3 text-blue-400" /><span className="text-[10px] font-bold text-blue-400 uppercase tracking-wide">Opportunity Areas</span></div>
              {(d.executiveInsights?.opportunities || []).map((s: string, i: number) => <p key={i} className="text-[10px] text-foreground/70 leading-relaxed pl-4">• {s}</p>)}
            </div>
            <div>
              <div className="flex items-center gap-1.5 mb-1.5"><MessageSquare className="w-3 h-3 text-violet-400" /><span className="text-[10px] font-bold text-violet-400 uppercase tracking-wide">Suggested Conversation Starters</span></div>
              {(d.executiveInsights?.suggestedStarters || []).map((s: string, i: number) => <p key={i} className="text-[10px] text-foreground/70 leading-relaxed pl-4">• {s}</p>)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Risk Scores Row */}
      <div className="grid grid-cols-5 gap-4">
        {/* Overall */}
        <Card className="bg-card border-border/50">
          <CardContent className="pt-4 px-4 pb-4 text-center">
            <p className="text-[9px] text-muted-foreground uppercase tracking-wider mb-2">Risk Score Breakdown</p>
            <div className="w-16 h-16 rounded-full border-4 border-amber-500/60 flex items-center justify-center mx-auto mb-2">
              <span className="text-xl font-bold text-foreground">63</span>
            </div>
            <p className="text-xs font-semibold text-amber-400">Moderate</p>
            <p className="text-[9px] text-muted-foreground mt-1">Overall Plan Risk Score</p>
          </CardContent>
        </Card>

        {[
          { label: "Concentration Risk", score: 68, detail: "Top 10 Holdings: 26.3%", tag: "Moderate", color: "text-amber-400", barColor: "bg-amber-500" },
          { label: "Fee Efficiency", score: 72, detail: "Blended Expense Ratio: 0.42%", tag: "Good", color: "text-emerald-400", barColor: "bg-emerald-500" },
          { label: "Equity Exposure", score: 72, detail: "Equity Allocation: 72%", tag: "Good", color: "text-emerald-400", barColor: "bg-emerald-500" },
          { label: "Retirement Readiness", score: 54, detail: "Projected Replacement: 64%", tag: "Moderate", color: "text-amber-400", barColor: "bg-amber-500" },
        ].map((item, i) => (
          <Card key={i} className="bg-card border-border/50">
            <CardContent className="pt-4 px-4 pb-4">
              <p className="text-[9px] text-muted-foreground uppercase tracking-wider mb-2">{item.label}</p>
              <div className="flex items-end gap-2 mb-1">
                <span className="text-2xl font-bold text-foreground">{item.score}</span>
                <span className="text-xs text-muted-foreground mb-0.5">/100</span>
                <span className={`text-xs font-semibold ml-auto ${item.color}`}>{item.tag}</span>
              </div>
              <ScoreBar score={item.score} label={item.tag} color={item.barColor} />
              <p className="text-[9px] text-muted-foreground mt-1.5">{item.detail}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
