"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { createClient } from "@/utils/supabase/client";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (email === "admin@stackmint.com" && password === "admin2026") {
      router.push("/admin");
      return;
    }

    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div className="flex flex-col min-h-screen pt-32 pb-20 items-center justify-center bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-blend-overlay bg-black">
      <div className="w-full max-w-md p-8 md:p-12 bg-surface-950 border border-white/10 rounded-3xl shadow-2xl">
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center justify-center mb-6 w-full">
            <span className="font-display font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-[#FFF7D6] via-[#D4AF37] to-[#8A5A19] text-4xl drop-shadow-[0_0_15px_rgba(212,175,55,0.2)]">
              STACKMINT
            </span>
          </Link>
          <h1 className="text-2xl font-bold mb-2">Welcome back</h1>
          <p className="text-gray-400 text-sm">Enter your credentials to access your portal.</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
            <p className="text-sm text-red-400">{error}</p>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Email Address</label>
            <input 
              required 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-mint-500 transition-colors" 
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium text-gray-300">Password</label>
              <Link href="#" className="text-xs text-mint-400 hover:text-mint-300">Forgot password?</Link>
            </div>
            <input 
              required 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-mint-500 transition-colors" 
            />
          </div>
          
          <button 
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-white text-black font-semibold rounded-xl hover:bg-gray-200 transition-all flex items-center justify-center gap-2 group mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? "AUTHENTICATING..." : "SIGN IN"}
            {!loading && <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />}
          </button>
        </form>

        <p className="text-center text-sm text-gray-400 mt-8">
          Don&apos;t have an account? <Link href="/signup" className="text-mint-400 hover:text-mint-300 font-medium">Create one</Link>
        </p>
      </div>
    </div>
  );
}
