"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call to Supabase
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="flex flex-col min-h-screen pt-32 pb-20 items-center justify-center">
        <div className="bg-surface-950 border border-white/5 p-12 rounded-3xl text-center max-w-lg w-full">
          <div className="w-20 h-20 bg-mint-500/20 text-mint-400 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-3xl font-display font-bold mb-4">Request Received</h2>
          <p className="text-gray-400 mb-8">
            Thank you for reaching out. A senior partner from StackMint will review your project details and get back to you within 24 hours.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h1 className="text-5xl md:text-6xl font-display font-bold tracking-tight mb-6">
              LET&apos;S BUILD <br/> <span className="text-mint-400">SOMETHING.</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed mb-12 max-w-md">
              Whether you need a premium website, a complex SaaS platform, or an intelligent AI agent, we have the engineering firepower to deliver it.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-surface-950 border border-white/5 flex items-center justify-center flex-shrink-0">
                  <span className="font-display font-bold text-gray-400">01</span>
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg mb-1">Submit Request</h4>
                  <p className="text-gray-500 text-sm">Fill out the project details so we can understand your needs.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-surface-950 border border-white/5 flex items-center justify-center flex-shrink-0">
                  <span className="font-display font-bold text-gray-400">02</span>
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg mb-1">Discovery Call</h4>
                  <p className="text-gray-500 text-sm">We&apos;ll schedule a call to dive deep into your business goals.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-surface-950 border border-white/5 flex items-center justify-center flex-shrink-0">
                  <span className="font-display font-bold text-gray-400">03</span>
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg mb-1">Project Proposal</h4>
                  <p className="text-gray-500 text-sm">You receive a detailed technical roadmap and custom quote.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-surface-950 border border-white/5 p-8 md:p-10 rounded-3xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Full Name</label>
                  <input required type="text" className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-mint-500 transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Email Address</label>
                  <input required type="email" className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-mint-500 transition-colors" placeholder="john@company.com" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Company (Optional)</label>
                  <input type="text" className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-mint-500 transition-colors" placeholder="Your Company Ltd" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Project Type</label>
                  <select required className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-mint-500 transition-colors appearance-none">
                    <option value="">Select an option...</option>
                    <option value="Website">Premium Website</option>
                    <option value="SaaS">SaaS Development</option>
                    <option value="AI">AI Agent / Chatbot</option>
                    <option value="Discord">Discord Bot</option>
                    <option value="Automation">Business Automation</option>
                    <option value="Other">Other Custom Software</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Estimated Budget</label>
                  <select required className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-mint-500 transition-colors appearance-none">
                    <option value="">Select a range...</option>
                    <option value="<1000">Under $1,000</option>
                    <option value="1000-3000">$1,000 – $3,000</option>
                    <option value="3000-5000">$3,000 – $5,000</option>
                    <option value="5000-10000">$5,000 – $10,000</option>
                    <option value="10000+">$10,000+</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Timeline</label>
                  <select required className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-mint-500 transition-colors appearance-none">
                    <option value="">Select timeline...</option>
                    <option value="ASAP">As soon as possible</option>
                    <option value="1month">Within 1 month</option>
                    <option value="2-3months">2-3 months</option>
                    <option value="flexible">Flexible</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Project Description</label>
                <textarea required rows={4} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-mint-500 transition-colors" placeholder="Tell us about your project goals, features, and requirements..."></textarea>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full py-4 bg-white text-black font-semibold rounded-xl hover:bg-gray-200 transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? "SUBMITTING..." : "START THE CONVERSATION"}
                {!loading && <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
