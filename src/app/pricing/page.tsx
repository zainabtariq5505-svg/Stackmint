import Link from "next/link";
import { Check } from "lucide-react";

export default function Pricing() {
  return (
    <div className="flex flex-col min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-24 text-center mx-auto">
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-8">
            TRANSPARENT <span className="text-mint-400">PRICING.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed">
            No hidden fees. No surprises. Just premium engineering for companies that value quality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32 max-w-6xl mx-auto">
          {/* Starter */}
          <div className="p-8 rounded-3xl bg-surface-950 border border-white/5 flex flex-col">
            <h3 className="text-2xl font-bold mb-2">Starter</h3>
            <p className="text-gray-400 text-sm mb-6">For small businesses and simple digital projects.</p>
            <div className="mb-8">
              <span className="text-4xl font-bold">From $3k</span>
            </div>
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex gap-3 text-sm text-gray-300"><Check className="text-mint-400 shrink-0" size={20} /> Landing Page Design</li>
              <li className="flex gap-3 text-sm text-gray-300"><Check className="text-mint-400 shrink-0" size={20} /> Next.js Development</li>
              <li className="flex gap-3 text-sm text-gray-300"><Check className="text-mint-400 shrink-0" size={20} /> Basic SEO Setup</li>
              <li className="flex gap-3 text-sm text-gray-300"><Check className="text-mint-400 shrink-0" size={20} /> 2 Weeks Timeline</li>
              <li className="flex gap-3 text-sm text-gray-300"><Check className="text-mint-400 shrink-0" size={20} /> 1 Revision Round</li>
            </ul>
            <Link href="/contact" className="w-full py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors text-center">
              Start Project
            </Link>
          </div>

          {/* Professional */}
          <div className="p-8 rounded-3xl bg-mint-950/20 border border-mint-500/30 flex flex-col relative transform md:-translate-y-4 shadow-2xl shadow-mint-900/20">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-mint-500 text-white text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full">
              Recommended
            </div>
            <h3 className="text-2xl font-bold mb-2">Professional</h3>
            <p className="text-gray-400 text-sm mb-6">For growing companies requiring a premium digital presence.</p>
            <div className="mb-8">
              <span className="text-4xl font-bold">From $10k</span>
            </div>
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex gap-3 text-sm text-gray-300"><Check className="text-mint-400 shrink-0" size={20} /> Full Custom Website (Up to 10 Pages)</li>
              <li className="flex gap-3 text-sm text-gray-300"><Check className="text-mint-400 shrink-0" size={20} /> Premium UI/UX Design</li>
              <li className="flex gap-3 text-sm text-gray-300"><Check className="text-mint-400 shrink-0" size={20} /> Advanced Animations</li>
              <li className="flex gap-3 text-sm text-gray-300"><Check className="text-mint-400 shrink-0" size={20} /> CMS Integration (Sanity/Supabase)</li>
              <li className="flex gap-3 text-sm text-gray-300"><Check className="text-mint-400 shrink-0" size={20} /> 4-6 Weeks Timeline</li>
              <li className="flex gap-3 text-sm text-gray-300"><Check className="text-mint-400 shrink-0" size={20} /> 3 Revision Rounds</li>
            </ul>
            <Link href="/contact" className="w-full py-4 bg-white text-black font-semibold rounded-xl hover:bg-gray-200 transition-colors text-center">
              Start Project
            </Link>
          </div>

          {/* Custom */}
          <div className="p-8 rounded-3xl bg-surface-950 border border-white/5 flex flex-col">
            <h3 className="text-2xl font-bold mb-2">Custom</h3>
            <p className="text-gray-400 text-sm mb-6">For complex software, SaaS, AI agents, and automations.</p>
            <div className="mb-8">
              <span className="text-4xl font-bold">Let&apos;s Talk</span>
            </div>
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex gap-3 text-sm text-gray-300"><Check className="text-mint-400 shrink-0" size={20} /> Complex Web Applications</li>
              <li className="flex gap-3 text-sm text-gray-300"><Check className="text-mint-400 shrink-0" size={20} /> AI System Integration</li>
              <li className="flex gap-3 text-sm text-gray-300"><Check className="text-mint-400 shrink-0" size={20} /> Database Architecture</li>
              <li className="flex gap-3 text-sm text-gray-300"><Check className="text-mint-400 shrink-0" size={20} /> API Development</li>
              <li className="flex gap-3 text-sm text-gray-300"><Check className="text-mint-400 shrink-0" size={20} /> Dedicated Engineering Team</li>
            </ul>
            <Link href="/contact" className="w-full py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors text-center">
              Request Custom Quote
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
