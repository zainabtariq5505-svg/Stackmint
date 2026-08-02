import Image from "next/image";
import { ShoppingCart } from "lucide-react";

export default function Products() {
  const products = [
    {
      title: "SaaS Starter Kit Pro",
      category: "Boilerplate",
      desc: "The ultimate Next.js + Supabase starter kit for building SaaS applications. Includes authentication, billing, and admin dashboard.",
      price: "$149",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Aether UI Toolkit",
      category: "Design System",
      desc: "A premium Figma UI kit and Tailwind CSS component library for modern, dark-themed applications.",
      price: "$79",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Discord Support Bot Setup",
      category: "Bot Script",
      desc: "A ready-to-deploy advanced Discord support ticketing bot built with Node.js and discord.js.",
      price: "$49",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-24">
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-8">
            DIGITAL <span className="text-mint-400">PRODUCTS.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed">
            Ready-made digital products, templates, and tools engineered by StackMint to accelerate your workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {products.map((product, i) => (
            <div key={i} className="group rounded-3xl bg-surface-950 border border-white/5 overflow-hidden flex flex-col hover:border-white/20 transition-all">
              <div className="h-64 w-full overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.title}
                  width={800}
                  height={512}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-mint-400 text-xs font-semibold tracking-wider uppercase mb-1">{product.category}</p>
                    <h3 className="text-xl font-bold text-white">{product.title}</h3>
                  </div>
                  <span className="text-xl font-bold bg-white/10 px-3 py-1 rounded-lg">{product.price}</span>
                </div>
                <p className="text-gray-400 leading-relaxed mb-8 flex-grow text-sm">{product.desc}</p>
                
                <div className="flex gap-4">
                  <button className="flex-1 py-3 bg-white text-black font-semibold rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                    <ShoppingCart size={18} /> Buy Now
                  </button>
                  <button className="flex-1 py-3 bg-transparent text-white border border-white/20 font-semibold rounded-xl hover:bg-white/5 transition-colors">
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
