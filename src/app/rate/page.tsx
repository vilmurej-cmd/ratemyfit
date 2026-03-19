"use client";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Camera, Copy, RefreshCw, X } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { getDailyCount, getScoreColor, getScoreLabel, incrementDaily, saveFit, type FitResult } from "@/lib/store";

const occasions = ["Date Night", "Job Interview", "Casual Friday", "Going Out", "First Day", "Meeting the Parents", "Gym", "Vacation"];
const loadingMsgs = ["Checking the drip...", "Analyzing the fit...", "Consulting the fashion gods...", "Verdict incoming..."];
type Phase = "upload" | "loading" | "result" | "paywall";

export default function RatePage() {
  const [phase, setPhase] = useState<Phase>("upload");
  const [image, setImage] = useState<string | null>(null);
  const [occasion, setOccasion] = useState("");
  const [result, setResult] = useState<FitResult | null>(null);
  const [loadIdx, setLoadIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; if (!f) return;
    const r = new FileReader(); r.onload = (ev) => setImage(ev.target?.result as string); r.readAsDataURL(f);
  };

  const rate = async () => {
    if (!image) return;
    if (getDailyCount() >= 3) { setPhase("paywall"); return; }
    setPhase("loading");
    let idx = 0; const iv = setInterval(() => { idx = (idx + 1) % loadingMsgs.length; setLoadIdx(idx); }, 1200);
    try {
      const res = await fetch("/api/rate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ image, occasion }) });
      const data = await res.json();
      const fit: FitResult = { id: `fit-${Date.now()}`, ...data, occasion, timestamp: new Date().toISOString() };
      saveFit(fit); incrementDaily(); setResult(fit); setPhase("result");
    } catch { setPhase("upload"); } finally { clearInterval(iv); }
  };

  const copyVibe = () => { if (!result) return; navigator.clipboard.writeText(`RATE MY FIT: ${result.score}/10 — "${result.vibe_analysis}" Style: ${result.archetype} 👗`); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  const reset = () => { setPhase("upload"); setImage(null); setResult(null); setOccasion(""); };

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <div className="flex items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm"><ArrowLeft size={16} /> Back</Link>
        <span className="text-xs text-gray-500">{3 - getDailyCount()} ratings left</span>
      </div>
      <div className="max-w-lg mx-auto px-4 pb-20">
        <AnimatePresence mode="wait">
          {phase === "upload" && (
            <motion.div key="upload" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="mt-8 space-y-6">
              <div className="text-center"><h1 className="text-2xl font-black mb-1">Show us the fit</h1><p className="text-gray-400 text-sm">Mirror selfie recommended. We judge everything.</p></div>
              {!image ? (
                <button onClick={() => fileRef.current?.click()} className="w-full glass rounded-2xl p-12 flex flex-col items-center gap-4 hover:border-[#EC489930] transition-all group">
                  <Camera size={32} style={{ color: "#EC4899" }} className="group-hover:scale-110 transition-transform" />
                  <p className="text-sm">Tap to upload your outfit</p>
                </button>
              ) : (
                <div className="space-y-4">
                  <div className="relative rounded-2xl overflow-hidden border border-[#2A2A2A]">
                    <img src={image} alt="Outfit" className="w-full max-h-[400px] object-contain bg-[#111]" />
                    <button onClick={() => setImage(null)} className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 flex items-center justify-center"><X size={14} /></button>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-2">Occasion (optional)</p>
                    <div className="flex flex-wrap gap-2">{occasions.map((o) => (
                      <button key={o} onClick={() => setOccasion(occasion === o ? "" : o)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${occasion === o ? "pink-gradient text-white" : "glass text-gray-400"}`}>{o}</button>
                    ))}</div>
                  </div>
                  <button onClick={rate} className="w-full py-3.5 rounded-xl pink-gradient text-white font-bold text-lg">👗 Rate My Fit</button>
                </div>
              )}
              <input ref={fileRef} type="file" accept="image/*" onChange={handleUpload} className="hidden" />
            </motion.div>
          )}

          {phase === "loading" && (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
              <motion.div className="text-5xl" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 0.8, repeat: Infinity }}>👗</motion.div>
              <AnimatePresence mode="wait"><motion.p key={loadIdx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-gray-400">{loadingMsgs[loadIdx]}</motion.p></AnimatePresence>
            </motion.div>
          )}

          {phase === "result" && result && (
            <motion.div key="result" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 space-y-5">
              <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring" }} className="text-center">
                <div className="text-7xl font-black mb-2" style={{ color: getScoreColor(result.score) }}>{result.score}<span className="text-2xl text-gray-500">/10</span></div>
                <p className="text-sm font-bold uppercase tracking-wider" style={{ color: getScoreColor(result.score) }}>{result.label || getScoreLabel(result.score)}</p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-center">
                <span className="px-4 py-2 rounded-full text-sm font-bold" style={{ backgroundColor: "rgba(236,72,153,0.15)", color: "#EC4899", fontFamily: "'Playfair Display',serif" }}>{result.archetype}</span>
                <p className="text-xs text-gray-500 mt-2 italic">{result.archetype_description}</p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass rounded-2xl p-5 text-center">
                <p className="text-xs text-gray-400 uppercase tracking-widest mb-2">Vibe Analysis</p>
                <p className="text-lg font-bold italic" style={{ color: "#EC4899" }}>&ldquo;{result.vibe_analysis}&rdquo;</p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="space-y-3">
                <div className="glass rounded-xl p-4">
                  <p className="text-xs uppercase tracking-wider text-[#22C55E] mb-2">What&apos;s Working 🔥</p>
                  {result.working?.map((w, i) => <p key={i} className="text-sm text-gray-300 mb-1">• {w}</p>)}
                </div>
                <div className="glass rounded-xl p-4">
                  <p className="text-xs uppercase tracking-wider text-[#EF4444] mb-2">What&apos;s Not 😬</p>
                  {result.not_working?.map((w, i) => <p key={i} className="text-sm text-gray-300 mb-1">• {w}</p>)}
                </div>
                <div className="glass rounded-xl p-4">
                  <p className="text-xs uppercase tracking-wider text-[#F59E0B] mb-2">The One Change ✨</p>
                  <p className="text-sm text-gray-300">{result.one_change}</p>
                </div>
              </motion.div>

              <div className="glass rounded-xl p-4"><p className="text-sm text-gray-300 leading-relaxed">{result.overall}</p></div>

              <div className="grid grid-cols-2 gap-3">
                <button onClick={copyVibe} className="glass rounded-xl py-3 text-sm font-medium flex items-center justify-center gap-1.5">{copied ? "Copied!" : <><Copy size={14} /> Copy Vibe</>}</button>
                <button onClick={reset} className="pink-gradient rounded-xl py-3 text-sm font-bold text-white flex items-center justify-center gap-1.5"><RefreshCw size={14} /> Rate Another</button>
              </div>
            </motion.div>
          )}

          {phase === "paywall" && (
            <motion.div key="paywall" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-6">
              <span className="text-5xl">👗</span><h2 className="text-2xl font-black">Daily limit reached</h2>
              <p className="text-gray-400 max-w-xs">3 free ratings per day. Come back tomorrow.</p>
              <div className="glass rounded-xl p-6 w-full max-w-xs"><p className="font-bold mb-1">Go Pro — $2.99/mo</p><button className="w-full py-2.5 rounded-lg pink-gradient text-white font-bold text-sm opacity-60 cursor-not-allowed mt-3">Coming Soon</button></div>
              <Link href="/" className="text-sm text-gray-500 hover:text-white">← Home</Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
