import Link from "next/link";
import { ArrowRight, ChevronRight, Code2, Cpu, Globe, MessageSquare, Zap } from "lucide-react";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        
        {/* Glowing orb effect */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-mint-500/10 rounded-full blur-[120px] opacity-50 mix-blend-screen pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8">
              <span className="w-2 h-2 rounded-full bg-mint-400 animate-pulse"></span>
              <span className="text-sm font-medium text-gray-300">Premium Digital Product Studio</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-8 leading-tight">
              WE BUILD DIGITAL PRODUCTS THAT <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint-300 to-mint-600">MEAN BUSINESS.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
              Software, websites & AI built to move your business forward. We engineer premium digital experiences for companies that demand excellence.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-all flex items-center justify-center gap-2 group"
              >
                Start a Project
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link 
                href="/work"
                className="w-full sm:w-auto px-8 py-4 bg-transparent text-white border border-white/20 font-semibold rounded-full hover:bg-white/5 transition-all flex items-center justify-center"
              >
                Explore Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust / Social Proof */}
      <section className="py-24 border-y border-white/5 bg-surface-975 relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <div className="text-center">
              <h3 className="text-4xl md:text-5xl font-display font-bold mb-2">
                <AnimatedCounter value={50} suffix="+" />
              </h3>
              <p className="text-gray-400 text-sm uppercase tracking-wider">Digital Products</p>
            </div>
            <div className="text-center">
              <h3 className="text-4xl md:text-5xl font-display font-bold mb-2">
                <AnimatedCounter value={100} suffix="+" />
              </h3>
              <p className="text-gray-400 text-sm uppercase tracking-wider">Websites Launched</p>
            </div>
            <div className="text-center">
              <h3 className="text-4xl md:text-5xl font-display font-bold mb-2">
                <AnimatedCounter value={30} suffix="+" />
              </h3>
              <p className="text-gray-400 text-sm uppercase tracking-wider">AI Systems Built</p>
            </div>
            <div className="text-center">
              <h3 className="text-4xl md:text-5xl font-display font-bold mb-2">
                <AnimatedCounter value={50} suffix="+" />
              </h3>
              <p className="text-gray-400 text-sm uppercase tracking-wider">Automations</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Capabilities</h2>
              <p className="text-xl text-gray-400">We provide end-to-end engineering and design across the modern technology stack.</p>
            </div>
            <Link href="/services" className="flex items-center gap-2 text-white hover:text-mint-400 transition-colors">
              View all services <ChevronRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Premium Websites",
                desc: "High-conversion, stunning digital experiences designed to position your brand as an industry leader.",
                icon: <Globe className="w-8 h-8 mb-6 text-mint-400" />,
                href: "/services/website-development"
              },
              {
                title: "Custom Software & SaaS",
                desc: "Scalable web applications and SaaS platforms engineered with modern architectures.",
                icon: <Code2 className="w-8 h-8 mb-6 text-mint-400" />,
                href: "/services/saas-development"
              },
              {
                title: "AI Agents & Chatbots",
                desc: "Intelligent autonomous systems and conversational AI to automate your workflows.",
                icon: <Cpu className="w-8 h-8 mb-6 text-mint-400" />,
                href: "/services/ai-agents"
              },
              {
                title: "Discord Bots",
                desc: "Custom moderation, economy, and utility bots for premium community management.",
                icon: <MessageSquare className="w-8 h-8 mb-6 text-mint-400" />,
                href: "/services/discord-bots"
              },
              {
                title: "Business Automation",
                desc: "Connecting tools and APIs to remove repetitive work and improve operations.",
                icon: <Zap className="w-8 h-8 mb-6 text-mint-400" />,
                href: "/services/automation"
              },
            ].map((service, i) => (
              <Link 
                key={i}
                href={service.href} 
                className="group block p-8 rounded-2xl bg-surface-950 border border-white/5 hover:border-white/20 transition-all hover:-translate-y-1"
              >
                {service.icon}
                <h3 className="text-xl font-semibold mb-3 group-hover:text-mint-300 transition-colors">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">{service.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 relative overflow-hidden bg-mint-950">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-8">
            YOUR NEXT BIG IDEA <br/> DESERVES BETTER SOFTWARE.
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Tell us what you&apos;re building. We&apos;ll help you turn it into something people want to use.
          </p>
          <Link 
            href="/contact"
            className="inline-flex px-10 py-5 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-all items-center justify-center gap-2 group text-lg"
          >
            START A PROJECT
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={24} />
          </Link>
        </div>
      </section>
    </div>
  );
}
