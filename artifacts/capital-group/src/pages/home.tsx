import { useState, useEffect, useRef, useCallback } from "react";
import {
  Mic, PhoneOff, BarChart3, PieChart, FileText, Users,
  TrendingUp, DollarSign, Shield, AlertTriangle, Target, BookOpen,
  Sparkles, MessageSquare, Zap, Activity, CheckCircle2,
  Download,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell,
} from "recharts";

/* ─── Types ─────────────────────────────────────────────────────── */
interface TileMetric { label: string; value: string; color?: string | null; }
interface TileTable  { headers: string[]; rows: string[][]; }
interface ChartSeries { key: string; name: string; color: string; }
interface ChartConfig {
  type: "bar" | "line" | "area";
  title: string; xKey: string; yUnit?: string;
  series: ChartSeries[];
  data: Record<string, unknown>[];
}
interface TileData {
  highlight?: string | null; highlightColor?: string | null;
  metrics?: TileMetric[]; bullets?: string[]; table?: TileTable;
}
interface CopilotTile {
  id: string; tileType: string; title: string; subtitle: string;
  iconColor: string; aiSummary: string; data: TileData;
  chart?: ChartConfig; query: string; timestamp: number;
}

/* ─── Quick-insight cards ───────────────────────────────────────── */
const QUICK_CARDS = [
  // ── Plan Snapshot ──
  { id: "exec",       label: "Executive",    title: "Executive Summary",     sub: "Plan health, strengths & pitch readiness",   stat: "89% Pitch Ready",     color: "emerald", Icon: Sparkles,     query: "Give me the full executive summary of the Samsung 401k plan health, strengths and pitch readiness score with all supporting metrics" },
  { id: "growth",     label: "Plan Growth",  title: "Asset Growth Story",    sub: "12-quarter plan trajectory",                 stat: "$3.16B → $4.28B",     color: "blue",    Icon: TrendingUp,   query: "Tell me the plan asset growth story over the past 12 quarters — assets, participants, net flows, and contribution trends" },
  { id: "demo",       label: "Demographics", title: "Participant Profile",   sub: "Age, salary & tenure distribution",          stat: "48,732 participants",  color: "violet",  Icon: Users,        query: "Break down participant demographics — age cohorts, salary bands, tenure distribution, average balance and contribution rate for Samsung's plan" },
  { id: "contrib",    label: "Savings",      title: "Deferral & Contributions", sub: "12-quarter savings behavior trend",      stat: "6.4% avg deferral",   color: "teal",    Icon: Activity,     query: "Show me the deferral rate and average contribution amount trend over 12 quarters — are participants saving more?" },
  // ── Allocation & Holdings ──
  { id: "alloc",      label: "Allocation",   title: "Allocation Changes",    sub: "Category rebalancing vs benchmark",         stat: "63 → 82 Div. Score",  color: "violet",  Icon: PieChart,     query: "Explain the allocation changes from current to proposed — categories, benchmark gaps, diversification score improvement, and correlation reduction" },
  { id: "holdings",   label: "Holdings",     title: "Concentration Risk",    sub: "Top holdings & HHI improvement",            stat: "−7.7 pts HHI",        color: "rose",    Icon: BarChart3,    query: "Walk me through the holdings overlap analysis, HHI concentration reduction, effective holdings change, and stock-level shifts from Apple, Microsoft, NVIDIA" },
  { id: "style",      label: "Style & Cap",  title: "Style & Market Cap",    sub: "Growth/blend/value & cap exposure shift",   stat: "Growth 62% → 45%",    color: "indigo",  Icon: BarChart3,    query: "How does the proposal change equity style exposure — growth vs value vs blend — and market cap distribution across large, mid and small cap?" },
  { id: "sector",     label: "Sectors",      title: "Sector Exposure",       sub: "Overweight & underweight vs benchmark",     stat: "Tech +350 bps OW",    color: "amber",   Icon: PieChart,     query: "What are the current sector tilts versus benchmark — which sectors are overweight, underweight, and how does the proposal fix the imbalances?" },
  // ── Proposal Builder ──
  { id: "fee",        label: "Fees",         title: "Fee Savings Story",     sub: "Total cost impact for participants",         stat: "$39.2M over 10 yrs",  color: "amber",   Icon: DollarSign,   query: "Explain the complete fee savings story — current 0.62% vs proposed 0.47% weighted average, $1.02M annual savings, $39.2M over 10 years, $1,240 per participant" },
  { id: "proposals",  label: "Proposals",    title: "Fund Changes",          sub: "Swaps, adds & reductions detail",           stat: "14 position changes",  color: "slate",   Icon: FileText,     query: "Walk me through all the proposed fund changes — swaps, adds, reductions, turnover impact, fee delta bps, and the rationale for each change in the lineup" },
  // ── Participant Outcomes ──
  { id: "outcomes",   label: "Outcomes",     title: "Retirement Readiness",  sub: "10-year readiness projection by cohort",    stat: "+9.2pp Readiness",    color: "blue",    Icon: Target,       query: "How does the proposal improve retirement readiness — replacement ratios, ending wealth projections, readiness by age cohort, and probability of success?" },
  { id: "archetype",  label: "Archetypes",   title: "Participant Archetypes",sub: "Early, mid & near-retirement impact",       stat: "41% → 52% under-30",  color: "teal",    Icon: Users,        query: "How does the American Funds proposal benefit early-career savers under 30, mid-career accumulators 30-49, and near-retirement participants 50+ with specific numbers?" },
  // ── Meeting Prep ──
  { id: "objections", label: "Meeting Prep", title: "Objection Handling",    sub: "4 committee personas & best responses",     stat: "4 personas mapped",   color: "indigo",  Icon: MessageSquare,query: "What questions will Samsung's investment committee, HR lead, CFO and consultant raise, and what are the best specific responses with supporting data?" },
  { id: "fiduciary",  label: "Fiduciary",    title: "Fiduciary Scorecard",   sub: "Governance lens — 8.8/10 strong fit",       stat: "8.8/10 Fiduciary",    color: "emerald", Icon: Shield,       query: "Walk me through the fiduciary lens scorecard — diversification, oversight, participant fit, simplicity and long-term outcomes scores, and what 8.8/10 means for the committee" },
] as const;

const GRADIENT: Record<string, string> = {
  blue:    "from-blue-600/20 via-blue-500/8 to-transparent border-blue-500/40",
  emerald: "from-emerald-600/20 via-emerald-500/8 to-transparent border-emerald-500/40",
  violet:  "from-violet-600/20 via-violet-500/8 to-transparent border-violet-500/40",
  amber:   "from-amber-600/20 via-amber-500/8 to-transparent border-amber-500/40",
  rose:    "from-rose-600/20 via-rose-500/8 to-transparent border-rose-500/40",
  indigo:  "from-indigo-600/20 via-indigo-500/8 to-transparent border-indigo-500/40",
  teal:    "from-teal-600/20 via-teal-500/8 to-transparent border-teal-500/40",
  slate:   "from-slate-600/15 via-slate-500/5 to-transparent border-slate-500/35",
};
const CARD_BG: Record<string, string> = {
  blue:    "bg-blue-500/8 border-blue-500/25 hover:border-blue-400/60 hover:bg-blue-500/14",
  emerald: "bg-emerald-500/8 border-emerald-500/25 hover:border-emerald-400/60 hover:bg-emerald-500/14",
  violet:  "bg-violet-500/8 border-violet-500/25 hover:border-violet-400/60 hover:bg-violet-500/14",
  amber:   "bg-amber-500/8 border-amber-500/25 hover:border-amber-400/60 hover:bg-amber-500/14",
  rose:    "bg-rose-500/8 border-rose-500/25 hover:border-rose-400/60 hover:bg-rose-500/14",
  indigo:  "bg-indigo-500/8 border-indigo-500/25 hover:border-indigo-400/60 hover:bg-indigo-500/14",
  teal:    "bg-teal-500/8 border-teal-500/25 hover:border-teal-400/60 hover:bg-teal-500/14",
  slate:   "bg-slate-500/8 border-slate-500/25 hover:border-slate-400/60 hover:bg-slate-500/14",
};
const ACCENT_TEXT: Record<string, string> = {
  blue: "text-blue-400", emerald: "text-emerald-400", violet: "text-violet-400",
  amber: "text-amber-400", rose: "text-rose-400", indigo: "text-indigo-400",
  teal: "text-teal-400", slate: "text-slate-400",
};
const BADGE_STYLE: Record<string, string> = {
  blue: "bg-blue-500/20 text-blue-300", emerald: "bg-emerald-500/20 text-emerald-300",
  violet: "bg-violet-500/20 text-violet-300", amber: "bg-amber-500/20 text-amber-300",
  rose: "bg-rose-500/20 text-rose-300", indigo: "bg-indigo-500/20 text-indigo-300",
  teal: "bg-teal-500/20 text-teal-300", slate: "bg-slate-500/20 text-slate-300",
};
const TYPE_ICON: Record<string, React.ElementType> = {
  plan: TrendingUp, holdings: BarChart3, allocation: PieChart, proposals: FileText,
  outcomes: Users, fees: DollarSign, risk: AlertTriangle, fiduciary: Shield,
  agenda: BookOpen, performance: TrendingUp, comparison: PieChart,
  objection: MessageSquare, archetype: Target, demographics: Users,
  netflows: TrendingUp, salary: DollarSign, tenure: Users, targetdate: Target,
  style: BarChart3, concentration: AlertTriangle, morningstar: BookOpen,
  outcomeScore: Sparkles, meetingSequence: BookOpen, deferral: Activity,
  regional: PieChart, sector: BarChart3,
};

const VOICE_HINTS = [
  "Create the pitch book",
  "What are the fee savings?",
  "Walk me through the proposal",
  "What will Samsung ask about volatility?",
  "How does this help near-retirement participants?",
  "What's our pitch readiness score?",
  "Show me the participant demographics",
  "Explain the sector overweights",
  "How does the glide path improve?",
  "What's the fiduciary scorecard?",
];

/* ─── Animated voice bars ────────────────────────────────────────── */
function VoiceBars({ active, color = "emerald", bars = 5 }: { active: boolean; color?: string; bars?: number }) {
  const colorMap: Record<string, string> = {
    emerald: "bg-emerald-400", blue: "bg-blue-400", amber: "bg-amber-400", rose: "bg-rose-400", slate: "bg-slate-500",
  };
  const delays = [0, 0.12, 0.24, 0.18, 0.06];
  return (
    <div className="flex items-end gap-0.5 h-5">
      {Array.from({ length: bars }).map((_, i) =>
        active ? (
          <motion.div
            key={i}
            animate={{ scaleY: [0.25, 1, 0.25] }}
            transition={{ duration: 0.55, repeat: Infinity, delay: delays[i] ?? 0, ease: "easeInOut" }}
            className={`w-1 rounded-full origin-bottom ${colorMap[color] ?? "bg-emerald-400"}`}
            style={{ height: "100%" }}
          />
        ) : (
          <div key={i} className={`w-1 rounded-full ${colorMap[color] ?? "bg-emerald-400"} opacity-15`} style={{ height: "30%" }} />
        )
      )}
    </div>
  );
}

/* ─── Chart renderer ─────────────────────────────────────────────── */
function TileChartView({ chart }: { chart: ChartConfig }) {
  const fmt = (v: unknown) => {
    if (chart.yUnit === "%") return `${v}%`;
    if (chart.yUnit === "B") return `$${v}B`;
    return String(v);
  };
  return (
    <div className="bg-background/25 border border-white/8 rounded-xl p-4">
      <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">{chart.title}</p>
      <ResponsiveContainer width="100%" height={210}>
        {chart.type === "line" ? (
          <LineChart data={chart.data} margin={{ left: -8, right: 8, top: 4, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.07)" />
            <XAxis dataKey={chart.xKey} tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} tickFormatter={fmt} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, fontSize: 11 }} formatter={(v) => [fmt(v)]} />
            <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
            {chart.series.map((s) => (
              <Line key={s.key} type="monotone" dataKey={s.key} name={s.name} stroke={s.color} strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
            ))}
          </LineChart>
        ) : (
          <BarChart data={chart.data} margin={{ left: -8, right: 8, top: 4, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.07)" />
            <XAxis dataKey={chart.xKey} tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} tickFormatter={fmt} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, fontSize: 11 }} formatter={(v) => [fmt(v)]} />
            <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
            {chart.series.map((s) => (
              <Bar key={s.key} dataKey={s.key} name={s.name} fill={s.color} radius={[3, 3, 0, 0]} maxBarSize={48}>
                {chart.series.length === 1 && chart.data.map((_row, i) => (
                  <Cell key={i} fill={Number(_row[s.key]) < 0 ? "#f43f5e" : s.color} />
                ))}
              </Bar>
            ))}
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}

/* ─── Pitch book creation data ───────────────────────────────────── */
const CREATION_STEPS = [
  { id: 1, label: "Analyzing Samsung plan data",          detail: "48,732 participants · $4.28B assets · May 2024" },
  { id: 2, label: "Compiling 12-quarter performance",     detail: "Q3'21–Q2'24 · $3.16B → $4.28B growth" },
  { id: 3, label: "Generating Executive Overview slide",  detail: "89% Pitch Readiness · Key metrics · Asset story" },
  { id: 4, label: "Building Lineup Changes slide",        detail: "14 fund changes · −$1.02M fee savings · 63→82 div." },
  { id: 5, label: "Calculating participant outcomes",     detail: "+9.2pp readiness · +$70K ending wealth" },
  { id: 6, label: "Packaging PDF pitch book",             detail: "3 slides · American Funds · For institutional use" },
];

const PITCH_SLIDES = [
  {
    src: "/pitch-slide-1.png",
    title: "Executive Overview",
    subtitle: "Plan health · 89% Pitch Readiness · Asset growth · Key metrics",
    badge: "Slide 1 of 3",
  },
  {
    src: "/pitch-slide-2.png",
    title: "Recommended Lineup Changes",
    subtitle: "Fund swaps · Allocation shifts · Diversification 63→82 · Key rationale",
    badge: "Slide 2 of 3",
  },
  {
    src: "/pitch-slide-3.png",
    title: "Participant Outcomes & Next Steps",
    subtitle: "Retirement readiness 61→70.2% · Fee impact −$1.02M · Committee Q&A",
    badge: "Slide 3 of 3",
  },
];

const STEP_MS    = 680;
const REVEAL_MS  = CREATION_STEPS.length * STEP_MS + 400;

/* ─── PDF generation helpers ─────────────────────────────────────── */
async function loadImageAsDataURL(src: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width  = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0);
      resolve(canvas.toDataURL("image/jpeg", 0.92));
    };
    img.onerror = reject;
    img.src = src + "?v=" + Date.now();
  });
}

async function generatePitchPDF(slides: typeof PITCH_SLIDES): Promise<string> {
  const { jsPDF } = await import("jspdf");
  const W = 280, H = Math.round(W * (941 / 1672));
  const doc = new jsPDF({ orientation: "l", unit: "mm", format: [W, H] });
  for (let i = 0; i < slides.length; i++) {
    if (i > 0) doc.addPage([W, H], "l");
    const dataUrl = await loadImageAsDataURL(slides[i].src);
    doc.addImage(dataUrl, "JPEG", 0, 0, W, H);
  }
  const blob = doc.output("blob");
  return URL.createObjectURL(blob);
}

/* ─── Pitch Book Creation component ─────────────────────────────── */
function PitchBookCreation({ onDismiss }: { onDismiss?: () => void }) {
  const [doneSteps,     setDoneSteps]     = useState<number[]>([]);
  const [revealed,      setRevealed]      = useState(false);
  const [pdfUrl,        setPdfUrl]        = useState<string | null>(null);
  const [pdfGenerating, setPdfGenerating] = useState(false);

  useEffect(() => {
    CREATION_STEPS.forEach((s, i) => {
      setTimeout(() => setDoneSteps((p) => [...p, s.id]), (i + 1) * STEP_MS);
    });
    setTimeout(() => setRevealed(true), REVEAL_MS);
  }, []);

  useEffect(() => {
    if (!revealed) return;
    setPdfGenerating(true);
    generatePitchPDF(PITCH_SLIDES).then((url) => {
      setPdfUrl(url);
      setPdfGenerating(false);
    }).catch(() => setPdfGenerating(false));
  }, [revealed]);

  const progress = Math.round((doneSteps.length / CREATION_STEPS.length) * 100);

  return (
    <AnimatePresence mode="wait">
      {!revealed ? (
        /* ── Creation animation ── */
        <motion.div key="creating"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -16 }}
          className="flex-1 flex flex-col justify-center gap-0 p-8 overflow-hidden"
        >
          <div className="max-w-md mx-auto w-full space-y-5">
            {/* Header */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-violet-500/20 border border-violet-500/40 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-5 h-5 text-violet-400" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-violet-400 uppercase tracking-widest">Creating Pitch Book</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">Samsung 401(k) · American Funds · May 2024</p>
              </div>
              <div className="text-right">
                <motion.p
                  key={progress}
                  initial={{ scale: 1.3, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-3xl font-black text-violet-400 leading-none tabular-nums"
                >
                  {progress}%
                </motion.p>
                <p className="text-[9px] text-muted-foreground uppercase tracking-wider mt-0.5">complete</p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="h-2 bg-white/6 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, #7c3aed, #3b82f6)" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              />
            </div>

            {/* Steps */}
            <div className="space-y-2">
              {CREATION_STEPS.map((step, i) => {
                const done   = doneSteps.includes(step.id);
                const active = !done && doneSteps.length === i;
                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: i <= doneSteps.length ? 1 : 0.22, x: 0 }}
                    transition={{ duration: 0.35, delay: i * 0.04 }}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border transition-all duration-300 ${
                      done   ? "bg-emerald-500/8  border-emerald-500/20" :
                      active ? "bg-violet-500/10  border-violet-500/35"  :
                               "bg-white/2        border-white/6"
                    }`}
                  >
                    {/* Icon */}
                    <div className="flex-shrink-0 w-5 h-5 flex items-center justify-center">
                      {done ? (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 420, damping: 18 }}>
                          <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400" />
                        </motion.div>
                      ) : active ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
                          className="w-4 h-4 rounded-full border-[2.5px] border-violet-500/25 border-t-violet-400"
                        />
                      ) : (
                        <div className="w-3.5 h-3.5 rounded-full border border-white/12" />
                      )}
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-semibold leading-tight truncate ${
                        done   ? "text-emerald-300" :
                        active ? "text-foreground"  :
                                 "text-muted-foreground/45"
                      }`}>
                        {step.label}
                      </p>
                      {(done || active) && (
                        <p className={`text-[10px] mt-0.5 truncate ${done ? "text-emerald-400/55" : "text-muted-foreground/70"}`}>
                          {step.detail}
                        </p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      ) : (
        /* ── PDF viewer revealed ── */
        <motion.div key="pdf"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex-1 flex flex-col p-4 gap-3 overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="w-8 h-8 rounded-xl bg-violet-500/20 border border-violet-500/40 flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-4 h-4 text-violet-400" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-bold text-foreground">Pitch Book Ready</h3>
              <p className="text-[11px] text-muted-foreground">Samsung 401(k) · Capital Group · May 2024 · {PITCH_SLIDES.length} slides</p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              {pdfUrl && (
                <a
                  href={pdfUrl}
                  download="Samsung-401k-PitchBook.pdf"
                  className="flex items-center gap-1.5 bg-violet-500/15 border border-violet-500/40 hover:bg-violet-500/25 text-violet-300 hover:text-violet-200 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download PDF
                </a>
              )}
              {onDismiss && (
                <button onClick={onDismiss} className="text-muted-foreground/40 hover:text-muted-foreground text-sm leading-none px-1">✕</button>
              )}
            </div>
          </div>

          {/* PDF Viewer */}
          <div className="flex-1 rounded-xl border border-border/40 overflow-hidden bg-neutral-900 min-h-0">
            {pdfGenerating || !pdfUrl ? (
              <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
                  className="w-8 h-8 rounded-full border-[3px] border-violet-500/25 border-t-violet-400"
                />
                <p className="text-xs text-muted-foreground">Packaging PDF…</p>
              </div>
            ) : (
              <iframe
                src={pdfUrl + "#toolbar=1&navpanes=1&scrollbar=1"}
                className="w-full h-full border-0"
                title="Pitch Book PDF"
              />
            )}
          </div>

          {/* Slide thumbnails strip */}
          <div className="flex gap-2 flex-shrink-0 overflow-x-auto pb-0.5">
            {PITCH_SLIDES.map((s, i) => (
              <div key={i} className="flex-shrink-0 flex flex-col items-center gap-1">
                <div className="w-28 rounded-lg overflow-hidden border border-border/40 bg-black/40">
                  <img src={s.src} alt={s.title} className="w-full object-cover" />
                </div>
                <span className="text-[9px] text-muted-foreground/60 font-medium">Slide {i + 1}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Pitch-book keyword detector ────────────────────────────────── */
function isPitchBookQuery(q: string) {
  const l = q.toLowerCase();
  return l.includes("pitch book") || l.includes("pitchbook") ||
    l.includes("create slide") || l.includes("build slide") ||
    l.includes("build presentation") || l.includes("create presentation") ||
    l.includes("create a pitch") || l.includes("show pitch") ||
    l.includes("build pitch") || l.includes("make a pitch") ||
    l.includes("generate pitch") || l.includes("make the pitch") ||
    l.includes("make pitch");
}

/* ─── Main component ─────────────────────────────────────────────── */
export default function Home() {
  /* Realtime session */
  const [sessionState, setSessionState] = useState<"idle" | "connecting" | "connected" | "error">("idle");
  const [voiceState, setVoiceState] = useState<"silent" | "user-speaking" | "thinking" | "gpt-speaking">("silent");
  const [lastUserQ, setLastUserQ]   = useState<string>("");   // last spoken question
  const [gptTranscript, setGptTranscript] = useState<string>(""); // live GPT speech text
  const [errorMsg, setErrorMsg]     = useState<string | null>(null);

  /* Tile pipeline (shared by cards AND voice) */
  const [tile, setTile]             = useState<CopilotTile | null>(null);
  const [streamingText, setStreamingText] = useState("");
  const [tileLoading, setTileLoading]     = useState(false);
  const [activeCardId, setActiveCardId]   = useState<string | null>(null);
  const [pitchbookMode, setPitchbookMode] = useState(false);

  /* WebRTC refs */
  const pcRef       = useRef<RTCPeerConnection | null>(null);
  const dcRef       = useRef<RTCDataChannel | null>(null);
  const audioElRef  = useRef<HTMLAudioElement | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const abortRef    = useRef<AbortController | null>(null);
  /* Accumulate partial GPT transcript across delta events */
  const gptPartialRef = useRef<string>("");

  /* ── Tile streaming (same pipeline for cards + voice) ─────────── */
  const sendToGPT = useCallback(async (query: string, cardId?: string) => {
    if (!query.trim() || query.trim().length < 4) return;

    /* ── Pitch book shortcut: animate creation, skip API ── */
    if (isPitchBookQuery(query)) {
      setPitchbookMode(false);
      // Tiny delay so AnimatePresence unmounts cleanly before re-mounting
      setTimeout(() => setPitchbookMode(true), 60);
      setLastUserQ(query);
      return;
    }

    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setPitchbookMode(false);
    setTileLoading(true);
    setStreamingText("");
    setTile(null);
    setGptTranscript("");
    if (cardId) setActiveCardId(cardId);

    try {
      const resp = await fetch("/api/portfolio/copilot-stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
        signal: controller.signal,
      });
      if (!resp.ok || !resp.body) throw new Error("Stream failed");

      const reader  = resp.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        for (const line of chunk.split("\n")) {
          if (!line.startsWith("data: ")) continue;
          const raw = line.slice(6).trim();
          if (!raw) continue;
          try {
            const msg = JSON.parse(raw);
            if (msg.delta) {
              accumulated += msg.delta;
              const match = accumulated.match(/"aiSummary"\s*:\s*"((?:[^"\\]|\\.)*)"/);
              if (match) setStreamingText(match[1].replace(/\\n/g, " ").replace(/\\"/g, '"'));
            }
            if (msg.done && msg.tile) {
              setTile(msg.tile as CopilotTile);
              setStreamingText("");
              setActiveCardId(null);
            }
          } catch { /* skip */ }
        }
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name !== "AbortError")
        setStreamingText("Connection error — please try again.");
    } finally {
      setTileLoading(false);
    }
  }, []);

  /* ── WebRTC connect ─────────────────────────────────────────────── */
  const startSession = useCallback(async () => {
    setErrorMsg(null);
    setSessionState("connecting");
    setLastUserQ("");
    setGptTranscript("");

    try {
      const micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = micStream;

      const sessionResp = await fetch("/api/realtime/session", { method: "POST" });
      if (!sessionResp.ok) throw new Error(`Session creation failed (${sessionResp.status})`);
      const sessionData = await sessionResp.json() as { client_secret?: { value: string } };
      const ephemeralKey = sessionData?.client_secret?.value;
      if (!ephemeralKey) throw new Error("No ephemeral key from server");

      const pc = new RTCPeerConnection();
      pcRef.current = pc;

      const audioEl = new Audio();
      audioEl.autoplay = true;
      audioElRef.current = audioEl;
      pc.ontrack = (e) => { audioEl.srcObject = e.streams[0]; };

      micStream.getTracks().forEach((t) => pc.addTrack(t, micStream));

      const dc = pc.createDataChannel("oai-events");
      dcRef.current = dc;

      dc.onopen  = () => { setSessionState("connected"); setVoiceState("silent"); };
      dc.onclose = () => { setSessionState("idle"); setVoiceState("silent"); };

      dc.onmessage = (e: MessageEvent) => {
        try {
          const ev   = JSON.parse(e.data as string) as Record<string, unknown>;
          const type = ev.type as string;

          if (type === "input_audio_buffer.speech_started") {
            setVoiceState("user-speaking");
          }

          if (type === "input_audio_buffer.speech_stopped" || type === "input_audio_buffer.committed") {
            setVoiceState("thinking");
          }

          if (type === "response.created") {
            gptPartialRef.current = "";
            setGptTranscript("");
            setVoiceState("thinking");
          }

          /* Accumulate GPT speech transcript deltas for the "GPT says" strip */
          if (type === "response.audio_transcript.delta") {
            const delta = (ev.delta as string) ?? "";
            gptPartialRef.current += delta;
            setGptTranscript(gptPartialRef.current);
            setVoiceState("gpt-speaking");
          }

          if (type === "response.audio_transcript.done") {
            setVoiceState("silent");
          }

          /* When user's speech is fully transcribed → trigger the tile pipeline */
          if (type === "conversation.item.input_audio_transcription.completed") {
            const transcript = ((ev.transcript as string) ?? "").trim();
            if (transcript.length >= 4) {
              setLastUserQ(transcript);
              sendToGPT(transcript);
            }
          }

          if (type === "error") {
            const msg = (ev.error as { message?: string })?.message ?? "Realtime error";
            setErrorMsg(msg);
          }
        } catch { /* skip */ }
      };

      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      const sdpResp = await fetch(
        "https://api.openai.com/v1/realtime?model=gpt-4o-realtime-preview-2024-12-17",
        {
          method: "POST",
          headers: { Authorization: `Bearer ${ephemeralKey}`, "Content-Type": "application/sdp" },
          body: offer.sdp,
        }
      );
      if (!sdpResp.ok) throw new Error(`SDP exchange failed (${sdpResp.status})`);
      await pc.setRemoteDescription({ type: "answer", sdp: await sdpResp.text() });

    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Connection failed");
      setSessionState("error");
      setVoiceState("silent");
      micStreamRef.current?.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
  }, [sendToGPT]);

  /* ── WebRTC disconnect ──────────────────────────────────────────── */
  const endSession = useCallback(() => {
    dcRef.current?.close();
    pcRef.current?.close();
    pcRef.current = null; dcRef.current = null;
    micStreamRef.current?.getTracks().forEach((t) => t.stop());
    micStreamRef.current = null;
    if (audioElRef.current) audioElRef.current.srcObject = null;
    setSessionState("idle");
    setVoiceState("silent");
  }, []);

  useEffect(() => () => { endSession(); abortRef.current?.abort(); }, [endSession]);

  const isConnected  = sessionState === "connected";
  const isConnecting = sessionState === "connecting";
  const hasTile = !!(tile || streamingText || tileLoading || pitchbookMode);

  const TileIcon    = tile ? (TYPE_ICON[tile.tileType] || BarChart3) : Sparkles;
  const gradient    = tile ? (GRADIENT[tile.iconColor]  || GRADIENT.blue) : GRADIENT.slate;
  const accentText  = tile ? (ACCENT_TEXT[tile.iconColor] || "text-blue-400") : "text-slate-400";

  const voiceColor  = voiceState === "user-speaking" ? "blue"
                    : voiceState === "thinking"       ? "amber"
                    : voiceState === "gpt-speaking"   ? "emerald"
                    : "slate";

  return (
    <div className="flex h-full overflow-hidden">

      {/* ════════════════════════════════════════════════════════════
          LEFT PANEL — voice controls + status
      ════════════════════════════════════════════════════════════ */}
      <div
        className="w-64 flex-shrink-0 flex flex-col gap-3 px-5 py-6 border-r border-border/50 overflow-y-auto"
        style={{ background: "hsl(222 38% 11.5%)" }}
      >
        {/* Connection pill */}
        <div className={`text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full border text-center transition-all ${
          isConnected   ? "bg-emerald-500/15 border-emerald-400/50 text-emerald-300" :
          isConnecting  ? "bg-amber-500/15 border-amber-400/40 text-amber-300 animate-pulse" :
          sessionState === "error" ? "bg-rose-500/15 border-rose-400/40 text-rose-300" :
          "bg-white/5 border-border/50 text-muted-foreground"
        }`}>
          {isConnected ? "● Live" : isConnecting ? "⟳ Connecting" : sessionState === "error" ? "✕ Error" : "○ Ready"}
        </div>

        {/* Big mic / call button */}
        <div className="relative flex items-center justify-center py-3">
          {/* Pulse rings */}
          {isConnected && voiceState === "user-speaking" && (
            <>
              <motion.div animate={{ scale: [1, 1.7, 1], opacity: [0.2, 0, 0.2] }} transition={{ duration: 1.8, repeat: Infinity }} className="absolute w-32 h-32 rounded-full bg-blue-500/20" />
              <motion.div animate={{ scale: [1, 1.35, 1], opacity: [0.15, 0, 0.15] }} transition={{ duration: 1.8, repeat: Infinity, delay: 0.45 }} className="absolute w-32 h-32 rounded-full bg-blue-400/12" />
            </>
          )}
          {isConnected && voiceState === "gpt-speaking" && (
            <>
              <motion.div animate={{ scale: [1, 1.6, 1], opacity: [0.2, 0, 0.2] }} transition={{ duration: 1.6, repeat: Infinity }} className="absolute w-32 h-32 rounded-full bg-emerald-500/20" />
              <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0, 0.15] }} transition={{ duration: 1.6, repeat: Infinity, delay: 0.4 }} className="absolute w-32 h-32 rounded-full bg-emerald-400/12" />
            </>
          )}
          {isConnecting && (
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="absolute w-24 h-24 rounded-full border-2 border-amber-400/25 border-t-amber-400/75" />
          )}

          <button
            onClick={isConnected ? endSession : isConnecting ? undefined : startSession}
            disabled={isConnecting}
            className={`relative z-10 w-20 h-20 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 outline-none disabled:cursor-wait ${
              isConnected
                ? voiceState === "user-speaking" ? "bg-blue-500 shadow-blue-500/40 scale-105 cursor-pointer"
                : voiceState === "gpt-speaking"  ? "bg-emerald-500 shadow-emerald-500/40 scale-105 cursor-pointer"
                : "bg-emerald-600/70 hover:bg-rose-500 shadow-emerald-500/25 cursor-pointer"
                : isConnecting ? "bg-amber-500/20 border-2 border-amber-500/40 cursor-wait"
                : "bg-card border-2 border-border hover:border-primary/50 hover:bg-card/80 cursor-pointer"
            }`}
          >
            {isConnecting
              ? <Activity className="w-8 h-8 text-amber-400" />
              : voiceState === "thinking"
              ? <Zap className="w-8 h-8 text-amber-300 animate-pulse" />
              : <Mic className={`w-8 h-8 ${isConnected ? "text-white" : "text-muted-foreground"}`} />
            }
          </button>
        </div>

        {/* Voice state label + bars */}
        <div className="text-center -mt-1 space-y-1">
          {isConnected ? (
            <>
              <div className="flex justify-center">
                <VoiceBars active={voiceState === "user-speaking" || voiceState === "gpt-speaking"} color={voiceColor} bars={6} />
              </div>
              <p className="text-xs text-muted-foreground">
                {voiceState === "user-speaking" ? "You're speaking…"
                  : voiceState === "thinking"     ? "GPT is thinking…"
                  : voiceState === "gpt-speaking" ? "GPT is speaking…"
                  : "Listening for your voice"}
              </p>
              <button onClick={endSession} className="flex items-center gap-1 text-[10px] text-rose-400/60 hover:text-rose-400 mx-auto mt-0.5 transition-colors">
                <PhoneOff className="w-3 h-3" /> End call
              </button>
            </>
          ) : (
            <>
              <p className="text-sm font-semibold text-foreground">Start voice conversation</p>
              <p className="text-xs text-muted-foreground">Real-time AI · Samsung 401(k)</p>
            </>
          )}
        </div>

        {/* You asked strip */}
        <AnimatePresence>
          {lastUserQ && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-blue-500/8 border border-blue-500/25 rounded-xl px-3 py-2.5 overflow-hidden"
            >
              <p className="text-[9px] font-bold uppercase tracking-widest text-blue-400 mb-1">You asked</p>
              <p className="text-xs text-foreground/85 leading-relaxed line-clamp-3">{lastUserQ}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* GPT speech transcript strip (live while speaking) */}
        <AnimatePresence>
          {gptTranscript && voiceState === "gpt-speaking" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-emerald-500/8 border border-emerald-500/25 rounded-xl px-3 py-2.5 overflow-hidden"
            >
              <p className="text-[9px] font-bold uppercase tracking-widest text-emerald-400 mb-1 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
                GPT speaking
              </p>
              <p className="text-xs text-foreground/75 leading-relaxed line-clamp-4 italic">
                {gptTranscript}
                <span className="inline-block w-0.5 h-3 bg-emerald-400 animate-pulse ml-0.5 align-middle" />
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error */}
        {errorMsg && (
          <div className="bg-rose-500/10 border border-rose-500/30 rounded-lg px-3 py-2 text-[11px] text-rose-300 leading-relaxed">
            <strong>Error:</strong> {errorMsg}
          </div>
        )}

        {/* Divider + hints */}
        <div className="border-t border-border/40 pt-3 flex-1">
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold mb-2">
            {isConnected ? "Say it or click" : "Try asking"}
          </p>
          <div className="space-y-1.5">
            {VOICE_HINTS.map((hint, i) => (
              <button
                key={i}
                onClick={() => { setLastUserQ(hint); sendToGPT(hint); }}
                className="w-full text-left text-[11px] text-muted-foreground hover:text-foreground bg-white/3 hover:bg-white/7 border border-border/40 hover:border-primary/30 rounded-lg px-2.5 py-1.5 transition-all leading-relaxed"
              >
                "{hint}"
              </button>
            ))}
          </div>
        </div>

        {hasTile && (
          <button
            onClick={() => { setTile(null); setStreamingText(""); setActiveCardId(null); setTileLoading(false); setLastUserQ(""); setGptTranscript(""); setPitchbookMode(false); }}
            className="text-xs text-muted-foreground/40 hover:text-muted-foreground underline underline-offset-2 self-center"
          >
            Clear insight
          </button>
        )}
      </div>

      {/* ════════════════════════════════════════════════════════════
          RIGHT PANEL — always shows tiles or the card grid
      ════════════════════════════════════════════════════════════ */}
      <div className="flex-1 overflow-hidden flex flex-col">
        <AnimatePresence mode="wait">

          {/* ── Pitch Book creation animation ── */}
          {pitchbookMode && (
            <motion.div key="pitchbook" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex-1 flex flex-col overflow-hidden">
              <PitchBookCreation
                onDismiss={() => { setPitchbookMode(false); setLastUserQ(""); }}
              />
            </motion.div>
          )}

          {/* ── Tile view — rendered for BOTH voice questions AND card clicks ── */}
          {hasTile && !pitchbookMode && (
            <motion.div
              key="tile"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="flex-1 overflow-y-auto p-6 space-y-4"
            >
              {/* Header */}
              <div className={`bg-gradient-to-br ${gradient} border rounded-2xl px-6 py-5 flex gap-4`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-white/8`}>
                  <TileIcon className={`w-5 h-5 ${accentText}`} />
                </div>
                <div className="flex-1 min-w-0">
                  {!tile ? (
                    <div className="space-y-2">
                      <div className="h-5 w-48 bg-foreground/8 rounded animate-pulse" />
                      <div className="h-3 w-64 bg-foreground/5 rounded animate-pulse" />
                    </div>
                  ) : (
                    <>
                      <h2 className="text-lg font-bold text-foreground leading-tight">{tile.title}</h2>
                      <p className="text-sm text-muted-foreground mt-0.5">{tile.subtitle}</p>
                    </>
                  )}
                </div>
                {/* Voice indicator badge when voice session active */}
                {isConnected && (
                  <div className="flex items-center gap-1.5 bg-emerald-500/12 border border-emerald-500/30 rounded-full px-2.5 py-1 self-start flex-shrink-0">
                    <VoiceBars active={voiceState === "gpt-speaking"} color="emerald" bars={3} />
                    <span className="text-[10px] text-emerald-400 font-semibold">Live</span>
                  </div>
                )}
              </div>

              {/* AI Summary — streams in word by word */}
              {(streamingText || tile?.aiSummary) && (
                <div className="bg-background/20 border border-white/8 rounded-xl px-5 py-4">
                  <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">AI Summary</p>
                  <p className="text-sm text-foreground/90 leading-relaxed">
                    {streamingText || tile?.aiSummary}
                    {streamingText && <span className="inline-block w-0.5 h-3.5 bg-primary animate-pulse ml-0.5 align-middle" />}
                  </p>
                </div>
              )}

              {tile && (
                <>
                  {/* Highlight + metrics */}
                  {(tile.data.highlight || (tile.data.metrics?.length ?? 0) > 0) && (
                    <div className="grid grid-cols-2 gap-3">
                      {tile.data.highlight && (
                        <div className={`col-span-2 sm:col-span-1 rounded-xl border px-4 py-3 ${tile.data.highlightColor ? "bg-emerald-500/8 border-emerald-500/25" : "bg-white/4 border-border/40"}`}>
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-0.5">Key Figure</p>
                          <p className="text-xl font-bold text-foreground font-mono">{tile.data.highlight}</p>
                        </div>
                      )}
                      {tile.data.metrics?.map((m, i) => (
                        <div key={i} className="rounded-xl border bg-white/3 border-border/30 px-4 py-3">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-0.5">{m.label}</p>
                          <p className={`text-lg font-bold font-mono ${m.color === "green" ? "text-emerald-400" : m.color === "red" ? "text-rose-400" : "text-foreground"}`}>{m.value}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Bullets */}
                  {(tile.data.bullets?.length ?? 0) > 0 && (
                    <ul className="space-y-2">
                      {tile.data.bullets!.map((b, i) => (
                        <li key={i} className="flex gap-2.5 text-sm text-foreground/80 leading-relaxed">
                          <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${accentText.replace("text-", "bg-")}`} />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Table */}
                  {tile.data.table && (
                    <div className="overflow-x-auto rounded-xl border border-border/30">
                      <table className="w-full text-xs">
                        <thead>
                          <tr className="border-b border-border/30 bg-white/3">
                            {tile.data.table.headers.map((h, i) => <th key={i} className="px-4 py-2.5 text-left font-semibold text-muted-foreground uppercase tracking-wider">{h}</th>)}
                          </tr>
                        </thead>
                        <tbody>
                          {tile.data.table.rows.map((row, ri) => (
                            <tr key={ri} className="border-b border-border/15 hover:bg-white/2 transition-colors">
                              {row.map((cell, ci) => <td key={ci} className="px-4 py-2.5 text-foreground/80">{cell}</td>)}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Chart */}
                  {tile.chart && <TileChartView chart={tile.chart} />}
                </>
              )}
            </motion.div>
          )}

          {/* ── Connecting overlay ── */}
          {!hasTile && isConnecting && (
            <motion.div key="connecting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center gap-4 text-center">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-14 h-14 rounded-full border-2 border-amber-400/20 border-t-amber-400/80" />
              <div>
                <p className="text-base font-bold text-foreground">Connecting to GPT-4o Realtime…</p>
                <p className="text-sm text-muted-foreground mt-1">Setting up secure WebRTC audio session</p>
              </div>
            </motion.div>
          )}

          {/* ── Voice active but no tile yet — waiting state ── */}
          {!hasTile && isConnected && (
            <motion.div key="voice-waiting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center gap-5 text-center px-8">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                <Mic className="w-7 h-7 text-emerald-400" />
              </div>
              <div className="space-y-1.5">
                <p className="text-base font-bold text-foreground">You're live with GPT-4o</p>
                <p className="text-sm text-muted-foreground max-w-sm">Ask a question — a rich insight card with charts will appear here as GPT answers you aloud.</p>
              </div>
              <div className="flex flex-wrap gap-2 justify-center">
                {VOICE_HINTS.slice(0, 3).map((h, i) => (
                  <button
                    key={i}
                    onClick={() => { setLastUserQ(h); sendToGPT(h); }}
                    className="text-[11px] text-muted-foreground/70 hover:text-foreground bg-white/4 hover:bg-white/8 border border-border/40 hover:border-border/70 rounded-full px-3 py-1.5 transition-all"
                  >
                    "{h}"
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* ── Empty state: clean until the user speaks ── */}
          {!hasTile && !isConnected && !isConnecting && (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center gap-5 text-center px-10">
              <div className="w-16 h-16 rounded-full bg-white/4 border border-white/10 flex items-center justify-center">
                <Mic className="w-7 h-7 text-muted-foreground/40" />
              </div>
              <div className="space-y-1.5">
                <p className="text-base font-semibold text-foreground/50">Start speaking to see insights</p>
                <p className="text-sm text-muted-foreground/40 max-w-xs">Charts and analysis appear here as you talk</p>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
