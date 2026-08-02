import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Signup() {
  return (
    <div className="flex flex-col min-h-screen pt-32 pb-20 items-center justify-center bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-blend-overlay bg-black">
      <div className="w-full max-w-md p-8 md:p-12 bg-surface-950 border border-white/10 rounded-3xl shadow-2xl">
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center justify-center mb-6 w-full">
            <span className="font-display font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-[#FFF7D6] via-[#D4AF37] to-[#8A5A19] text-4xl drop-shadow-[0_0_15px_rgba(212,175,55,0.2)]">
              STACKMINT
            </span>
          </Link>
          <h1 className="text-2xl font-bold mb-2">Create an account</h1>
          <p className="text-gray-400 text-sm">Start managing your premium digital projects.</p>
        </div>

        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Full Name</label>
            <input required type="text" className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-mint-500 transition-colors" placeholder="John Doe" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Email Address</label>
            <input required type="email" className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-mint-500 transition-colors" placeholder="you@company.com" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Password</label>
            <input required type="password" className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-mint-500 transition-colors" placeholder="••••••••" />
          </div>
          
          <Link href="/dashboard" className="w-full py-4 bg-white text-black font-semibold rounded-xl hover:bg-gray-200 transition-all flex items-center justify-center gap-2 group mt-4 block text-center">
            CREATE ACCOUNT
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </Link>
        </form>

        <p className="text-center text-sm text-gray-400 mt-8">
          Already have an account? <Link href="/login" className="text-mint-400 hover:text-mint-300 font-medium">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
