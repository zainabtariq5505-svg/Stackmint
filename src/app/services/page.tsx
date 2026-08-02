import Link from "next/link";
import { ArrowRight, Globe, Code2, Cpu, MessageSquare, Zap } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Website Development",
      slug: "website-development",
      desc: "High-conversion, stunning digital experiences designed to position your brand as an industry leader. We build with Next.js, Framer Motion, and modern UI paradigms.",
      icon: <Globe className="w-12 h-12 mb-6 text-mint-400" />
    },
    {
      title: "SaaS Development",
      slug: "saas-development",
      desc: "Scalable web applications and SaaS platforms engineered with modern architectures. We handle everything from the frontend UI to the backend databases.",
      icon: <Code2 className="w-12 h-12 mb-6 text-mint-400" />
    },
    {
      title: "AI Agents",
      slug: "ai-agents",
      desc: "Intelligent autonomous systems and conversational AI to automate your workflows. Built with cutting-edge LLMs and custom RAG implementations.",
      icon: <Cpu className="w-12 h-12 mb-6 text-mint-400" />
    },
    {
      title: "Discord Bots",
      slug: "discord-bots",
      desc: "Custom moderation, economy, and utility bots for premium community management. Tailored strictly to your brand's specific needs.",
      icon: <MessageSquare className="w-12 h-12 mb-6 text-mint-400" />
    },
    {
      title: "Business Automation",
      slug: "automation",
      desc: "Connecting tools and APIs to remove repetitive work and improve operations. We build seamless integrations that save you hundreds of hours.",
      icon: <Zap className="w-12 h-12 mb-6 text-mint-400" />
    }
  ];

  return (
    <div className="flex flex-col min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-24">
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-8">
            OUR <span className="text-mint-400">SERVICES.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed">
            We provide end-to-end engineering and design across the modern technology stack. From landing pages to complex AI systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {services.map((service, i) => (
            <div key={i} className="group block p-10 rounded-3xl bg-surface-950 border border-white/5 hover:border-white/20 transition-all flex flex-col h-full">
              {service.icon}
              <h3 className="text-2xl font-semibold mb-4 group-hover:text-mint-300 transition-colors">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed mb-8 flex-grow">{service.desc}</p>
              <Link 
                href={`/services/${service.slug}`}
                className="inline-flex items-center gap-2 text-white font-medium hover:text-mint-400 transition-colors mt-auto"
              >
                Explore Service <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
