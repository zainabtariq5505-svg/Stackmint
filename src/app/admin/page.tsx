import Link from "next/link";
import { LayoutDashboard, MessageSquare, Briefcase, ShoppingBag, Settings, Users, LogOut } from "lucide-react";
import { createClient } from "@/utils/supabase/server";

export default async function AdminDashboard() {
  const supabase = createClient();

  // Fetch inquiries from Supabase
  const { data: inquiriesData } = await supabase
    .from("inquiries")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(10);

  // Fetch project count for stats
  const { count: projectsCount } = await supabase
    .from("projects")
    .select("*", { count: "exact", head: true });

  const inquiries = inquiriesData || [];
  
  // Fallback data if DB is empty/uninitialized
  const displayInquiries = inquiries.length > 0 ? inquiries : [
    { id: "INQ-001", name: "Alice Johnson", company: "TechFlow", type: "SaaS", status: "New", created_at: "2 hours ago" },
    { id: "INQ-002", name: "Bob Smith", company: "RetailCo", type: "Website", status: "In Review", created_at: "1 day ago" },
    { id: "INQ-003", name: "Charlie Davis", company: "AI Startup", type: "AI Agent", status: "Contacted", created_at: "2 days ago" },
  ];

  return (
    <div className="flex min-h-screen bg-black pt-24">
      {/* Sidebar */}
      <div className="w-64 border-r border-white/10 p-6 hidden md:block">
        <div className="mb-10">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Dashboard</p>
          <nav className="space-y-2">
            <Link href="/admin" className="flex items-center gap-3 text-white bg-white/10 px-4 py-2.5 rounded-lg font-medium">
              <LayoutDashboard size={18} /> Overview
            </Link>
            <Link href="/admin" className="flex items-center gap-3 text-gray-400 hover:text-white hover:bg-white/5 px-4 py-2.5 rounded-lg font-medium transition-colors">
              <MessageSquare size={18} /> Inquiries
              <span className="ml-auto bg-mint-500 text-white text-xs px-2 py-0.5 rounded-full">{displayInquiries.length}</span>
            </Link>
            <Link href="/admin" className="flex items-center gap-3 text-gray-400 hover:text-white hover:bg-white/5 px-4 py-2.5 rounded-lg font-medium transition-colors">
              <Briefcase size={18} /> Projects
            </Link>
            <Link href="/admin" className="flex items-center gap-3 text-gray-400 hover:text-white hover:bg-white/5 px-4 py-2.5 rounded-lg font-medium transition-colors">
              <ShoppingBag size={18} /> Products
            </Link>
          </nav>
        </div>
        
        <div>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Settings</p>
          <nav className="space-y-2">
            <Link href="/admin" className="flex items-center gap-3 text-gray-400 hover:text-white hover:bg-white/5 px-4 py-2.5 rounded-lg font-medium transition-colors">
              <Settings size={18} /> Site Settings
            </Link>
            <Link href="/admin" className="flex items-center gap-3 text-gray-400 hover:text-white hover:bg-white/5 px-4 py-2.5 rounded-lg font-medium transition-colors">
              <Users size={18} /> Team
            </Link>
            <Link href="/" className="w-full flex items-center gap-3 text-red-400 hover:bg-red-500/10 px-4 py-2.5 rounded-lg font-medium transition-colors mt-8">
              <LogOut size={18} /> Sign Out
            </Link>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 md:p-10">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-display font-bold">Overview</h1>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-mint-500/20 text-mint-400 flex items-center justify-center font-bold">
              SM
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-surface-950 border border-white/10 p-6 rounded-2xl">
            <p className="text-sm text-gray-400 font-medium mb-1">Total Inquiries</p>
            <h3 className="text-3xl font-bold">{displayInquiries.length}</h3>
            <p className="text-xs text-mint-400 mt-2">Latest activity</p>
          </div>
          <div className="bg-surface-950 border border-white/10 p-6 rounded-2xl">
            <p className="text-sm text-gray-400 font-medium mb-1">Active Projects</p>
            <h3 className="text-3xl font-bold">{projectsCount || 7}</h3>
            <p className="text-xs text-gray-500 mt-2">Pending launch</p>
          </div>
          <div className="bg-surface-950 border border-white/10 p-6 rounded-2xl">
            <p className="text-sm text-gray-400 font-medium mb-1">Product Sales</p>
            <h3 className="text-3xl font-bold">$4,250</h3>
            <p className="text-xs text-mint-400 mt-2">+12% vs last month</p>
          </div>
        </div>

        {/* Recent Inquiries Table */}
        <div className="bg-surface-950 border border-white/10 rounded-2xl overflow-hidden">
          <div className="px-6 py-5 border-b border-white/10 flex justify-between items-center">
            <h3 className="font-bold">Recent Inquiries</h3>
            <button className="text-sm text-mint-400 hover:text-mint-300">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/5 text-sm text-gray-400 border-b border-white/10">
                  <th className="px-6 py-4 font-medium">ID / Client</th>
                  <th className="px-6 py-4 font-medium">Company</th>
                  <th className="px-6 py-4 font-medium">Project Type</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {displayInquiries.map((inq: { id: string; name: string; company?: string; type: string; status?: string; created_at?: string }) => (
                  <tr key={inq.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-white">{inq.name}</p>
                      <p className="text-xs text-gray-500">ID: {String(inq.id).substring(0, 8)}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-300">{inq.company || "N/A"}</td>
                    <td className="px-6 py-4 text-sm text-gray-300">{inq.type}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                        inq.status === 'New' ? 'bg-mint-500/20 text-mint-400' : 'bg-white/10 text-gray-300'
                      }`}>
                        {inq.status || "New"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400">
                      {inq.created_at ? new Date(inq.created_at).toLocaleDateString() : "Unknown"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
