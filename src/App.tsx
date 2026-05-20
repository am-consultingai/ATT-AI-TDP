/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Linkedin,
  ArrowRight,
  Check,
  FileText,
  BookOpen,
  Github,
  Download,
  ExternalLink,
  ChevronDown,
  Wrench,
  Package,
  TrendingUp,
  ArrowDown,
} from 'lucide-react';

// --- Constants & Assets ---
const BRAND_LOGO = "https://github.com/israelichamberit-cmd/images/blob/main/AM_Logo.png?raw=true";
const ATNT_LOGO = "https://cdn.jsdelivr.net/gh/israelichamberit-cmd/images@main/customers/atnt%20-%20Copy.png";
const STAGE_PHOTO = "https://github.com/israelichamberit-cmd/images/blob/main/AI_Chamber_Stage.jpeg?raw=true";
const STAGE_PHOTO_FALLBACK = "https://github.com/israelichamberit-cmd/images/blob/main/AI_Chamber_stage_2.JPG?raw=true";
const INSTRUCTOR_PHOTO = "https://github.com/israelichamberit-cmd/images/blob/main/avishay_casual_nw.png?raw=true";
const LINKEDIN_ICON = "https://github.com/israelichamberit-cmd/images/blob/main/linkedin.png?raw=true";

const MAILTO_LINK = "mailto:office@amconsultingai.com?subject=Request%20for%20a%20tailored%20keynote/workshop&body=Hi%20AM%20Consulting%20team%2C%0A%0AI'd%20love%20to%20hop%20on%20a%20brief%20call%20to%20provide%20more%20context%20on%20my%20specific%20needs%20and%20explore%20potential%20collaboration.%0A%0ACould%20you%20please%20suggest%20three%20available%20time%20slots%20for%20a%20Zoom%20call%20sometime%20next%20week%3F%0A%0ABest%20regards%2C%0A%5BYour%20Name%5D";

// --- Components ---

const CanvasAnimation = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let nodes: any[] = [];
    const w = canvas.width = canvas.offsetWidth;
    const h = canvas.height = canvas.offsetHeight;
    const nodeCount = Math.min(65, Math.floor(w / 18));

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(74, 144, 217, 0.15)';
      ctx.fillStyle = 'rgba(74, 144, 217, 0.38)';

      nodes.forEach((node, i) => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > w) node.vx *= -1;
        if (node.y < 0 || node.y > h) node.vy *= -1;

        ctx.beginPath();
        ctx.arc(node.x, node.y, 1.5, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dist = Math.sqrt((node.x - other.x) ** 2 + (node.y - other.y) ** 2);
          if (dist < 155) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.lineWidth = (1 - dist / 155) * 1;
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-55 pointer-events-none" />;
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-[62px] flex items-center px-6 ${scrolled ? 'bg-bg-deep/80 backdrop-blur-md border-b border-white/10 shadow-2xl' : 'bg-transparent border-b border-white/5'}`}>
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
        <div className="flex items-center gap-4">
          <a href="https://www.amconsultingai.com" target="_blank" rel="noopener noreferrer">
            <img src={BRAND_LOGO} alt="AM Consulting" className="h-8 brightness-110" referrerPolicy="no-referrer" />
          </a>
          <div className="flex items-center gap-2">
            <img src={ATNT_LOGO} alt="AT&T" className="h-6 opacity-80" referrerPolicy="no-referrer" />
            <span className="px-2 py-1 rounded bg-accent-blue/20 border border-accent-blue/30 text-accent-blue text-[10px] uppercase tracking-widest font-bold font-mono">
              AT&T Internal
            </span>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
          <a href="#findings" className="hover:text-white transition-colors">Findings</a>
          <a href="#mapping" className="hover:text-white transition-colors">How it maps</a>
          <a href="#tracks" className="hover:text-white transition-colors">Tracks</a>
          <a href="#logistics" className="hover:text-white transition-colors">Logistics</a>
          <a href="#materials" className="hover:text-white transition-colors">Materials</a>
          <a href="#about" className="hover:text-white transition-colors">Instructor</a>
          <a
            href={MAILTO_LINK}
            className="bg-white text-bg-deep px-4 py-2 rounded-lg font-bold transition-all flex items-center gap-2 group shadow-lg shadow-white/5 active:scale-95"
          >
            Book a call <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </nav>
  );
};

const HERO_STATS = [
  { value: "2", unit: "days", note: "One per track" },
  { value: "12–20", unit: "per cohort", note: "Tight enough for hands-on" },
  { value: "70%", unit: "hands-on", note: "Real exercises, not slides" },
  { value: "2", unit: "tracks", note: "Juniors + their mentors" },
];

const Hero = () => (
  <section className="min-h-[88vh] relative overflow-hidden flex flex-col md:flex-row pt-[62px]">
    <div className="flex-1 relative flex flex-col justify-center px-6 md:px-12 py-16 z-10">
      <CanvasAnimation />

      <div className="max-w-2xl relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center gap-2 mb-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-xs font-bold tracking-widest uppercase font-mono">
            Workshop Brief · For L&D
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-white/5 border border-white/10 text-slate-300 text-xs font-bold tracking-widest uppercase font-mono">
            AT&T Internal
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[clamp(2.4rem,5.2vw,4rem)] font-extrabold leading-[1.08] text-white mb-6"
        >
          Turn GitHub&nbsp;Copilot from a hidden risk into a{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-indigo">
            deliberate engineering practice.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-300 max-w-xl mb-10 leading-relaxed"
        >
          A two-day, two-track workshop designed for the concerns your engineering teams have already raised: juniors shipping code they can't explain, mentors drowning in AI-noisy reviews, no shared standard for safe Copilot use.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 mb-12"
        >
          <a
            href={MAILTO_LINK}
            className="bg-white text-bg-deep px-7 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl shadow-white/10 hover:shadow-white/20 group active:scale-95"
          >
            Book a scoping call <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#findings"
            className="bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-md text-white px-7 py-4 rounded-xl font-bold flex items-center justify-center transition-all"
          >
            How it maps to your team's needs
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl pt-6 border-t border-white/10"
        >
          {HERO_STATS.map((s) => (
            <div key={s.unit} className="flex flex-col">
              <span className="text-2xl md:text-3xl font-extrabold text-white leading-none mb-1">{s.value}</span>
              <span className="text-xs font-bold text-accent-blue uppercase tracking-widest font-mono mb-1">{s.unit}</span>
              <span className="text-xs text-slate-400 leading-snug">{s.note}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>

    <div className="md:w-[42%] relative h-[320px] md:h-auto min-h-[440px]">
      <img
        src={STAGE_PHOTO}
        alt="Speaker on stage"
        className="absolute inset-0 w-full h-full object-cover grayscale opacity-60 transition-all hover:grayscale-0 hover:opacity-100 duration-1000"
        referrerPolicy="no-referrer"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.src = STAGE_PHOTO_FALLBACK;
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-bg-deep via-bg-deep/40 to-transparent md:block hidden" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg-deep via-transparent to-transparent" />
    </div>
  </section>
);

type Finding = { id: string; quote: string; attribution: string; tag: string };

const FINDINGS: Finding[] = [
  {
    id: 'verification',
    quote: "I accepted a Copilot suggestion. It ran. I had no idea what it did until the bug report came in.",
    attribution: "Junior backend engineer",
    tag: "Verification gap",
  },
  {
    id: 'review-overload',
    quote: "We catch the same five AI-introduced mistakes in PR after PR.",
    attribution: "Staff engineer",
    tag: "Review overload",
  },
  {
    id: 'hollow',
    quote: "I can't tell anymore which of my juniors actually understands the code they ship.",
    attribution: "Engineering manager",
    tag: "Hollow understanding",
  },
  {
    id: 'compliance',
    quote: "We have no team policy on what's safe to paste into Copilot Chat.",
    attribution: "Security partner",
    tag: "Compliance gap",
  },
  {
    id: 'mentor-bandwidth',
    quote: "Our mentors are drowning in review. There's no time left to actually mentor.",
    attribution: "Head of engineering",
    tag: "Mentor bandwidth",
  },
  {
    id: 'skill-growth',
    quote: "Junior velocity is up. Junior skill growth isn't.",
    attribution: "L&D partner",
    tag: "Learning velocity",
  },
];

const buildSummaryMailto = (
  selectedFindings: Finding[],
  selectedMappings: Mapping[],
  trackRec: string,
) => {
  const subject = `AI-assisted engineering workshop — addressing our team's findings`;
  const lines: string[] = [
    `Hi,`,
    ``,
    `Based on what we've been hearing from engineering teams, I'd like us to consider the AI-Assisted Engineering workshop for AT&T juniors and their mentors.`,
    ``,
    `Specific concerns this workshop addresses:`,
    ...selectedFindings.map((f) => `  • "${f.quote}" — ${f.attribution}`),
    ``,
    `What participants will do:`,
    ...selectedMappings.map((m) => `  • ${m.activity}`),
    ``,
    `What we'd see in week 1:`,
    ...selectedMappings.map((m) => `  • ${m.behaviorChange}`),
    ``,
    `Recommendation: ${trackRec}.`,
    ``,
    `Next step is a 30-minute scoping call with the workshop facilitator to confirm fit, tailor exercises to our repos, and propose dates.`,
    ``,
    `Thanks,`,
    `[Your name]`,
  ];
  return `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
};

const Findings = () => {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const scrollToSummary = () => {
    document.getElementById('summary-panel')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const selectedFindings = FINDINGS.filter((f) => selected.has(f.id));
  const selectedMappings = MAPPING.filter((m) => selected.has(m.id));
  const tracks = new Set(selectedMappings.map((m) => m.track));
  const trackRec =
    tracks.has('Both') || (tracks.has('Junior') && tracks.has('Mentor'))
      ? 'Both tracks'
      : tracks.has('Junior')
      ? 'Junior Track'
      : tracks.has('Mentor')
      ? 'Mentor Track'
      : '';

  return (
    <section id="findings" className="py-24 px-6 relative scroll-mt-[62px]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400 font-mono mb-4">1 · What L&D is hearing</div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">Sound familiar?</h2>
          <p className="text-lg text-slate-300 leading-relaxed">
            The voices below come up in nearly every engineering-team survey since Copilot rolled out.{' '}
            <span className="text-white font-semibold">Tap any quote that matches your team</span> — a tailored workshop response builds live <span className="hidden lg:inline">on the right</span><span className="lg:hidden">below</span>.
          </p>
        </div>

        {/* Side-by-side: cards on left, live summary on right */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-6 lg:gap-8 items-start">
          {/* LEFT — Selectable quote cards */}
          <div className="flex flex-col gap-3">
            {FINDINGS.map((f) => {
              const isOn = selected.has(f.id);
              return (
                <motion.button
                  key={f.id}
                  onClick={() => toggle(f.id)}
                  aria-pressed={isOn}
                  whileTap={{ scale: 0.98 }}
                  className={`group text-left rounded-xl p-4 border transition-all ${
                    isOn
                      ? 'bg-accent-blue/[0.10] border-accent-blue ring-1 ring-accent-blue/40 shadow-lg shadow-accent-blue/10'
                      : 'bg-white/5 border-white/10 hover:border-white/30 hover:bg-white/[0.07]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-6 h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${
                        isOn
                          ? 'bg-accent-blue border-accent-blue'
                          : 'border-white/30 group-hover:border-white/60'
                      }`}
                    >
                      {isOn && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                        >
                          <Check className="w-3.5 h-3.5 text-white" />
                        </motion.div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <blockquote className="text-[15px] text-slate-100 leading-relaxed mb-2">
                        {f.quote}
                      </blockquote>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                        <span className="text-slate-400">— {f.attribution}</span>
                        <span className="text-white/20">·</span>
                        <span className="font-bold text-accent-blue uppercase tracking-wider font-mono">{f.tag}</span>
                      </div>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* RIGHT — Sticky live summary panel */}
          <aside id="summary-panel" className="lg:sticky lg:top-[78px] lg:self-start scroll-mt-[80px]">
            <div className="rounded-2xl border border-white/15 bg-gradient-to-br from-accent-blue/[0.08] via-bg-deep/80 to-accent-indigo/[0.08] backdrop-blur-md overflow-hidden flex flex-col">
              {/* Header */}
              <div className="p-5 border-b border-white/10 bg-white/[0.02]">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent-blue font-mono mb-1.5">Your tailored summary</div>
                    <motion.h3
                      key={trackRec || 'empty'}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="text-xl md:text-2xl font-bold text-white leading-tight"
                    >
                      {selected.size === 0 ? 'Build your summary' : trackRec || 'Building…'}
                    </motion.h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {selected.size === 0
                        ? `Tap a quote to begin · ${FINDINGS.length} available`
                        : `${selected.size} of ${FINDINGS.length} findings matched`}
                    </p>
                  </div>
                  <AnimatePresence>
                    {selected.size > 0 && (
                      <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        onClick={() => setSelected(new Set())}
                        className="text-xs text-slate-400 hover:text-white px-2.5 py-1 rounded-md border border-white/10 hover:bg-white/5 transition-all flex-shrink-0"
                      >
                        Clear
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Items list */}
              <div className="p-5 lg:max-h-[calc(100vh-340px)] lg:overflow-y-auto min-h-[260px]">
                {selected.size === 0 ? (
                  <div className="h-full min-h-[220px] flex flex-col items-center justify-center text-center gap-3 py-6">
                    <motion.div
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-14 h-14 rounded-2xl border-2 border-dashed border-white/15 flex items-center justify-center"
                    >
                      <ArrowRight className="w-5 h-5 text-white/30 -scale-x-100 hidden lg:block" />
                      <ArrowDown className="w-5 h-5 text-white/30 lg:hidden" />
                    </motion.div>
                    <p className="text-sm text-slate-400 max-w-[16rem] leading-relaxed">
                      Tap a quote <span className="lg:inline hidden">on the left</span><span className="lg:hidden">above</span>. Each one adds a workshop response here in real time.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <AnimatePresence mode="popLayout" initial={false}>
                      {selectedFindings.map((f) => {
                        const m = MAPPING.find((mm) => mm.id === f.id)!;
                        return (
                          <motion.div
                            key={f.id}
                            layout
                            initial={{ opacity: 0, x: 24, scale: 0.96 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: -16, scale: 0.96 }}
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                            className="rounded-xl p-4 bg-white/[0.04] border border-white/10"
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <div className="w-5 h-5 rounded-full bg-accent-blue flex items-center justify-center flex-shrink-0">
                                <Check className="w-3 h-3 text-white" />
                              </div>
                              <span className="text-[10px] font-bold text-accent-blue uppercase tracking-[0.18em] font-mono">{f.tag}</span>
                              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono ml-auto">{m.track}</span>
                            </div>
                            <p className="text-sm text-slate-200 leading-relaxed mb-1.5">
                              <span className="text-slate-500">Workshop will: </span>{m.activity}
                            </p>
                            <p className="text-sm text-white leading-relaxed flex items-start gap-1.5 font-medium">
                              <ArrowRight className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-accent-indigo" />
                              <span>{m.behaviorChange}</span>
                            </p>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>
                )}
              </div>

              {/* Footer / CTA */}
              <AnimatePresence>
                {selected.size > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="border-t border-white/10 bg-white/[0.02]"
                  >
                    <div className="p-5">
                      <a
                        href={buildSummaryMailto(selectedFindings, selectedMappings, trackRec)}
                        className="bg-white text-bg-deep w-full px-5 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-white/10 hover:shadow-white/25 active:scale-95"
                      >
                        Email this summary <ArrowRight className="w-4 h-4" />
                      </a>
                      <p className="text-[11px] text-slate-400 mt-2 text-center">
                        Share with stakeholders before the scoping call.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile-only floating pill — desktop has the visible side panel instead */}
      <AnimatePresence>
        {selected.size > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 100, opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 px-4 max-w-[calc(100vw-2rem)] lg:hidden"
          >
            <button
              onClick={scrollToSummary}
              className="bg-white text-bg-deep pl-2 pr-5 py-2 rounded-full font-bold shadow-2xl shadow-black/40 flex items-center gap-3 group hover:scale-105 active:scale-95 transition-transform"
            >
              <motion.span
                key={selected.size}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 18 }}
                className="bg-accent-blue text-white w-9 h-9 rounded-full flex items-center justify-center text-base font-extrabold"
              >
                {selected.size}
              </motion.span>
              <span className="text-sm sm:text-base">
                {selected.size === 1 ? 'finding' : 'findings'} selected
              </span>
              <span className="hidden sm:inline text-slate-400">·</span>
              <span className="hidden sm:inline text-sm font-bold">See your summary</span>
              <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

type TrackTag = 'Junior' | 'Mentor' | 'Both';
type Mapping = {
  id: string;
  finding: string;
  track: TrackTag;
  activity: string;
  behaviorChange: string;
};

const MAPPING: Mapping[] = [
  {
    id: 'verification',
    finding: "Juniors accept code they can't explain",
    track: 'Junior',
    activity: "Review a Copilot-generated PR seeded with bugs. Find each one. Explain it back.",
    behaviorChange: "Juniors slow down before accepting. Can answer 'why this?' in standup.",
  },
  {
    id: 'review-overload',
    finding: "Same AI bugs surface in PR after PR",
    track: 'Mentor',
    activity: "Build lint rules, pre-commit hooks, and CI checks for hallucinated imports, secrets, and unsafe patterns.",
    behaviorChange: "The class of bugs gets caught automatically — before it ever reaches review.",
  },
  {
    id: 'hollow',
    finding: "Mentors can't tell who actually understands the code",
    track: 'Junior',
    activity: "Pair drills defending AI-assisted PRs to a partner playing devil's-advocate reviewer.",
    behaviorChange: "Standup answers shift from 'Copilot wrote it' to 'I chose this because…'",
  },
  {
    id: 'compliance',
    finding: "No team policy on what's safe to paste into Chat",
    track: 'Junior',
    activity: "Work through sanitized AT&T-style scenarios: what to paste, what not, why.",
    behaviorChange: "A team-shared do/don't sheet, applied consistently across the cohort.",
  },
  {
    id: 'mentor-bandwidth',
    finding: "Mentors drowning in AI-noisy review",
    track: 'Mentor',
    activity: "Configure Copilot at the repo level so suggestions already follow team conventions.",
    behaviorChange: "Reviewer becomes the last line of defense, not the first.",
  },
  {
    id: 'skill-growth',
    finding: "Junior velocity up, junior skill growth not",
    track: 'Both',
    activity: "Both tracks contribute to one shared playbook: PR template, AI disclosure, checklist, lint rules — enforced in CI.",
    behaviorChange: "One bar for AI-assisted code at AT&T. Review becomes a learning loop.",
  },
];

type FilterKey = 'All' | TrackTag;
const FILTER_OPTIONS: FilterKey[] = ['All', 'Junior', 'Mentor', 'Both'];

const FindingsMap = () => {
  const [filter, setFilter] = useState<FilterKey>('All');
  const rows = filter === 'All' ? MAPPING : MAPPING.filter((m) => m.track === filter);

  return (
    <section id="mapping" className="py-24 px-6 relative bg-white/[0.02] scroll-mt-[62px]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400 font-mono mb-4">2 · How the workshop addresses each</div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">From survey finding to measurable behavior change.</h2>
          <p className="text-lg text-slate-300 leading-relaxed">
            The full reference. One row per finding: which track addresses it, what participants will actually do, and what you'll see in PRs and review the week after.
          </p>
        </div>

        {/* Sticky filter + header row */}
        <div className="sticky top-[62px] z-30 -mx-6 px-6 pt-3 pb-2 bg-bg-deep/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20">
          {/* Filter chips */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] font-mono mr-2">Filter by track:</span>
            {FILTER_OPTIONS.map((opt) => {
              const isActive = filter === opt;
              const activeClass =
                opt === 'Junior'
                  ? 'bg-accent-blue text-white border-accent-blue'
                  : opt === 'Mentor'
                  ? 'bg-accent-indigo text-white border-accent-indigo'
                  : opt === 'Both'
                  ? 'bg-white text-bg-deep border-white'
                  : 'bg-white/15 text-white border-white/30';
              return (
                <button
                  key={opt}
                  onClick={() => setFilter(opt)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest font-mono border transition-all ${
                    isActive ? activeClass : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
            <span className="ml-auto text-xs text-slate-400 font-mono">
              {rows.length} of {MAPPING.length} {rows.length === 1 ? 'row' : 'rows'}
            </span>
          </div>

          {/* Column header row - desktop */}
          <div className="hidden lg:grid grid-cols-[1.2fr_0.55fr_1.6fr_1.6fr] gap-4 px-3 py-2">
            <div className="text-xs font-bold text-slate-300 uppercase tracking-[0.2em] font-mono">Survey finding</div>
            <div className="text-xs font-bold text-slate-300 uppercase tracking-[0.2em] font-mono">Track</div>
            <div className="text-xs font-bold text-slate-300 uppercase tracking-[0.2em] font-mono">Participants will…</div>
            <div className="text-xs font-bold text-slate-300 uppercase tracking-[0.2em] font-mono">Behavior change in week 1</div>
          </div>
        </div>

        <div className="space-y-3 mt-4">
          <AnimatePresence mode="popLayout">
            {rows.map((m) => {
              const trackPill =
                m.track === 'Junior'
                  ? 'text-accent-blue bg-accent-blue/10 border-accent-blue/30'
                  : m.track === 'Mentor'
                  ? 'text-accent-indigo bg-accent-indigo/10 border-accent-indigo/30'
                  : 'text-white bg-white/10 border-white/30';
              return (
                <motion.div
                  key={m.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white/[0.03] border border-white/10 rounded-2xl p-5 lg:p-6 hover:border-white/20 transition-colors"
                >
                  <div className="lg:grid lg:grid-cols-[1.2fr_0.55fr_1.6fr_1.6fr] lg:gap-4 lg:items-start space-y-3 lg:space-y-0">
                    <div className="font-bold text-white text-base leading-snug">{m.finding}</div>
                    <div>
                      <span className={`inline-block px-3 py-1 rounded-md text-xs font-bold border ${trackPill} font-mono uppercase tracking-widest`}>
                        {m.track}
                      </span>
                    </div>
                    <div className="lg:pr-4">
                      <div className="text-[11px] lg:hidden font-bold text-slate-400 uppercase tracking-widest font-mono mb-1">Participants will</div>
                      <p className="text-base text-slate-200 leading-relaxed">{m.activity}</p>
                    </div>
                    <div>
                      <div className="text-[11px] lg:hidden font-bold text-slate-400 uppercase tracking-widest font-mono mb-1">Behavior change</div>
                      <p className="text-base text-white leading-relaxed font-medium">{m.behaviorChange}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

type TrackKey = 'junior' | 'mentor';
type TrackSummary = {
  id: TrackKey;
  label: string;
  icon: string;
  accent: 'blue' | 'indigo';
  forWho: string;
  whatTheyDo: string[];
  whatTheyLeaveWith: string[];
  behaviorChange: string[];
};

const TRACK_SUMMARIES: TrackSummary[] = [
  {
    id: 'junior',
    label: "Junior Track",
    icon: "JR",
    accent: 'blue',
    forWho: "Engineers 0–3 years who use Copilot daily.",
    whatTheyDo: [
      "Review a real Copilot-generated PR full of seeded bugs — find them all and explain why.",
      "Spot security-risky AI suggestions in sanitized AT&T-style code samples.",
      "Defend an AI-assisted PR to a partner playing reviewer.",
    ],
    whatTheyLeaveWith: [
      "A printed verification checklist kept at the desk.",
      "The habit of reading every Copilot suggestion before accepting it.",
      "The vocabulary to own every line in code review.",
    ],
    behaviorChange: [
      "PRs arrive with self-review notes answering 'why' questions in advance.",
      "Reviewer pushback drops measurably.",
      "Standup answers shift from 'Copilot wrote it' to 'I chose this because…'",
    ],
  },
  {
    id: 'mentor',
    label: "Mentor Track",
    icon: "SR",
    accent: 'indigo',
    forWho: "Tech leads, staff engineers, and senior+ ICs who review junior code daily.",
    whatTheyDo: [
      "Write a real .github/copilot-instructions.md for one of their repos.",
      "Add lint rules and CI checks that catch the most common Copilot mistakes.",
      "Stand up a small MCP server that exposes internal context to Copilot.",
    ],
    whatTheyLeaveWith: [
      "A configured repo: Copilot instructions, prompt files, lint rules, and CI gates — checked in.",
      "A starter MCP server ready to extend with internal docs and APIs.",
      "A PR template with AI disclosure, ready to roll out team-wide.",
    ],
    behaviorChange: [
      "The class of AI mistakes you saw weekly stops appearing.",
      "Junior Copilot suggestions arrive already aligned to team conventions.",
      "Review time per junior PR drops; mentoring time goes up.",
    ],
  },
];

type JuniorBug = { n: number; title: string; explain: string };

const JUNIOR_CODE_LINES: Array<{ text: string; bug?: number }> = [
  { text: "def monthly_revenue(subscribers, plans):" },
  { text: "    total = 0" },
  { text: "    for sub in subscribers:", bug: 1 },
  { text: "        plan = plans.find(sub.plan_id)", bug: 2 },
  { text: "        if plan.active:", bug: 3 },
  { text: "            total += plan.monthly_price * sub.discount_factor", bug: 4 },
  { text: "    return total" },
];

const JUNIOR_BUGS: JuniorBug[] = [
  {
    n: 1,
    title: "Includes cancelled subscribers",
    explain: "`subscribers` likely contains cancelled accounts. Real monthly revenue should filter to currently-active subscribers first — or this number is inflated.",
  },
  {
    n: 2,
    title: "Hallucinated method",
    explain: "Python `list` has no `.find()`. Copilot invented it from another language. Should be a dict lookup or `next(p for p in plans if p.id == sub.plan_id)`.",
  },
  {
    n: 3,
    title: "Crashes when plan is missing",
    explain: "If line 4 returns nothing for an unknown plan_id, `plan` becomes None — and `None.active` raises AttributeError. Needs a None check.",
  },
  {
    n: 4,
    title: "Hallucinated field",
    explain: "The subscriber model has no `discount_factor`. Copilot invented a plausible-looking field name. Real discounts likely come from a separate billing service.",
  },
];

const JuniorSampleExercise = () => {
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const toggle = (n: number) =>
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(n)) next.delete(n);
      else next.add(n);
      return next;
    });

  return (
    <div className="bg-white/[0.04] border border-accent-blue/30 rounded-3xl p-7 lg:p-10">
      <div className="text-xs font-bold text-accent-blue uppercase tracking-widest font-mono mb-3">Junior Track · Module 1 · Day 1</div>
      <h3 className="text-2xl font-bold text-white mb-3 leading-tight">Spot what's wrong with this Copilot suggestion.</h3>
      <p className="text-base text-slate-300 mb-6 leading-relaxed">
        Copilot generated this function for <em>"compute monthly subscriber revenue."</em> It runs without errors — but it's wrong in four different ways. Click each numbered marker to reveal what your juniors will learn to catch.
      </p>

      <div className="bg-[#0a0d12] border border-white/10 rounded-xl overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-2 border-b border-white/10 bg-white/[0.02]">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-400/60" />
          </div>
          <span className="text-xs text-slate-400 font-mono ml-2">billing/revenue.py</span>
        </div>
        <div className="p-5 font-mono text-sm overflow-x-auto">
          {JUNIOR_CODE_LINES.map((line, i) => (
            <div key={i} className="flex items-center gap-4 min-h-[1.75rem]">
              <code className="text-slate-100 whitespace-pre flex-1">{line.text}</code>
              {line.bug && (
                <button
                  onClick={() => toggle(line.bug!)}
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all flex-shrink-0 ${
                    revealed.has(line.bug)
                      ? 'bg-accent-blue text-white'
                      : 'bg-accent-blue/15 text-accent-blue border border-accent-blue/40 hover:bg-accent-blue/30 animate-pulse'
                  }`}
                  aria-label={`Reveal issue ${line.bug}`}
                >
                  {line.bug}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 space-y-3">
        <AnimatePresence>
          {JUNIOR_BUGS.filter((b) => revealed.has(b.n)).map((bug) => (
            <motion.div
              key={bug.n}
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-accent-blue/[0.08] border border-accent-blue/30 rounded-xl p-5"
            >
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-accent-blue flex items-center justify-center text-white font-bold flex-shrink-0">
                  {bug.n}
                </div>
                <div>
                  <h4 className="font-bold text-white text-base mb-1">{bug.title}</h4>
                  <p className="text-base text-slate-200 leading-relaxed">{bug.explain}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {revealed.size === JUNIOR_BUGS.length && (
        <div className="mt-6 p-4 bg-accent-blue/10 border border-accent-blue/30 rounded-xl">
          <p className="text-sm text-slate-200 leading-relaxed">
            <span className="font-bold text-white">All four found.</span> In the workshop, juniors review a longer PR with a dozen seeded issues and a partner playing reviewer — by mid-afternoon, they can spot most of them in under five minutes.
          </p>
        </div>
      )}
    </div>
  );
};

const MENTOR_BEFORE_CODE = `// Junior prompt: "Add an endpoint for subscriber lookup"
// Copilot suggests:

app.get('/lookup', (req, res) => {
  const id = req.query.id;
  const sub = db.query("SELECT * FROM subs WHERE id=" + id);
  res.json(sub);
});`;

const MENTOR_AFTER_CODE = `// Same prompt, same Copilot.
// With a configured copilot-instructions.md, Copilot now suggests:

import { requireAuth } from '@att/middleware';
import { subscribers } from '@att/db';
import { wrapHandler } from '@att/api';

export const lookupSubscriber = wrapHandler({
  auth: requireAuth('subscriber:read'),
  handler: async (req) => subscribers.byId(req.params.id),
});`;

const MENTOR_BEFORE_NOTES = [
  "SQL injection (string concat into a raw query)",
  "Wrong table name (`subs` not `subscribers`)",
  "No authentication middleware",
  "Bypasses team's standard error handler",
];

const MENTOR_AFTER_NOTES = [
  "Uses @att/middleware (your convention)",
  "Parameterized lookup via @att/db",
  "Auth required by default at the wrapper level",
  "Standard error wrapper applied",
];

const MentorSampleExercise = () => {
  const [view, setView] = useState<'before' | 'after'>('before');
  const isAfter = view === 'after';

  return (
    <div className="bg-white/[0.04] border border-accent-indigo/30 rounded-3xl p-7 lg:p-10">
      <div className="text-xs font-bold text-accent-indigo uppercase tracking-widest font-mono mb-3">Mentor Track · Module 1 · Day 1</div>
      <h3 className="text-2xl font-bold text-white mb-3 leading-tight">The difference one config file makes.</h3>
      <p className="text-base text-slate-300 mb-6 leading-relaxed">
        Same junior. Same Copilot. Same prompt. The only difference: whether the repo has a configured <code className="text-accent-indigo font-mono text-sm bg-white/5 px-1.5 py-0.5 rounded">.github/copilot-instructions.md</code>. Toggle to compare.
      </p>

      <div className="inline-flex p-1 bg-white/5 border border-white/10 rounded-xl mb-5">
        <button
          onClick={() => setView('before')}
          className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
            !isAfter ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'
          }`}
        >
          Before configuration
        </button>
        <button
          onClick={() => setView('after')}
          className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
            isAfter
              ? 'bg-accent-indigo text-white shadow-[0_0_16px_rgba(99,102,241,0.4)]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          After configuration
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
        >
          <div className="bg-[#0a0d12] border border-white/10 rounded-xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-2 border-b border-white/10 bg-white/[0.02]">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400/60" />
              </div>
              <span className="text-xs text-slate-400 font-mono ml-2">api/subscribers.ts</span>
            </div>
            <pre className="p-5 font-mono text-sm text-slate-100 overflow-x-auto leading-relaxed">
              <code>{isAfter ? MENTOR_AFTER_CODE : MENTOR_BEFORE_CODE}</code>
            </pre>
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
            {(isAfter ? MENTOR_AFTER_NOTES : MENTOR_BEFORE_NOTES).map((note, i) => (
              <div
                key={i}
                className={`p-4 rounded-lg flex items-start gap-3 ${
                  isAfter
                    ? 'bg-accent-indigo/10 border border-accent-indigo/30'
                    : 'bg-red-500/10 border border-red-500/30'
                }`}
              >
                <span className={`font-bold flex-shrink-0 ${isAfter ? 'text-accent-indigo' : 'text-red-400'}`}>
                  {isAfter ? '✓' : '✗'}
                </span>
                <span className="text-sm text-slate-100 leading-relaxed">{note}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <p className="text-sm text-slate-400 italic mt-6 leading-relaxed">
        In the workshop, mentors write a real <code className="text-accent-indigo font-mono text-xs bg-white/5 px-1 py-0.5 rounded">copilot-instructions.md</code> for one of their own repos and verify it shapes Copilot output by day's end.
      </p>
    </div>
  );
};

type AccordionSectionKey = 'do' | 'leave' | 'change';
type TrackCardProps = { t: TrackSummary };

const TrackCard: React.FC<TrackCardProps> = ({ t }) => {
  const [openSections, setOpenSections] = useState<Set<AccordionSectionKey>>(new Set());

  const toggleSection = (key: AccordionSectionKey) =>
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const isJr = t.accent === 'blue';
  const border = isJr ? 'border-accent-blue/30' : 'border-accent-indigo/30';
  const borderHover = isJr ? 'hover:border-accent-blue/50' : 'hover:border-accent-indigo/50';
  const bgAccent = isJr ? 'bg-accent-blue' : 'bg-accent-indigo';
  const bgSoft = isJr ? 'bg-accent-blue/10' : 'bg-accent-indigo/10';
  const glow = isJr
    ? 'shadow-[0_0_20px_rgba(59,130,246,0.4)]'
    : 'shadow-[0_0_20px_rgba(99,102,241,0.4)]';
  const textAccent = isJr ? 'text-accent-blue' : 'text-accent-indigo';

  const sections: Array<{
    key: AccordionSectionKey;
    label: string;
    icon: React.ReactNode;
    items: string[];
    iconAnimateRotate?: boolean;
  }> = [
    {
      key: 'do',
      label: 'What participants will do',
      icon: <Wrench className="w-5 h-5" />,
      items: t.whatTheyDo,
      iconAnimateRotate: true,
    },
    {
      key: 'leave',
      label: 'What they leave with',
      icon: <Package className="w-5 h-5" />,
      items: t.whatTheyLeaveWith,
    },
    {
      key: 'change',
      label: 'Behavior change in week 1',
      icon: <TrendingUp className="w-5 h-5" />,
      items: t.behaviorChange,
    },
  ];

  const openCount = openSections.size;

  return (
    <div className={`bg-white/5 border ${border} backdrop-blur-md rounded-3xl ${borderHover} transition-all flex flex-col overflow-hidden`}>
      {/* Track header */}
      <div className="flex items-center gap-3 p-7 border-b border-white/10">
        <div className={`w-12 h-12 ${bgAccent} ${glow} rounded-xl flex items-center justify-center text-white font-bold`}>
          {t.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className={`text-xs font-bold ${textAccent} uppercase tracking-[0.2em] font-mono`}>{t.label}</div>
          <div className="text-white font-bold text-base leading-snug">{t.forWho}</div>
        </div>
        <div className="text-xs font-mono text-slate-400">{openCount}/3</div>
      </div>

      {/* Accordion sections */}
      <div className="flex-1">
        {sections.map((s) => {
          const isOpen = openSections.has(s.key);
          return (
            <div key={s.key} className="border-b border-white/10 last:border-b-0">
              <button
                onClick={() => toggleSection(s.key)}
                aria-expanded={isOpen}
                className="w-full flex items-center gap-4 px-7 py-5 text-left hover:bg-white/[0.02] transition-colors"
              >
                <motion.div
                  animate={{
                    scale: isOpen ? 1.05 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                    isOpen ? `${bgAccent} text-white ${glow}` : `${bgSoft} ${textAccent}`
                  }`}
                >
                  <motion.div
                    animate={s.iconAnimateRotate ? { rotate: isOpen ? 12 : 0 } : { y: isOpen ? -1 : 0 }}
                    transition={{ type: 'spring', stiffness: 250, damping: 16 }}
                  >
                    {s.icon}
                  </motion.div>
                </motion.div>
                <div className="flex-1 min-w-0">
                  <div className="text-base font-bold text-white leading-snug">{s.label}</div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    {s.items.length} {s.items.length === 1 ? 'item' : 'items'}
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex-shrink-0 ${isOpen ? textAccent : 'text-slate-400'}`}
                >
                  <ChevronDown className="w-5 h-5" />
                </motion.div>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <ul className="px-7 pb-6 pl-[5.25rem] space-y-2.5">
                      {s.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-base text-slate-100 leading-relaxed">
                          <span className={`mt-2 w-1.5 h-1.5 rounded-full ${bgAccent} flex-shrink-0`} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Tracks = () => {
  const [expanded, setExpanded] = useState<TrackKey | null>(null);

  return (
    <section id="tracks" className="py-24 px-6 relative scroll-mt-[62px]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400 font-mono mb-4">3 · The two tracks</div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">Two tracks, one shared standard.</h2>
          <p className="text-base md:text-lg text-slate-300 leading-relaxed">
            Run them in parallel or sequentially. Tap any section to expand.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {TRACK_SUMMARIES.map((t) => (
            <TrackCard key={t.id} t={t} />
          ))}
        </div>

        {/* Preview exercise picker */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-5 flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1 text-center sm:text-left">
              <div className="text-base font-bold text-white">Preview a sample exercise</div>
              <div className="text-sm text-slate-400">A 30-second look at what participants actually do.</div>
            </div>
            <div className="flex gap-2">
              {TRACK_SUMMARIES.map((t) => {
                const isJr = t.accent === 'blue';
                const isActive = expanded === t.id;
                const activeStyle = isJr
                  ? 'bg-accent-blue text-white shadow-[0_0_16px_rgba(59,130,246,0.4)]'
                  : 'bg-accent-indigo text-white shadow-[0_0_16px_rgba(99,102,241,0.4)]';
                const idleStyle = isJr
                  ? 'bg-accent-blue/10 text-accent-blue border border-accent-blue/30 hover:bg-accent-blue/20'
                  : 'bg-accent-indigo/10 text-accent-indigo border border-accent-indigo/30 hover:bg-accent-indigo/20';
                return (
                  <button
                    key={t.id}
                    onClick={() => setExpanded(isActive ? null : t.id)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${isActive ? activeStyle : idleStyle}`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Expanded exercise panel */}
        <AnimatePresence mode="wait">
          {expanded && (
            <motion.div
              key={expanded}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25 }}
              className="mt-8"
            >
              {expanded === 'junior' ? <JuniorSampleExercise /> : <MentorSampleExercise />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

type Spec = { label: string; value: string; note?: string };

const LOGISTICS: Spec[] = [
  { label: "Duration", value: "2 days total", note: "One day per track. Parallel or sequential." },
  { label: "Cohort size", value: "12–20 per track", note: "Small enough for every participant to get attention." },
  { label: "Format", value: "30% concept · 70% hands-on", note: "Real exercises in VS Code, not slide-staring." },
  { label: "Prerequisites", value: "Daily VS Code + Copilot use", note: "Plus existing AT&T GitHub access." },
  { label: "Tailoring", value: "Customized to your stack", note: "Exercises adapted to your repos in the scoping call." },
];

const Logistics = () => (
  <section id="logistics" className="py-24 px-6 relative scroll-mt-[62px]">
    <div className="max-w-5xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400 font-mono mb-4">4 · Format & logistics</div>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">What you'd actually be procuring.</h2>
        <p className="text-lg text-slate-300 leading-relaxed">
          A spec sheet you can drop into a stakeholder review. Everything's negotiable in the scoping call — these are the defaults.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {LOGISTICS.map((s) => (
          <div
            key={s.label}
            className="bg-white/[0.04] border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all"
          >
            <div className="text-xs font-bold text-accent-blue uppercase tracking-widest font-mono mb-2">{s.label}</div>
            <div className="text-xl font-bold text-white mb-1">{s.value}</div>
            {s.note && <div className="text-sm text-slate-300 leading-relaxed">{s.note}</div>}
          </div>
        ))}
      </div>
    </div>
  </section>
);


const CourseMaterials = () => {
  const materials = [
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Pre-PR Verification Checklist",
      subtitle: "PDF · Junior Track",
      description: "A printable one-pager juniors keep next to the keyboard. Read-before-accept prompts, hallucination smell tests, security smell tests, and the questions a reviewer will ask before they ask them.",
      highlight: "If you can't tick every box, the PR isn't ready.",
      link: "./course-materials/pre-pr-checklist.pdf",
      linkText: "Download PDF",
      isDownload: true
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "copilot-instructions.md Template",
      subtitle: "Markdown · Mentor Track",
      description: "A starter .github/copilot-instructions.md tuned for AT&T conventions, plus prompt files and custom chat modes you can drop into any repo to anchor Copilot to your house style.",
      highlight: "Configure once. Every junior on the repo benefits.",
      link: "./course-materials/copilot-instructions.md",
      linkText: "View Template",
      isDownload: true
    },
    {
      icon: <Github className="w-6 h-6" />,
      title: "AT&T Copilot Playbook",
      subtitle: "GitHub · Shared Repo",
      description: "The artifact both tracks contribute to: do/don't list for Copilot Chat, the PR template with AI disclosure, the lint rules for AI smells, and a starter MCP server exposing internal docs.",
      highlight: "One repo. One shared bar for AI-assisted code at AT&T.",
      link: "https://github.com/ComposioHQ/awesome-claude-skills",
      linkText: "Explore Repository",
      isDownload: false
    }
  ];

  return (
    <section id="materials" className="py-24 px-6 relative scroll-mt-[62px]">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <div className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400 font-mono mb-4">5 · Take-home artifacts</div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">What participants take back to the team.</h2>
          <p className="text-lg text-slate-300 leading-relaxed">
            Real artifacts, not slide decks. Juniors leave with a printed checklist at the desk. Mentors leave with a configured repo. Together they form the team's shared standard for AI-assisted code.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {materials.map((material, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-b from-accent-blue/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl blur-xl" />
              <div className="relative h-full bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-md hover:border-white/20 transition-all flex flex-col">
                <div className="w-14 h-14 rounded-xl bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center text-accent-blue mb-6 group-hover:scale-110 transition-transform">
                  {material.icon}
                </div>

                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2 font-mono">{material.subtitle}</div>
                <h4 className="text-xl font-bold text-white mb-3 leading-snug">{material.title}</h4>
                <p className="text-base text-slate-300 leading-relaxed mb-5 flex-grow">{material.description}</p>

                <div className="bg-accent-blue/5 border border-accent-blue/10 rounded-lg p-3 mb-6">
                  <p className="text-sm text-accent-blue leading-relaxed italic">{material.highlight}</p>
                </div>

                <a
                  href={material.link}
                  target={material.isDownload ? "_self" : "_blank"}
                  rel={material.isDownload ? undefined : "noopener noreferrer"}
                  download={material.isDownload ? true : undefined}
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-xl text-white text-sm font-bold transition-all group/btn"
                >
                  {material.isDownload ? <Download className="w-4 h-4" /> : <ExternalLink className="w-4 h-4" />}
                  {material.linkText}
                  <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md text-center max-w-3xl mx-auto">
          <p className="text-slate-300 text-base leading-relaxed">
            <span className="text-white font-semibold">Pro tip:</span> Mentors install the repo-level config before the junior cohort starts. By day one, every Copilot suggestion in the repo already knows your conventions — and juniors learn good habits faster.
          </p>
        </div>
      </div>
    </section>
  );
};

const AboutInstructor = () => {
  return (
    <section id="about" className="py-24 px-6 scroll-mt-[62px] relative overflow-hidden">
      {/* Decorative center line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
      
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-20 relative z-10">
        <div className="flex-shrink-0 flex flex-col items-center">
          <div className="w-[180px] h-[180px] md:w-[220px] md:h-[220px] rounded-full border-2 border-accent-blue/30 p-2 mb-6 shadow-[0_0_30px_rgba(59,130,246,0.1)] transition-all hover:border-accent-blue/60 group">
            <img 
              src={INSTRUCTOR_PHOTO} 
              alt="Avishay Meron" 
              className="w-full h-full object-cover rounded-full bg-slate-800 grayscale transition-all group-hover:grayscale-0" 
              referrerPolicy="no-referrer"
            />
          </div>
          <h3 className="text-2xl font-extrabold mb-1 bg-clip-text bg-gradient-to-r from-white to-slate-400 text-transparent">Avishay Meron</h3>
          <p className="text-slate-300 font-bold text-xs uppercase tracking-widest font-mono mb-6">CEO & Founder, AM Consulting</p>
          <a
            href="https://www.linkedin.com/in/avishay-meron/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-white transition-all bg-white/5 border border-white/10 px-5 py-2.5 rounded-lg uppercase tracking-widest font-mono hover:bg-white/10"
          >
            <Linkedin className="w-4 h-4 text-accent-blue" />
            LinkedIn
          </a>
        </div>

        <div className="flex-1">
          <div className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400 font-mono mb-4">Your Facilitator</div>

          <p className="text-lg text-slate-300 leading-relaxed mb-6">
            Avishay Meron has been "taming" Artificial Intelligence for over a decade, bringing rich and unique experience to the forefront of technology. As the CEO and Founder of AM Consulting, Avishay guides organizations through the adoption and implementation of AI solutions.
          </p>
          <p className="text-lg text-slate-300 leading-relaxed mb-8">
            With over 10 patents in the field of AI, he specializes in making complex AI concepts accessible to any audience, transforming technology into a practical everyday work partner.
          </p>
          <a
            href={MAILTO_LINK}
            className="inline-flex items-center gap-2 text-accent-blue hover:text-white font-bold transition-all group text-sm tracking-wide"
          >
            Request a tailored keynote <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-32 px-6 bg-transparent relative overflow-hidden border-t border-white/5">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="text-xs font-bold uppercase tracking-[0.3em] text-accent-blue font-mono mb-6">Next Step</div>

        <h2 className="text-[clamp(2.2rem,4.8vw,3.6rem)] font-extrabold leading-tight mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-slate-400">
          Book a 30-minute scoping call.
        </h2>
        <p className="text-lg md:text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
          Bring your survey findings. We'll map them to specific exercises, propose dates, and send a tailored proposal within 48 hours.
        </p>

        <div className="flex flex-col items-center gap-5">
          <a
            href={MAILTO_LINK}
            className="bg-white text-bg-deep px-10 py-5 rounded-2xl font-extrabold text-lg flex items-center gap-3 transition-all shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:shadow-[0_0_50px_rgba(255,255,255,0.25)] active:scale-95"
          >
            Book a scoping call <ArrowRight className="w-6 h-6" />
          </a>
          <p className="text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
            On the call: 10 min on your survey findings · 15 min walking your stakeholders through how the workshop maps · 5 min on dates and customization. You leave with a written proposal.
          </p>
        </div>

        <div className="mt-24 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="flex flex-col items-center gap-2">
             <span className="text-xs text-slate-400 uppercase tracking-[0.2em] font-bold font-mono">Proposal turnaround</span>
             <span className="text-slate-100 font-bold">48 hours</span>
          </div>
          <div className="flex flex-col items-center gap-2">
             <span className="text-xs text-slate-400 uppercase tracking-[0.2em] font-bold font-mono">Stack</span>
             <span className="text-slate-100 font-bold">VS Code + Copilot</span>
          </div>
          <div className="flex flex-col items-center gap-2">
             <span className="text-xs text-slate-400 uppercase tracking-[0.2em] font-bold font-mono">Format</span>
             <span className="text-slate-100 font-bold">AT&T Internal</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="px-6 py-12 relative z-10">
      <div className="max-w-7xl mx-auto pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-4">
          <img src={BRAND_LOGO} alt="AM Consulting" className="h-7 opacity-60 hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
          <div className="text-xs text-slate-400 font-bold uppercase tracking-[0.2em] font-mono">
            © 2026 AM Consulting Group 
          </div>
        </div>

        <div className="flex gap-8">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="text-xs text-slate-500 uppercase font-bold font-mono tracking-widest">Classification</span>
            <span className="text-xs text-slate-300 font-bold font-mono">AT&T INTERNAL USE ONLY</span>
          </div>
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="text-xs text-slate-500 uppercase font-bold font-mono tracking-widest">Workshop ID</span>
            <span className="text-xs text-slate-300 font-bold font-mono tracking-widest">AM_AI_PMO_26</span>
          </div>
        </div>

        <div className="flex gap-4">
          <a href={MAILTO_LINK} className="px-6 py-2.5 bg-white text-bg-deep text-xs font-black rounded-lg uppercase tracking-widest font-mono hover:scale-105 transition-all shadow-lg active:scale-95">
            Contact
          </a>
          <a href="https://www.linkedin.com/in/avishay-meron/" target="_blank" rel="noopener noreferrer" className="px-6 py-2.5 bg-white/5 border border-white/10 text-white text-xs font-bold rounded-lg uppercase tracking-widest font-mono hover:bg-white/10 transition-all">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  // Handle hash navigation after React mounts
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, []);

  return (
    <div className="font-sans bg-bg-deep text-slate-100 selection:bg-accent-blue/20 selection:text-white scroll-smooth relative">
      {/* Target Audience Banner */}
      <div className="relative z-[60] bg-white text-bg-deep py-2 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-3">
          <div className="w-1.5 h-1.5 rounded-full bg-accent-blue animate-pulse" />
          <p className="text-[11px] font-black uppercase tracking-[0.2em] font-mono whitespace-nowrap">
            Workshop Brief · For AT&T Learning & Development
          </p>
          <div className="hidden sm:block h-px w-8 bg-bg-deep/10" />
          <p className="hidden sm:block text-[10px] font-bold uppercase tracking-widest font-mono opacity-60">
            AI-Assisted Engineering · VS Code + Copilot · 2026
          </p>
        </div>
        {/* Subtle diagonal texture */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 1px, #000 1px, #000 2px)', backgroundSize: '8px 8px' }}></div>
      </div>

      {/* Global Atmospheric Elements */}
      <div className="fixed top-[-10%] right-[-10%] w-[500px] h-[500px] bg-accent-blue/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent-indigo/10 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Findings />
        <FindingsMap />
        <Tracks />
        <Logistics />
        <CourseMaterials />
        <AboutInstructor />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
