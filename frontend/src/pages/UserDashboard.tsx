import React, { useState } from 'react';
import {
  Home,
  LayoutDashboard,
  User,
  Settings,
  Search,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

interface Query {
  id: number;
  question: string;
  dateAsked: string;
  status: 'Completed' | 'In Progress' | 'Awaiting Response';
}

const LegalDashboard: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeMenu, setActiveMenu] = useState('Dashboard');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const navigate = useNavigate();

  const queries: Query[] = [
    { id: 1, question: 'What are the legal requirements for starting a small business?', dateAsked: '2023-08-15', status: 'Completed' },
    { id: 2, question: 'Can I sue a contractor for breach of contract?', dateAsked: '2023-09-22', status: 'In Progress' },
    { id: 3, question: 'What are the implications of signing a non-disclosure agreement?', dateAsked: '2023-10-10', status: 'Awaiting Response' },
    { id: 4, question: 'How to handle a dispute with a landlord?', dateAsked: '2023-11-05', status: 'Completed' },
    { id: 5, question: 'What are the steps to file for a patent?', dateAsked: '2023-12-01', status: 'In Progress' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'text-green-600';
      case 'In Progress':
        return 'text-blue-600';
      case 'Awaiting Response':
        return 'text-orange-600';
      default:
        return 'text-gray-600';
    }
  };

  const filteredQueries = queries
    .filter((query) => {
      const matchesSearch = query.question.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || query.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      const dateA = new Date(a.dateAsked).getTime();
      const dateB = new Date(b.dateAsked).getTime();
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
    });

  const statuses = ['All', 'Completed', 'In Progress', 'Awaiting Response'];

  const menuItems = [
    { name: 'Home', icon: Home, path: '/' },
    { name: 'Dashboard', icon: LayoutDashboard, path: '/UserDashboard' },
    { name: 'Profile', icon: User, path: '/profile' },
    { name: 'Settings', icon: Settings, path: '/settings' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#F9FCFF]">
      {/* Header */}
      <header className="w-full bg-[#F9FCFF] border-b border-gray-200 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Link
            to="/"
            className="font-bold text-gray-900 text-2xl hover:text-[#4FC1FF] transition"
          >
            LegalAssist
          </Link>
        </div>

        {/* Desktop Buttons */}
        <div className="flex items-center gap-4">
          <Link
            to="/ask-query"
            className="hidden md:inline-block bg-[#4FC1FF] text-black font-medium rounded-md py-2 px-5 hover:opacity-90"
          >
            Ask New Query
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden text-2xl text-gray-700"
          >
            <Menu />
          </button>

          {/* Profile Icon (hidden on mobile) */}
          <div onClick={() => navigate("/Profile")} className="hidden md:block">
            <img
              src="https://i.pravatar.cc/40"
              alt="Profile"
              className="w-10 h-10 rounded-full cursor-pointer"
            />
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <main className="flex flex-1 w-[90%] mx-auto justify-center flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col w-52 bg-white border-r border-gray-200 p-5">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">LegalAssist</h2>
          <nav className="space-y-3">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setActiveMenu(item.name)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-base transition-colors ${
                  activeMenu === item.name
                    ? 'bg-gray-100 text-black font-semibold'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-[#4FC1FF]'
                }`}
              >
                <item.icon size={18} />
                {item.name}
              </Link>
            ))}
          </nav>
          <div className="mt-auto pt-4 border-t border-gray-200">
            <Link
              to="/ask-query"
              className="w-full block bg-[#4FC1FF] text-black text-center py-2.5 rounded-lg font-medium hover:opacity-90"
            >
              Ask New Query
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 p-4 md:p-6 overflow-y-auto max-w-5xl">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">My Queries</h2>
            <p className="text-[#5E7D8C] text-base">
              Manage your past legal inquiries and view responses from our experts.
            </p>
          </div>

          {/* Search */}
          <div className="mb-4 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search queries"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4FC1FF] bg-gray-100"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-6">
            {/* Status Filter */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowStatusDropdown(!showStatusDropdown);
                  setShowSortDropdown(false);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-50 text-base font-medium text-black"
              >
                Status
                <ChevronDown size={14} />
              </button>
              {showStatusDropdown && (
                <div className="absolute top-full mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                  {statuses.map((status) => (
                    <button
                      key={status}
                      onClick={() => {
                        setStatusFilter(status);
                        setShowStatusDropdown(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700"
                    >
                      {status}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Sort */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowSortDropdown(!showSortDropdown);
                  setShowStatusDropdown(false);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-50 text-base font-medium text-black"
              >
                Sort by Date
                <ChevronDown size={14} />
              </button>
              {showSortDropdown && (
                <div className="absolute top-full mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                  <button
                    onClick={() => {
                      setSortOrder('desc');
                      setShowSortDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700"
                  >
                    Newest First
                  </button>
                  <button
                    onClick={() => {
                      setSortOrder('asc');
                      setShowSortDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700"
                  >
                    Oldest First
                  </button>
                </div>
              )}
            </div>

            {/* Reset Filters */}
            <button
              onClick={() => {
                setStatusFilter('All');
                setSortOrder('desc');
                setSearchTerm('');
              }}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-50 text-base font-medium text-black"
            >
              Reset Filters
            </button>
          </div>

          {/* Table */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-x-auto">
            <table className="w-full text-sm md:text-base min-w-[600px]">
              <thead className="bg-white border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-6 font-semibold text-gray-900">Query</th>
                  <th className="text-left py-3 px-6 font-semibold text-gray-900">Date Asked</th>
                  <th className="text-left py-3 px-6 font-semibold text-gray-900">Status</th>
                  <th className="text-left py-3 px-6 font-semibold text-gray-900">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredQueries.map((query) => (
                  <tr key={query.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 text-gray-900">{query.question}</td>
                    <td className="py-4 px-6 text-gray-600">{query.dateAsked}</td>
                    <td className="py-4 px-6">
                      <span className={`text-sm font-medium bg-gray-100 px-3 py-1 rounded-xl ${getStatusColor(query.status)}`}>
                        {query.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <button className="text-sm text-gray-700 hover:text-[#4FC1FF] font-medium">View Answer</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-[70%] sm:w-[50%] bg-gradient-to-b from-[#2075A3] to-[#0C2C3D] text-white shadow-lg border-l border-white/20 z-50 transform transition-transform duration-300 ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center px-5 py-4 border-b border-white/20">
          <h2 className="text-xl font-semibold">Menu</h2>
          <X className="text-xl cursor-pointer hover:text-[#4FC1FF]" onClick={() => setMenuOpen(false)} />
        </div>
        <div className="flex flex-col px-6 py-6 space-y-4 text-base">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className={`flex items-center gap-3 ${
                activeMenu === item.name ? 'text-[#4FC1FF] font-medium' : 'hover:text-[#4FC1FF]'
              }`}
            >
              <item.icon />
              {item.name}
            </Link>
          ))}
          <Link
            to="/ask-query"
            onClick={() => setMenuOpen(false)}
            className="mt-4 bg-[#4FC1FF] text-black py-2 rounded-md font-medium hover:opacity-90 text-center"
          >
            Ask New Query
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LegalDashboard;
