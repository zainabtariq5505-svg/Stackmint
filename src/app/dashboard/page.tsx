import Link from "next/link";
import { Briefcase, Clock, CheckCircle2, FileText, ChevronRight, MessageSquare, Plus, ExternalLink } from "lucide-react";

export default function ClientDashboard() {
  const projects = [
    { name: "SaaS Dashboard Redesign", status: "In Progress", progress: 65, updated: "2 hours ago" },
    { name: "Corporate Landing Page", status: "Completed", progress: 100, updated: "2 weeks ago" },
  ];

  const inquiries = [
    { id: "INQ-492", type: "AI Agent Implementation", date: "Oct 12, 2026", status: "Proposal Sent" }
  ];

  const products = [
    { name: "Aether UI Toolkit", date: "Sep 28, 2026", access: "Download" }
  ];

  return (
    <div className="flex flex-col min-h-screen pt-24 pb-20 bg-black">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-display font-bold mb-2">Welcome back, John.</h1>
            <p className="text-gray-400 text-lg">Here&apos;s what&apos;s happening with your StackMint projects.</p>
          </div>
          <Link href="/contact" className="px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-all flex items-center gap-2">
            <Plus size={18} /> New Request
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content (Active Projects) */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-surface-950 border border-white/10 rounded-3xl p-8">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold flex items-center gap-2"><Briefcase className="text-mint-400" /> Active Projects</h3>
              </div>
              
              <div className="space-y-6">
                {projects.map((project, i) => (
                  <div key={i} className="p-6 bg-black border border-white/10 rounded-2xl hover:border-white/20 transition-all">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h4 className="font-bold text-lg mb-1">{project.name}</h4>
                        <p className="text-xs text-gray-500 flex items-center gap-1"><Clock size={12} /> Last updated {project.updated}</p>
                      </div>
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        project.status === 'Completed' ? 'bg-mint-500/20 text-mint-400' : 'bg-white/10 text-white'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    
                    <div className="mb-2 flex justify-between text-xs text-gray-400">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${project.status === 'Completed' ? 'bg-mint-400' : 'bg-white'}`} 
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-surface-950 border border-white/10 rounded-3xl p-8">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold flex items-center gap-2"><MessageSquare className="text-mint-400" /> Recent Inquiries</h3>
              </div>
              
              <div className="divide-y divide-white/5">
                {inquiries.map((inq, i) => (
                  <div key={i} className="py-4 flex justify-between items-center group cursor-pointer">
                    <div>
                      <p className="font-medium text-white mb-1 group-hover:text-mint-400 transition-colors">{inq.type}</p>
                      <p className="text-xs text-gray-500">{inq.id} • Submitted {inq.date}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-semibold bg-mint-500/10 text-mint-400 px-3 py-1 rounded-full">{inq.status}</span>
                      <ChevronRight size={16} className="text-gray-500 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Action Card */}
            <div className="bg-gradient-to-br from-mint-950 to-surface-950 border border-mint-500/20 rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <CheckCircle2 size={80} />
              </div>
              <h3 className="font-bold text-lg mb-2 relative z-10">Need technical support?</h3>
              <p className="text-sm text-gray-400 mb-6 relative z-10">Open a ticket with our engineering team for existing projects.</p>
              <button className="w-full py-3 bg-white/10 hover:bg-white/20 text-white font-medium rounded-xl transition-colors relative z-10">
                Open Support Ticket
              </button>
            </div>

            {/* Purchased Products */}
            <div className="bg-surface-950 border border-white/10 rounded-3xl p-8">
              <h3 className="text-lg font-bold flex items-center gap-2 mb-6"><FileText className="text-mint-400" size={20} /> My Products</h3>
              <div className="space-y-4">
                {products.map((prod, i) => (
                  <div key={i} className="p-4 bg-black border border-white/10 rounded-xl flex justify-between items-center group">
                    <div>
                      <p className="font-medium text-sm text-white mb-1">{prod.name}</p>
                      <p className="text-xs text-gray-500">{prod.date}</p>
                    </div>
                    <button className="text-gray-400 hover:text-white transition-colors">
                      <ExternalLink size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Billing Overview */}
            <div className="bg-surface-950 border border-white/10 rounded-3xl p-8">
              <h3 className="text-lg font-bold mb-6">Billing & Invoices</h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-center p-3 hover:bg-white/5 rounded-lg transition-colors cursor-pointer">
                  <div>
                    <p className="text-sm text-white">INV-2026-089</p>
                    <p className="text-xs text-gray-500">Oct 1, 2026</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold">$2,500.00</p>
                    <p className="text-xs text-mint-400">Paid</p>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 hover:bg-white/5 rounded-lg transition-colors cursor-pointer">
                  <div>
                    <p className="text-sm text-white">INV-2026-042</p>
                    <p className="text-xs text-gray-500">Sep 15, 2026</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold">$79.00</p>
                    <p className="text-xs text-mint-400">Paid</p>
                  </div>
                </div>
              </div>
              <Link href="#" className="text-sm text-mint-400 hover:text-mint-300 font-medium">View all invoices &rarr;</Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
