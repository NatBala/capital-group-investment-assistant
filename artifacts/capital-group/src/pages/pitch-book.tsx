import { useState } from "react";
import {
  ChevronLeft, ChevronRight, Maximize2, Minimize2, Download,
  Sparkles, BookOpen, CheckCircle2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const SLIDES = [
  {
    id: 1,
    title: "Executive Overview",
    description: "Plan health · Key metrics · 89% Pitch Readiness · Fee savings story",
    src: "/pitch-slide-1.png",
    badge: "Slide 1",
    highlights: ["89% Pitch Ready", "$4.28B Assets", "48,732 Participants", "$39.2M Fee Savings"],
  },
  {
    id: 2,
    title: "Recommended Lineup Changes",
    description: "Fund changes · Allocation shifts · Diversification 63→82 · Key rationale",
    src: "/pitch-slide-2.png",
    badge: "Slide 2",
    highlights: ["14 Fund Changes", "−$1.02M/yr Fees", "28.7% Turnover", "Div. 63→82"],
  },
  {
    id: 3,
    title: "Participant Outcomes & Next Steps",
    description: "Retirement readiness · Fee impact · Committee Q&A · Closing message",
    src: "/pitch-slide-3.png",
    badge: "Slide 3",
    highlights: ["61→70.2% Readiness", "+$70K Ending Wealth", "−2.6 bps Blended Fee", "Q2-Q3 Implementation"],
  },
];

function SlideViewer() {
  const [active, setActive] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const slide = SLIDES[active];
  const prev = () => setActive((a) => Math.max(0, a - 1));
  const next = () => setActive((a) => Math.min(SLIDES.length - 1, a + 1));

  return (
    <div className="space-y-4">
      {/* Slide tabs */}
      <div className="flex gap-2 items-center">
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
            <span className={`w-5 h-5 rounded text-[10px] font-bold flex items-center justify-center flex-shrink-0 ${active === i ? "bg-violet-500/30 text-violet-200" : "bg-white/8 text-muted-foreground"}`}>
              {s.id}
            </span>
            {s.title}
          </button>
        ))}
        <div className="ml-auto flex gap-2">
          <button
            onClick={() => window.open(slide.src, "_blank")}
            className="flex items-center gap-1.5 text-[10px] text-muted-foreground hover:text-foreground bg-white/4 hover:bg-white/8 border border-border/40 rounded-lg px-2.5 py-1.5 transition-all"
          >
            <Download className="w-3 h-3" /> Export
          </button>
          <button
            onClick={() => setFullscreen(!fullscreen)}
            className="flex items-center gap-1.5 text-[10px] text-muted-foreground hover:text-foreground bg-white/4 hover:bg-white/8 border border-border/40 rounded-lg px-2.5 py-1.5 transition-all"
          >
            {fullscreen ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
            {fullscreen ? "Collapse" : "Fullscreen"}
          </button>
        </div>
      </div>

      {/* Main viewer */}
      <div className={`relative bg-black/50 border border-border/40 rounded-2xl overflow-hidden transition-all duration-300 ${fullscreen ? "h-[80vh]" : "h-[60vh]"}`}>
        <AnimatePresence mode="wait">
          <motion.img
            key={slide.src}
            src={slide.src}
            alt={slide.title}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="w-full h-full object-contain"
          />
        </AnimatePresence>

        {/* Nav arrows */}
        <div className="absolute inset-0 flex items-center justify-between px-4 pointer-events-none">
          <button
            onClick={prev}
            disabled={active === 0}
            className={`w-10 h-10 rounded-full flex items-center justify-center border backdrop-blur-md pointer-events-auto transition-all ${
              active === 0
                ? "opacity-20 cursor-not-allowed bg-black/20 border-white/10 text-white/40"
                : "bg-black/60 border-white/25 hover:bg-black/80 text-white hover:border-white/50"
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            disabled={active === SLIDES.length - 1}
            className={`w-10 h-10 rounded-full flex items-center justify-center border backdrop-blur-md pointer-events-auto transition-all ${
              active === SLIDES.length - 1
                ? "opacity-20 cursor-not-allowed bg-black/20 border-white/10 text-white/40"
                : "bg-black/60 border-white/25 hover:bg-black/80 text-white hover:border-white/50"
            }`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Bottom overlay */}
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-6 py-4">
          <div className="flex items-end justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-bold text-violet-400 bg-violet-500/20 border border-violet-500/30 rounded-full px-2 py-0.5">{slide.badge} of {SLIDES.length}</span>
              </div>
              <h3 className="text-sm font-bold text-white">{slide.title}</h3>
              <p className="text-[11px] text-white/55 mt-0.5">{slide.description}</p>
            </div>
            {/* Dot nav */}
            <div className="flex items-center gap-2 mb-1">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`rounded-full transition-all ${active === i ? "w-5 h-1.5 bg-violet-400" : "w-1.5 h-1.5 bg-white/30 hover:bg-white/60"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Thumbnails + highlights */}
      <div className="grid grid-cols-2 gap-4">
        {SLIDES.map((s, i) => (
          <div key={s.id} className="space-y-2">
            <button
              onClick={() => setActive(i)}
              className={`relative w-full rounded-xl overflow-hidden border transition-all group ${
                active === i ? "border-violet-500/60 ring-1 ring-violet-500/25 shadow-lg shadow-violet-500/10" : "border-border/40 hover:border-border/70"
              }`}
            >
              <img src={s.src} alt={s.title} className="w-full aspect-video object-cover group-hover:scale-[1.01] transition-transform duration-200" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end px-3 py-2">
                <span className="text-[9px] font-bold text-white">{s.badge} — {s.title}</span>
                {active === i && <span className="ml-auto w-2 h-2 rounded-full bg-violet-400 animate-pulse" />}
              </div>
            </button>
            <div className="grid grid-cols-2 gap-1.5">
              {s.highlights.map((h, j) => (
                <div key={j} className="flex items-center gap-1.5 bg-white/4 border border-border/30 rounded-lg px-2 py-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                  <span className="text-[10px] text-foreground/70 leading-tight">{h}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PitchBook() {
  return (
    <div className="p-5 space-y-4 overflow-auto">

      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-violet-500/20 border border-violet-500/40 flex items-center justify-center flex-shrink-0">
          <BookOpen className="w-5 h-5 text-violet-400" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">AI Pitch Book</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Samsung Electronics America 401(k) Plan · Capital Group · May 2024</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-violet-500/10 border border-violet-500/30 rounded-full px-3 py-1.5">
            <Sparkles className="w-3 h-3 text-violet-400" />
            <span className="text-[10px] text-violet-300 font-semibold">AI Generated · gpt-image-1</span>
          </div>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 text-xs bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-400 rounded-lg px-3 py-1.5 transition-all font-medium"
          >
            <Download className="w-3.5 h-3.5" /> Export PDF
          </button>
        </div>
      </div>

      {/* Pitch Book Viewer — the AI-generated slides */}
      <SlideViewer />
    </div>
  );
}
