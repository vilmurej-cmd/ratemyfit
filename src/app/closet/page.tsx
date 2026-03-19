"use client";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getCloset, getScoreColor, type FitResult } from "@/lib/store";

export default function ClosetPage() {
  const [closet, setCloset] = useState<FitResult[]>([]);
  useEffect(() => { setCloset(getCloset()); }, []);
  const avg = closet.length > 0 ? (closet.reduce((a, b) => a + b.score, 0) / closet.length).toFixed(1) : "—";
  const archetypes = [...new Set(closet.map((f) => f.archetype))];

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <div className="max-w-lg mx-auto px-4 py-6">
        <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm mb-6"><ArrowLeft size={16} /> Back</Link>
        <h1 className="text-2xl font-black mb-6">My Closet</h1>
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="glass rounded-xl p-4 text-center"><p className="text-2xl font-black" style={{ color: "#EC4899" }}>{avg}</p><p className="text-[10px] text-gray-500 uppercase">Avg Score</p></div>
          <div className="glass rounded-xl p-4 text-center"><p className="text-2xl font-black" style={{ color: "#EC4899" }}>{closet.length}</p><p className="text-[10px] text-gray-500 uppercase">Fits Rated</p></div>
        </div>
        {archetypes.length > 0 && <div className="flex flex-wrap gap-1.5 mb-6">{archetypes.map((a) => <span key={a} className="px-2 py-1 rounded-full text-[10px] font-medium" style={{ backgroundColor: "rgba(236,72,153,0.1)", color: "#EC4899" }}>{a}</span>)}</div>}
        {closet.length === 0 ? (
          <div className="text-center py-20"><Sparkles size={32} className="text-gray-600 mx-auto mb-3" /><p className="text-gray-500">No fits rated yet.</p><Link href="/rate" className="text-sm mt-2 inline-block" style={{ color: "#EC4899" }}>Rate your first →</Link></div>
        ) : (
          <div className="space-y-3">{closet.map((f, i) => (
            <motion.div key={f.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }} className="glass rounded-xl p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(236,72,153,0.1)", color: "#EC4899" }}>{f.archetype}</span>
                <span className="text-xl font-black" style={{ color: getScoreColor(f.score) }}>{f.score}/10</span>
              </div>
              <p className="text-xs text-gray-400 italic truncate">&ldquo;{f.vibe_analysis}&rdquo;</p>
              <p className="text-[10px] text-gray-600 mt-1">{new Date(f.timestamp).toLocaleDateString()}{f.occasion ? ` · ${f.occasion}` : ""}</p>
            </motion.div>
          ))}</div>
        )}
      </div>
    </div>
  );
}
