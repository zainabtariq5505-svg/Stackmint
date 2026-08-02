import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function About() {
  return (
    <div className="flex flex-col min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-4xl mb-24">
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-8">
            BUILT WITH <span className="text-mint-400">INTENT.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed">
            StackMint does not build generic websites or copy templates. Every product we engineer is designed around business goals, user experience, performance, and scalability.
          </p>
        </div>

        {/* Philosophy Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32">
          <div>
            <h2 className="text-3xl font-display font-bold mb-6">Our Philosophy</h2>
            <p className="text-gray-400 leading-relaxed mb-4">
              We believe that technology should be an asset, not a liability. In a world full of generic themes and AI-generated noise, we stand for digital craftsmanship.
            </p>
            <p className="text-gray-400 leading-relaxed">
              When you hire StackMint, you are not just hiring developers. You are partnering with product strategists, UI/UX experts, and senior engineers who understand how to build software that scales and performs.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-surface-950 border border-white/5 p-6 rounded-2xl">
              <h4 className="text-white font-bold mb-2">Design</h4>
              <p className="text-sm text-gray-500">Premium aesthetics focused on user conversion.</p>
            </div>
            <div className="bg-surface-950 border border-white/5 p-6 rounded-2xl">
              <h4 className="text-white font-bold mb-2">Engineering</h4>
              <p className="text-sm text-gray-500">Modern tech stacks built for speed and scale.</p>
            </div>
            <div className="bg-surface-950 border border-white/5 p-6 rounded-2xl">
              <h4 className="text-white font-bold mb-2">AI Systems</h4>
              <p className="text-sm text-gray-500">Intelligent automation for business operations.</p>
            </div>
            <div className="bg-surface-950 border border-white/5 p-6 rounded-2xl">
              <h4 className="text-white font-bold mb-2">Performance</h4>
              <p className="text-sm text-gray-500">Optimized for Core Web Vitals and SEO.</p>
            </div>
          </div>
        </div>

        {/* Process Timeline */}
        <div className="mb-32">
          <h2 className="text-3xl font-display font-bold mb-12">Our Process</h2>
          <div className="space-y-6">
            {[
              { num: "01", title: "Discover", desc: "Understanding your business goals, target audience, and technical requirements." },
              { num: "02", title: "Strategize", desc: "Formulating a comprehensive digital roadmap and architecture plan." },
              { num: "03", title: "Design", desc: "Creating premium UI/UX designs that wow users and drive action." },
              { num: "04", title: "Build", desc: "Developing scalable, performant code using modern frameworks." },
              { num: "05", title: "Launch", desc: "Rigorous testing followed by a seamless deployment to production." },
              { num: "06", title: "Scale", desc: "Ongoing support, iterations, and scaling your infrastructure as you grow." },
            ].map((step) => (
              <div key={step.num} className="flex gap-6 items-start group">
                <div className="text-2xl font-display font-bold text-mint-500/50 group-hover:text-mint-400 transition-colors">
                  {step.num}
                </div>
                <div className="pb-6 border-b border-white/10 flex-grow">
                  <h3 className="text-xl font-bold mb-2 text-white">{step.title}</h3>
                  <p className="text-gray-400">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-surface-950 border border-white/10 p-12 rounded-3xl text-center">
          <h2 className="text-3xl font-display font-bold mb-4">Ready to elevate your digital presence?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Partner with StackMint to build software that sets you apart from the competition.
          </p>
          <Link 
            href="/contact"
            className="inline-flex px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-all items-center justify-center gap-2 group"
          >
            Start a Project
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </Link>
        </div>

      </div>
    </div>
  );
}
