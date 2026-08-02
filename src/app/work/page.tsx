import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Work() {
  const projects = [
    {
      title: "Fintech Dashboard",
      category: "SaaS Development",
      desc: "A premium dashboard for a modern fintech company, featuring real-time data visualization and complex state management.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2000"
    },
    {
      title: "Nexus AI Platform",
      category: "AI Agents",
      desc: "An enterprise AI platform that connects directly to company data to automate customer support workflows.",
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=2000"
    },
    {
      title: "Aura E-Commerce",
      category: "Web Development",
      desc: "A high-conversion headless e-commerce store built for a luxury fashion brand with Next.js and Shopify.",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2000"
    },
    {
      title: "Vault Discord Bot",
      category: "Discord Bots",
      desc: "A comprehensive community management and moderation bot handling over 50,000 active users.",
      image: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?auto=format&fit=crop&q=80&w=2000"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-24">
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-8">
            FEATURED <span className="text-mint-400">WORK.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed">
            A selection of our recent projects. We build digital products that combine stunning aesthetics with robust engineering.
          </p>
        </div>

        <div className="space-y-32 mb-32">
          {projects.map((project, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative h-[400px] md:h-[600px] w-full rounded-3xl overflow-hidden mb-8">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                {/* Note: In a real app, next/image would be used. Using img for prototype simplicity */}
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <p className="text-mint-400 text-sm font-semibold tracking-wider uppercase mb-2">{project.category}</p>
                  <h3 className="text-3xl font-display font-bold">{project.title}</h3>
                </div>
                <div className="max-w-xl">
                  <p className="text-gray-400 mb-6">{project.desc}</p>
                  <Link 
                    href="/contact"
                    className="inline-flex items-center gap-2 text-white font-medium hover:text-mint-400 transition-colors"
                  >
                    View Case Study <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
