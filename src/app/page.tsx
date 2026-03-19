"use client";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
const samples = [
  { score: 9, archetype: "Corporate Rebel", vibe: "This says 'I have a 401k AND a tattoo.'", color: "#EC4899" },
  { score: 5, archetype: "Coastal Grandma", vibe: "You look like you're about to offer someone homemade lemonade.", color: "#F59E0B" },
  { score: 8, archetype: "Main Character Energy", vibe: "Everyone else is an extra in YOUR movie.", color: "#EC4899" },
  { score: 3, archetype: "CEO of Errands", vibe: "Target run chic. Bold. Relatable. Unfashionable.", color: "#EF4444" },
];
export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
        <div className="absolute inset-0"><div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full blur-[120px]" style={{ backgroundColor: "rgba(236,72,153,0.06)" }} /></div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 text-center max-w-lg">
          <motion.div className="text-6xl mb-6 inline-block" animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 3, repeat: Infinity }}>👗</motion.div>
          <h1 className="text-5xl sm:text-7xl font-black tracking-tight mb-4">RATE MY <span className="pink-text">FIT</span></h1>
          <p className="text-xl text-gray-400 mb-10">AI fashion critic. No mercy. No filter.</p>
          <Link href="/rate" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl pink-gradient text-white font-bold text-lg hover:opacity-90 transition-all group">
            Rate My Outfit <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </section>
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-black text-center mb-10">Recent <span className="pink-text">Verdicts</span></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {samples.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ backgroundColor: `${s.color}20`, color: s.color }}>{s.archetype}</span>
                  <span className="text-2xl font-black" style={{ color: s.color }}>{s.score}/10</span>
                </div>
                <p className="text-sm text-gray-400 italic">&ldquo;{s.vibe}&rdquo;</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 px-4 text-center">
        <h2 className="text-3xl font-black mb-4">Your friends always say you look great.</h2>
        <p className="text-gray-400 mb-8">We won&apos;t. 3 free ratings per day.</p>
        <Link href="/rate" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl pink-gradient text-white font-bold text-lg hover:opacity-90 transition-all"><Sparkles size={20} /> Get Rated</Link>
      </section>
      <footer className="border-t border-[#2A2A2A] py-8 px-4 text-center">
        <p className="text-xs text-gray-500">A <a href="https://vilmureventures.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#EC4899] transition-colors">Vilmure Ventures</a> App</p>
        <div className="flex items-center justify-center gap-4 mt-3">
          <Link href="/closet" className="text-xs text-gray-500 hover:text-white transition-colors">My Closet</Link>
          <Link href="/about" className="text-xs text-gray-500 hover:text-white transition-colors">About</Link>
        </div>
      </footer>
    </div>
  );
}
