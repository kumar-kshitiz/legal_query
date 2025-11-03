import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, Menu, X } from "lucide-react";

const QueryDetails: React.FC = () => {
  const [replyText, setReplyText] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSend = () => {
    // read replyText so it's not reported as unused; in a real app this would
    // send the message to the server or append to the chat state.
    if (!replyText.trim()) return;
    console.log("Sending reply:", replyText);
    setReplyText("");
  };

  return (
    <div className="min-h-screen font-[Manrope] flex flex-col bg-[#F9FCFF] text-[#0D171C] relative overflow-x-hidden">
      {/* Header */}
      <header className="w-full flex justify-between items-center px-6 py-4 border-b border-gray-200">
        <div onClick={() => navigate("/")} className="text-2xl font-bold text-[#0D171C] hover:text-[#4FC1FF] transition">
          LegalQuery
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl text-[#0D171C]"
          onClick={() => setMenuOpen(true)}
        >
          <Menu />
        </button>

        {/* Desktop Navbar */}
        <nav className="hidden md:flex items-center gap-6">
            {[
                { name: "Dashboard", path: "/UserDashboard" },
                { name: "Queries", path: "/ask-query" },
                { name: "Experts", path: "/experts" },
                { name: "Billing", path: "/billing" },
            ].map((item) => (
                <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className="text-[#0D171C] hover:text-[#4FC1FF] transition text-lg font-medium"
                >
                {item.name}
                </button>
            ))}
            <Bell
                size={22}
                className="text-[#0D171C] cursor-pointer hover:text-[#4FC1FF] transition"
            />
            <div onClick={() => navigate("/Profile")}>
            <img
              src="https://i.pravatar.cc/40"
              alt="Profile"
              className="w-10 h-10 rounded-full"
            />
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-[75%] sm:w-[60%] bg-gradient-to-b from-[#2075A3] to-[#0C2C3D] text-white shadow-lg border-l border-white/20 z-50 transform transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-5 py-4 border-b border-white/20">
          <h2 className="text-xl font-semibold">Menu</h2>
          <X
            className="text-xl cursor-pointer hover:text-[#4FC1FF]"
            onClick={() => setMenuOpen(false)}
          />
        </div>
        <div className="flex flex-col px-6 py-6 space-y-4 text-base">
            {[
                { name: "Dashboard", path: "/UserDashboard" },
                { name: "Queries", path: "/ask-query" },
                { name: "Experts", path: "/experts" },
                { name: "Billing", path: "/billing" },
            ].map((item) => (
                <button
                key={item.name}
                onClick={() => {
                    navigate(item.path);
                    setMenuOpen(false);
                }}
                className="flex items-center gap-3 hover:text-[#4FC1FF] text-left"
                >
                {item.name}
                </button>
            ))}
        </div>
        </div>

      {/* Main Content */}
      <main className="flex flex-col items-center flex-grow px-4 sm:px-6 py-8 md:py-10">
        <div className="w-full sm:w-[90%] max-w-5xl bg-[#F7FAFC] shadow-sm rounded-lg p-6 sm:p-8 md:p-10">
          {/* Breadcrumb */}
          <div className="mb-6 text-base sm:text-lg text-gray-500">
            <span className="hover:text-gray-700 cursor-pointer">Queries</span>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Query Details</span>
          </div>

          {/* Title */}
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Legal Advice on Property Dispute
            </h2>
            <p className="text-base sm:text-lg text-[#4580A1]">
              Submitted on: July 15, 2024 | Answered on: July 16, 2024
            </p>
          </div>

          {/* Chat Section */}
          <section className="space-y-8 sm:space-y-10 mb-10">
            {/* User Message (Right) */}
            <div className="flex justify-end">
              <div className="flex items-start gap-3 sm:gap-4 max-w-full sm:max-w-xl">
                <div className="flex-1 text-right">
                  <div className="bg-[#28475A] text-white rounded-2xl rounded-tr-none p-4 sm:p-5 inline-block text-left max-w-[85%] sm:max-w-[80%] break-words">
                    <p className="text-sm sm:text-base leading-relaxed">
                      I'm having a dispute with my landlord over property
                      maintenance. The roof is leaking and they haven't fixed
                      it despite repeated requests. What are my legal options?
                    </p>
                  </div>
                  <p className="text-xs text-gray-400 mt-2 mr-2">You</p>
                </div>
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-orange-400 to-pink-400 rounded-full flex-shrink-0"></div>
              </div>
            </div>

            {/* Expert Message (Left) */}
            <div className="flex justify-start">
              <div className="flex items-start gap-3 sm:gap-4 max-w-full sm:max-w-xl">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-teal-600 to-teal-800 rounded-full flex-shrink-0"></div>
                <div className="flex-1">
                  <div className="bg-[#F0F2F5] rounded-2xl rounded-tl-none p-4 sm:p-5 inline-block text-left max-w-[85%] sm:max-w-[80%] break-words">
                    <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
                      You have several options. First, document all
                      communication with your landlord and any damages caused by
                      the leak. You can send a formal notice demanding repairs
                      within a reasonable timeframe, citing your lease agreement
                      and local housing laws. If the landlord fails to comply,
                      you may consider withholding rent (check your local laws
                      first), filing a complaint with a housing authority, or
                      pursuing legal action.
                    </p>
                  </div>
                  <p className="text-xs text-gray-400 mt-2 ml-2">
                    Legal Expert
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Reply Input */}
          <div className="border-t border-gray-200 pt-6">
            <div className="flex flex-col sm:flex-row gap-4 items-end">
              <div className="flex-1 relative w-full">
                <input
                  type="text"
                  placeholder="Type your reply"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4FC1FF] text-sm sm:text-base text-gray-900 bg-gray-100 pr-24 sm:pr-28"
                />
                <button
                  onClick={handleSend}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#4FC1FF] hover:opacity-90 text-black py-2 px-5 sm:px-6 rounded-lg font-semibold text-sm sm:text-base transition"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default QueryDetails;
