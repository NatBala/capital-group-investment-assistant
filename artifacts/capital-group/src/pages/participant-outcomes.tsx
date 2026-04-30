import { useGetParticipantOutcomes } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip,
  CartesianGrid, LineChart, Line, Legend
} from "recharts";
import { CheckCircle, HelpCircle, Users } from "lucide-react";

function StarScore({ score }: { score: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(10)].map((_, i) => (
        <div key={i} className={`w-2 h-2 rounded-sm ${i < Math.round(score) ? "bg-emerald-400" : "bg-muted/40"}`} />
      ))}
      <span className="text-xs font-bold text-emerald-400 ml-1">{score}/10</span>
    </div>
  );
}

export default function ParticipantOutcomes() {
  const { data, isLoading } = useGetParticipantOutcomes();

  if (isLoading || !data) {
    return <div className="p-6 space-y-4"><Skeleton className="h-32 w-full" /><Skeleton className="h-96 w-full" /></div>;
  }

  const d = data as any;

  const readinessByAge = d.retirementReadinessByAge || [];
  const scenarioData = [
    { label: "Annual Return", conservative: `${d.scenarioAnalysis?.conservative?.annualReturn || 5.0}%`, base: `${d.scenarioAnalysis?.base?.annualReturn || 6.5}%`, upside: `${d.scenarioAnalysis?.upside?.annualReturn || 8.0}%` },
    { label: "Projected Readiness", conservative: `${d.scenarioAnalysis?.conservative?.retirementReadiness || 59}%`, base: `${d.scenarioAnalysis?.base?.retirementReadiness || 81}%`, upside: `${d.scenarioAnalysis?.upside?.retirementReadiness || 92}%` },
    { label: "Replacement Ratio", conservative: `${d.scenarioAnalysis?.conservative?.replacementRatio || 60}%`, base: `${d.scenarioAnalysis?.base?.replacementRatio || 75}%`, upside: `${d.scenarioAnalysis?.upside?.replacementRatio || 92}%` },
    { label: "Ending Wealth (Median)", conservative: "$360K", base: "$482K", upside: "$640K" },
  ];

  return (
    <div className="p-5 space-y-4 overflow-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Participant Outcomes</h1>
        <span className="text-xs text-muted-foreground">Projections in Today's Dollars</span>
      </div>

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-6 gap-3">
        {[
          { label: "Plan Fit Score", value: `${d.planFitScore || 86}/100`, badge: "Strong Fit", delta: `+${d.planFitDelta || 14} vs Current`, color: "text-emerald-400" },
          { label: "Participant Outcome Score", value: `${d.participantOutcomeScore || 89}/100`, badge: "Excellent", delta: `+${d.outcomeDelta || 18} vs Current`, color: "text-emerald-400" },
          { label: "Fee Impact (10 YRS)", value: `${d.feeImpact || -0.15}%`, badge: "Net Reduction", delta: `+$${d.feeImpactDollars?.toLocaleString() || "1,240"} avg per participant`, color: "text-emerald-400" },
          { label: "Target-Date Alignment", value: `${d.targetDateAlignment || 96}%`, badge: "Aligned", delta: `+${d.targetDateDelta || 16}% vs Current`, color: "text-emerald-400" },
          { label: "Retirement Readiness", value: `+${d.retirementReadiness || 9.2}%`, badge: "More on Track", delta: "Probability of Success", color: "text-emerald-400" },
          { label: "Committee Confidence", value: d.committeeConfidence || "High", badge: "Strong Support", delta: "Confidence in Decision", color: "text-emerald-400" },
        ].map((kpi, i) => (
          <Card key={i} className="bg-card border-border/50">
            <CardContent className="pt-3 px-3 pb-3">
              <p className="text-[9px] text-muted-foreground uppercase tracking-wider mb-1 leading-tight">{kpi.label}</p>
              <p className={`text-xl font-bold ${kpi.color}`}>{kpi.value}</p>
              <p className="text-[9px] text-foreground/60 font-medium">{kpi.badge}</p>
              <p className="text-[9px] text-emerald-400 mt-0.5">▲ {kpi.delta}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-4">
        {/* Expected Outcomes Table */}
        <div className="col-span-4 space-y-3">
          <Card className="bg-card border-border/50">
            <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">Expected Participant Outcomes (10-Year Projection)</CardTitle></CardHeader>
            <CardContent className="px-3 pb-3">
              <table className="w-full text-[10px]">
                <thead className="border-b border-border/30">
                  <tr className="text-[9px] text-muted-foreground uppercase tracking-wider">
                    <th className="text-left pb-2">Metric</th>
                    <th className="text-right pb-2">Current</th>
                    <th className="text-right pb-2">Proposed</th>
                    <th className="text-right pb-2">Impr.</th>
                  </tr>
                </thead>
                <tbody>
                  {(d.expectedOutcomes || []).map((row: any, i: number) => (
                    <tr key={i} className="border-b border-border/20">
                      <td className="py-2 text-muted-foreground leading-tight max-w-[140px]">{row.metric}</td>
                      <td className="py-2 text-right font-medium">
                        {row.unit === "$" ? `$${row.currentLineup.toLocaleString()}` : `${row.currentLineup}${row.unit || ""}`}
                      </td>
                      <td className="py-2 text-right font-bold text-emerald-400">
                        {row.unit === "$" ? `$${row.proposedLineup.toLocaleString()}` : `${row.proposedLineup}${row.unit || ""}`}
                      </td>
                      <td className="py-2 text-right font-bold text-emerald-400">{row.improvement}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-[9px] text-muted-foreground mt-2">Assumptions: 7% annual contribution, 3% annual salary increase, in-plan enrollments only.</p>
            </CardContent>
          </Card>

          {/* Participant Archetypes */}
          <Card className="bg-card border-border/50">
            <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">Participant Archetypes & How the Proposed Lineup Helps</CardTitle></CardHeader>
            <CardContent className="px-3 pb-3 space-y-3">
              {[
                { key: "earlyCareer", icon: "🌱", color: "border-green-500/30 bg-green-500/5" },
                { key: "midCareer", icon: "📈", color: "border-blue-500/30 bg-blue-500/5" },
                { key: "nearRetirement", icon: "🛡️", color: "border-amber-500/30 bg-amber-500/5" },
              ].map(({ key, icon, color }) => {
                const arch = d.archetypes?.[key];
                if (!arch) return null;
                return (
                  <div key={key} className={`rounded-lg border ${color} p-3 space-y-1.5`}>
                    <div className="flex items-center gap-2">
                      <span>{icon}</span>
                      <div>
                        <p className="text-[10px] font-bold text-foreground">{arch.label}</p>
                        <p className="text-[9px] text-muted-foreground">{arch.subtitle}</p>
                      </div>
                    </div>
                    {(arch.bullets || []).slice(0, 3).map((b: string, i: number) => (
                      <p key={i} className="text-[9px] text-foreground/70 leading-relaxed">✓ {b}</p>
                    ))}
                    <p className="text-[9px] font-semibold text-emerald-400">Outcome Impact: {arch.impact}</p>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Charts: Readiness by Age + Replacement Ratio + Scenario */}
        <div className="col-span-5 space-y-3">
          <Card className="bg-card border-border/50">
            <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">Projected Retirement Readiness by Age Cohort</CardTitle></CardHeader>
            <CardContent className="px-2 pb-3 h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={readinessByAge} margin={{ left: -10, right: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" strokeOpacity={0.4} />
                  <XAxis dataKey="cohort" tick={{ fontSize: 9, fill: "#64748b" }} />
                  <YAxis tick={{ fontSize: 9, fill: "#64748b" }} tickFormatter={(v) => `${v}%`} domain={[40, 100]} />
                  <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", fontSize: 10 }} formatter={(v: any) => `${v}%`} />
                  <Bar dataKey="current" name="Current Lineup" fill="#3b82f640" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="proposed" name="Proposed Lineup" fill="#10b981" radius={[2, 2, 0, 0]} />
                  <Legend iconSize={8} wrapperStyle={{ fontSize: 9 }} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Replacement Ratio Improvement */}
          <Card className="bg-card border-border/50">
            <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">Replacement Ratio Improvement</CardTitle></CardHeader>
            <CardContent className="px-2 pb-3 h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[
                  { cohort: "25th Pct.", current: 49, proposed: 56 },
                  { cohort: "Median", current: 57, proposed: 65 },
                  { cohort: "75th Pct.", current: 75, proposed: 82 },
                ]} margin={{ left: -10, right: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" strokeOpacity={0.4} />
                  <XAxis dataKey="cohort" tick={{ fontSize: 9, fill: "#64748b" }} />
                  <YAxis tick={{ fontSize: 9, fill: "#64748b" }} tickFormatter={(v) => `${v}%`} domain={[0, 100]} />
                  <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", fontSize: 10 }} formatter={(v: any) => `${v}%`} />
                  <Bar dataKey="current" name="Current Lineup" fill="#3b82f640" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="proposed" name="Proposed Lineup" fill="#10b981" radius={[2, 2, 0, 0]} />
                  <Legend iconSize={8} wrapperStyle={{ fontSize: 9 }} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Glide Path Fit */}
          <Card className="bg-card border-border/50">
            <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-semibold">Glide-Path Fit (Target-Date Funds)</CardTitle></CardHeader>
            <CardContent className="px-2 pb-3 h-[170px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={[
                    { year: 0, tdf: 85, proposed: 82, participant: 80 },
                    { year: 5, tdf: 75, proposed: 72, participant: 70 },
                    { year: 10, tdf: 65, proposed: 63, participant: 60 },
                    { year: 15, tdf: 55, proposed: 53, participant: 50 },
                    { year: 20, tdf: 45, proposed: 44, participant: 42 },
                    { year: 25, tdf: 35, proposed: 35, participant: 33 },
                    { year: 30, tdf: 30, proposed: 30, participant: 28 },
                  ]}
                  margin={{ left: -10, right: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" strokeOpacity={0.4} />
                  <XAxis dataKey="year" tick={{ fontSize: 9, fill: "#64748b" }} label={{ value: "Years to Retirement", position: "insideBottom", offset: -2, fontSize: 9, fill: "#64748b" }} />
                  <YAxis tick={{ fontSize: 9, fill: "#64748b" }} tickFormatter={(v) => `${v}%`} />
                  <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", fontSize: 10 }} formatter={(v: any) => `${v}%`} />
                  <Line type="monotone" dataKey="tdf" name="Current TDF Glide Path" stroke="#64748b" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
                  <Line type="monotone" dataKey="proposed" name="Proposed TDF Glide Path" stroke="#10b981" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="participant" name="Participant Risk Tolerance Range" stroke="#3b82f6" strokeWidth={1} dot={false} strokeDasharray="2 2" />
                  <Legend iconSize={8} wrapperStyle={{ fontSize: 9 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Scenario Analysis */}
          <Card className="bg-card border-border/50">
            <CardHeader className="pb-2 pt-4 px-4 flex flex-row items-center justify-between">
              <CardTitle className="text-xs font-semibold">Scenario Analysis</CardTitle>
              <button className="text-[9px] text-muted-foreground">Reset</button>
            </CardHeader>
            <CardContent className="px-3 pb-3">
              <table className="w-full text-[10px]">
                <thead className="border-b border-border/30">
                  <tr>
                    <th className="text-left pb-2 text-[9px] text-muted-foreground font-semibold uppercase">Label</th>
                    <th className="text-center pb-2">
                      <div className="text-[9px] text-muted-foreground font-semibold uppercase">Conservative</div>
                      <div className="text-[9px] text-muted-foreground">Today</div>
                    </th>
                    <th className="text-center pb-2">
                      <div className="text-[9px] text-blue-400 font-bold uppercase">Base Case</div>
                      <div className="text-[9px] text-muted-foreground">Conservative</div>
                    </th>
                    <th className="text-center pb-2">
                      <div className="text-[9px] text-muted-foreground font-semibold uppercase">Upside</div>
                      <div className="text-[9px] text-muted-foreground">Base Case</div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {scenarioData.map((row, i) => (
                    <tr key={i} className="border-b border-border/20">
                      <td className="py-1.5 text-muted-foreground">{row.label}</td>
                      <td className="py-1.5 text-center font-medium text-foreground">{row.conservative}</td>
                      <td className="py-1.5 text-center font-bold text-blue-400">{row.base}</td>
                      <td className="py-1.5 text-center font-medium text-emerald-400">{row.upside}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-[9px] text-muted-foreground mt-2">Base Case uses 6.5% annual return and current fee structure assumptions.</p>
            </CardContent>
          </Card>
        </div>

        {/* Right: Fee/Risk Impact + Fiduciary + Outcome Narrative */}
        <div className="col-span-3 space-y-3">
          {/* Fee Impact */}
          <Card className="bg-card border-border/50">
            <CardHeader className="pb-2 pt-3 px-4"><CardTitle className="text-xs font-semibold">Fee Impact Summary (10-Year Est.)</CardTitle></CardHeader>
            <CardContent className="px-4 pb-3 space-y-1.5">
              {[
                { label: "Current Weighted Avg Fee", value: `${d.feeImpactSummary?.currentWeightedAvgFee || 0.62}%`, color: "text-red-400" },
                { label: "Proposed Weighted Avg Fee", value: `${d.feeImpactSummary?.proposedWeightedAvgFee || 0.47}%`, color: "text-emerald-400" },
                { label: "Net Fee Reduction", value: `${d.feeImpactSummary?.netFeeReduction || -0.15}%`, color: "text-emerald-400" },
                { label: "Total Plan Impact", value: `$${d.feeImpactSummary?.totalPlanImpact || 39.2}M`, color: "text-emerald-400" },
              ].map((item, i) => (
                <div key={i} className="flex justify-between text-[10px]">
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className={`font-bold ${item.color}`}>{item.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Risk Impact */}
          <Card className="bg-card border-border/50">
            <CardHeader className="pb-2 pt-3 px-4"><CardTitle className="text-xs font-semibold">Risk Impact Summary</CardTitle></CardHeader>
            <CardContent className="px-4 pb-3 space-y-1.5">
              {[
                { label: "Portfolio Volatility (Std Dev)", value: `${d.riskImpactSummary?.portfolioVolatility || -0.3}%` },
                { label: "Downside Capture", value: `${d.riskImpactSummary?.downsideCapture || -5}%` },
                { label: "Upside Capture", value: `+${d.riskImpactSummary?.upsideCapture || 4}%` },
                { label: "Drawdown (Max)", value: `${d.riskImpactSummary?.drawdownMax || -8}%` },
              ].map((item, i) => (
                <div key={i} className="flex justify-between text-[10px]">
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className="font-bold text-emerald-400">{item.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Fiduciary Scorecard */}
          <Card className="bg-card border-border/50">
            <CardHeader className="pb-2 pt-3 px-4"><CardTitle className="text-xs font-semibold">Fiduciary Lens Scorecard</CardTitle></CardHeader>
            <CardContent className="px-4 pb-3 space-y-2">
              <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                {(d.fiduciaryScorecard || []).map((item: any, i: number) => (
                  <div key={i} className="text-center">
                    <div className="text-xs font-bold text-emerald-400">{item.score}/10</div>
                    <div className="text-[9px] text-muted-foreground">{item.dimension}</div>
                    <div className="text-[8px] text-muted-foreground/60">{item.score >= 9 ? "Best in class" : item.score >= 8 ? "Strong" : "Good"}</div>
                  </div>
                ))}
              </div>
              <div className="border-t border-border/30 pt-2 text-center">
                <div className="text-xl font-bold text-emerald-400">{d.overallFiduciaryScore || 8.8}/10</div>
                <div className="text-[9px] text-muted-foreground">Strong Fiduciary Fit</div>
              </div>
              <StarScore score={d.overallFiduciaryScore || 8.8} />
            </CardContent>
          </Card>

          {/* Outcome Narrative */}
          <Card className="bg-card border-border/50">
            <CardHeader className="pb-2 pt-3 px-4 flex flex-row items-center justify-between">
              <CardTitle className="text-xs font-semibold">Outcome Narrative</CardTitle>
              <button className="text-[9px] text-muted-foreground">∧</button>
            </CardHeader>
            <CardContent className="px-4 pb-3 space-y-1.5">
              {(d.outcomeNarrative || []).map((item: string, i: number) => (
                <div key={i} className="flex items-start gap-1.5">
                  <CheckCircle className="w-2.5 h-2.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <p className="text-[9px] text-foreground/70 leading-relaxed">{item}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Likely Committee Questions */}
          <Card className="bg-card border-border/50">
            <CardHeader className="pb-2 pt-3 px-4"><CardTitle className="text-xs font-semibold text-amber-400">Likely Committee Questions</CardTitle></CardHeader>
            <CardContent className="px-4 pb-3 space-y-1">
              {(d.likelyCommitteeQuestions || [
                "How confident can we be in these outcomes?",
                "Does this work for all participant segments?",
                "What if markets underperform?",
                "How are fees and risk managed in this lineup?",
                "How will participants be supported through the changes?",
              ]).map((q: string, i: number) => (
                <div key={i} className="flex items-start gap-1.5 text-[9px]">
                  <HelpCircle className="w-2.5 h-2.5 text-amber-400 mt-0.5 flex-shrink-0" />
                  <span className="text-foreground/70">{q}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Why it matters for participants */}
          <Card className="bg-card border-border/50">
            <CardHeader className="pb-2 pt-3 px-4"><CardTitle className="text-xs font-semibold text-blue-400">Why It Matters for Participants</CardTitle></CardHeader>
            <CardContent className="px-4 pb-3 space-y-1.5">
              {[
                "Higher likelihood of retiring on time.",
                "More income in retirement—today and over time.",
                "Lower costs mean more money in their accounts.",
                "A smart, diversified lineup designed around their goals.",
              ].map((b, i) => (
                <div key={i} className="flex items-start gap-1.5">
                  <CheckCircle className="w-2.5 h-2.5 text-blue-400 mt-0.5 flex-shrink-0" />
                  <p className="text-[9px] text-foreground/70 leading-relaxed">{b}</p>
                </div>
              ))}
              <div className="mt-3 p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                <p className="text-[9px] font-bold text-emerald-400 leading-relaxed">Better outcomes today. Stronger retirements tomorrow.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
