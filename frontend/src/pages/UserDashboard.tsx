import { useEffect, useState } from "react";
import { 
  Search, 
  Filter, 
  ArrowUpDown, 
  ExternalLink, 
  Clock, 
  Inbox,
  AlertCircle
} from "lucide-react";
import Layout from "../components/Layout";
import { fetchMyQueries } from "../lib/query.api";
import type { QueryItem } from "../lib/query.api";
import { useNavigate } from "react-router-dom";

const UserDashboard = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("desc");
  const [queries, setQueries] = useState<QueryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchMyQueries();
        if (mounted) setQueries(data || []);
      } catch (err: any) {
        if (mounted) setError("Failed to load your queries. Please try again later.");
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, []);

  const statusOptions = [
    { key: "All", label: "All Tickets" },
    { key: "pending", label: "Awaiting Response" },
    { key: "in progress", label: "In Progress" },
    { key: "answered", label: "Answered" },
    { key: "closed", label: "Closed" },
  ];

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "answered": return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "in progress": return "bg-sky-50 text-sky-700 border-sky-100";
      case "pending": return "bg-amber-50 text-amber-700 border-amber-100";
      case "closed": return "bg-slate-100 text-slate-500 border-slate-200";
      default: return "bg-slate-50 text-slate-600 border-slate-100";
    }
  };

  const filteredQueries = queries
    .filter((q) => {
      const matchesSearch = q.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            q.question?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "All" || q.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      const dateA = new Date(a.createdAt || 0).getTime();
      const dateB = new Date(b.createdAt || 0).getTime();
      return sortOrder === "desc" ? dateB - dateA : dateA - dateB;
    });

  const stats = {
    total: queries.length,
    open: queries.filter(q => q.status !== 'closed').length,
    answered: queries.filter(q => q.status === 'answered').length
  };

  return (
    <Layout activeTab="Dashboard">
      <div className="bg-[#F7FAFC] min-h-screen pb-20">
        <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">
          
          {/* WELCOME & STATS */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-3xl font-extrabold text-[#28475A] tracking-tight">Support Dashboard</h1>
              <p className="text-slate-500 mt-1 text-lg">Manage and track your legal consultations.</p>
            </div>
            
            <div className="flex gap-4">
              {[
                { label: 'Total Tickets', value: stats.total, icon: Inbox },
                { label: 'Active', value: stats.open, icon: Clock },
              ].map((s, i) => (
                <div key={i} className="bg-white border border-slate-200 px-5 py-3 rounded-2xl shadow-sm flex items-center gap-4">
                  <div className="p-2 bg-slate-50 rounded-lg text-[#4FC1FF]"><s.icon size={20} /></div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{s.label}</p>
                    <p className="text-xl font-bold text-[#28475A]">{s.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FILTERS TOOLBAR */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-col lg:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Search by subject or content..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-4 focus:ring-sky-100 focus:border-[#4FC1FF] outline-none transition-all"
              />
            </div>

            <div className="flex gap-3 w-full lg:w-auto">
              <div className="relative flex-1 lg:flex-none">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="pl-9 pr-8 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 outline-none appearance-none hover:border-slate-300 cursor-pointer w-full"
                >
                  {statusOptions.map(opt => <option key={opt.key} value={opt.key}>{opt.label}</option>)}
                </select>
              </div>

              <button 
                onClick={() => setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}
                className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 flex items-center gap-2 hover:bg-slate-50 transition-colors"
              >
                <ArrowUpDown size={14} />
                {sortOrder === 'desc' ? 'Newest' : 'Oldest'}
              </button>
            </div>
          </div>

          {/* QUERY LIST */}
          <div className="space-y-4">
            {loading ? (
              <div className="grid place-items-center py-20">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#4FC1FF]"></div>
              </div>
            ) : error ? (
              <div className="bg-red-50 border border-red-100 p-8 rounded-2xl text-center">
                <AlertCircle className="mx-auto text-red-400 mb-2" size={32} />
                <p className="text-red-700 font-medium">{error}</p>
              </div>
            ) : filteredQueries.length === 0 ? (
              <div className="bg-white border border-dashed border-slate-300 py-20 rounded-2xl text-center">
                <Inbox className="mx-auto text-slate-300 mb-4" size={48} strokeWidth={1} />
                <p className="text-slate-500 font-medium">No queries found matching your criteria.</p>
              </div>
            ) : (
              filteredQueries.map((q) => (
                <div
                  key={q._id}
                  onClick={() => navigate(`/queries?queryId=${q._id}`)}
                  className="group bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-[#4FC1FF]/30 transition-all cursor-pointer relative overflow-hidden"
                >
                  {/* Subtle Accent Bar on Hover */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#4FC1FF] transform -translate-x-full group-hover:translate-x-0 transition-transform" />
                  
                  <div className="flex flex-col md:flex-row justify-between md:items-center gap-6">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-3">
                         <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest border ${getStatusConfig(q.status)}`}>
                            {statusOptions.find(s => s.key === q.status)?.label || q.status}
                         </span>
                         <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
                            <Clock size={12} /> {new Date(q.createdAt).toLocaleDateString()}
                         </span>
                      </div>
                      <h3 className="text-xl font-bold text-[#28475A] group-hover:text-black transition-colors leading-tight">
                        {q.subject || "Legal Inquiry"}
                      </h3>
                      <p className="text-slate-500 text-sm line-clamp-1 italic">
                        "{q.question}"
                      </p>
                    </div>

                    <div className="flex items-center gap-4 self-end md:self-center">
                      <div className="flex items-center gap-1 text-slate-400 group-hover:text-[#4FC1FF] transition-colors font-semibold text-sm">
                        <span>View Conversation</span>
                        <ExternalLink size={14} />
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default UserDashboard;