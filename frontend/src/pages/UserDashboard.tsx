import  { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { FaSearch, FaChevronDown } from "react-icons/fa";
import { fetchQueries } from "../lib/query.api";
import type { QueryItem } from "../lib/query.api";

const UserDashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("desc");
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [queries, setQueries] = useState<QueryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchQueries();
        if (mounted) setQueries(data || []);
      } catch (err: any) {
        setError(err?.response?.data?.message || err?.message || "Failed to load queries");
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, []);

  const getStatusColor = (status: string): string => {
    switch (status) {
      case "answered":
        return "text-green-600";
      case "in progress":
        return "text-blue-600";
      case "pending":
        return "text-orange-600";
      case "closed":
        return "text-gray-500";
      default:
        return "text-gray-600";
    }
  };

  const statusOptions = [
    { key: "All", label: "All" },
    { key: "pending", label: "Awaiting Response" },
    { key: "in progress", label: "In Progress" },
    { key: "answered", label: "Completed" },
    { key: "closed", label: "Closed" },
  ];

  const filteredQueries = queries
    .filter((q) => {
      const matchesSearch = q.question?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "All" || q.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      const dateA = new Date(a.createdAt || a.updatedAt || 0).getTime();
      const dateB = new Date(b.createdAt || b.updatedAt || 0).getTime();
      return sortOrder === "desc" ? dateB - dateA : dateA - dateB;
    });

  const statuses = statusOptions;

  return (
    <Layout activeTab="Dashboard">
      <div className="w-full max-w-6xl mx-auto px-2 sm:px-4 lg:px-2">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900 mb-1">
          Dashboard
        </h1>
        <p className="text-sm sm:text-md text-[#4580A1] mb-8">
          Manage your legal activities, queries, and account from one place.
        </p>

        {/* Search Bar */}
        <div className="mb-4 relative w-full">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search queries"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 sm:py-3 border border-gray-200 rounded-xl bg-[#F9FAFB] focus:outline-none focus:ring-2 focus:ring-[#4FC1FF] text-sm sm:text-base"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mb-6 w-full">
          {/* Status Filter */}
          <div className="relative w-full sm:w-auto">
            <button
              onClick={() => {
                setShowStatusDropdown(!showStatusDropdown);
                setShowSortDropdown(false);
              }}
              className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-2 px-4 py-2 bg-white border border-gray-300 rounded-xl shadow-sm hover:bg-gray-50 font-medium text-[#0D171C] text-sm sm:text-base"
            >
              Status <FaChevronDown className="text-gray-500" />
            </button>
            {showStatusDropdown && (
              <div className="absolute top-full left-0 mt-2 w-full sm:w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                {statuses.map((s) => (
                  <button
                    key={s.key}
                    onClick={() => {
                      setStatusFilter(s.key);
                      setShowStatusDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700 text-sm sm:text-base"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sort Filter */}
          <div className="relative w-full sm:w-auto">
            <button
              onClick={() => {
                setShowSortDropdown(!showSortDropdown);
                setShowStatusDropdown(false);
              }}
              className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-2 px-4 py-2 bg-white border border-gray-300 rounded-xl shadow-sm hover:bg-gray-50 font-medium text-[#0D171C] text-sm sm:text-base"
            >
              Sort by Date <FaChevronDown className="text-gray-500" />
            </button>
            {showSortDropdown && (
              <div className="absolute top-full left-0 mt-2 w-full sm:w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                <button
                  onClick={() => {
                    setSortOrder("desc");
                    setShowSortDropdown(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700 text-sm sm:text-base"
                >
                  Newest First
                </button>
                <button
                  onClick={() => {
                    setSortOrder("asc");
                    setShowSortDropdown(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700 text-sm sm:text-base"
                >
                  Oldest First
                </button>
              </div>
            )}
          </div>

          {/* Reset */}
          <button
            onClick={() => {
              setStatusFilter("All");
              setSortOrder("desc");
              setSearchTerm("");
            }}
            className="w-full sm:w-auto flex items-center justify-center sm:justify-start gap-2 px-4 py-2 bg-white border border-gray-300 rounded-xl shadow-sm hover:bg-gray-50 font-medium text-[#0D171C] text-sm sm:text-base"
          >
            Reset Filters
          </button>
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-x-auto shadow-sm scrollbar-hide">
          <div className="min-w-[650px] sm:min-w-full">
            <table className="w-full text-xs sm:text-sm md:text-base">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr className="text-gray-900">
                  <th className="text-left py-3 px-4 sm:px-6 font-semibold whitespace-nowrap">
                    Query
                  </th>
                  <th className="text-left py-3 px-4 sm:px-8 font-semibold whitespace-nowrap">
                    Date Asked
                  </th>
                  <th className="text-left py-3 px-4 sm:px-8 font-semibold whitespace-nowrap">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 sm:px-6 font-semibold whitespace-nowrap">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {loading && (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-sm text-gray-500">Loading queries...</td>
                  </tr>
                )}
                {error && (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-sm text-red-600">{error}</td>
                  </tr>
                )}
                {!loading && !error && filteredQueries.map((q) => (
                  <tr key={q._id} className="hover:bg-gray-50 transition-colors align-middle">
                    <td className="py-3 px-4 sm:px-6 text-gray-900">
                      <div className="font-medium">{q.subject || q.question}</div>
                      <div className="text-sm text-gray-500 mt-1">{q.question}</div>
                    </td>
                    <td className="py-3 px-4 sm:px-8 text-gray-600 whitespace-nowrap">
                      {q.createdAt ? new Date(q.createdAt).toLocaleDateString() : "-"}
                    </td>
                    <td className="py-3 px-4 sm:px-8">
                      <span className={`inline-block text-xs sm:text-sm font-medium bg-gray-100 px-3 py-1 rounded-xl ${getStatusColor(q.status)}`}>
                        {statusOptions.find(s => s.key === q.status)?.label || q.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 sm:px-6">
                      <button className="text-xs sm:text-sm text-gray-700 hover:text-[#4FC1FF] font-medium">
                        View Answer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default UserDashboard;
