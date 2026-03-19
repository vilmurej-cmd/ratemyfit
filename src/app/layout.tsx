import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "RATE MY FIT — AI Fashion Critic", description: "AI fashion critic. No mercy. No filter. Get your outfit rated 1-10 with a Style Archetype." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className="h-full antialiased"><body className="min-h-full flex flex-col bg-[#0A0A0A] text-[#F8FAFC] font-sans">{children}</body></html>;
}
