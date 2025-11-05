import React, { useState } from "react";
import Layout from "../components/Layout";
import { Button } from "../components/ui/Button";

const UserQuery = () => {
  const [replyText, setReplyText] = useState("");

  return (
    <Layout activeTab="Ask a query">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 mb-6">
        <span className="text-[#2075A3] font-medium">Ask a query</span> /
        <span className="text-gray-600"> Query Details</span>
      </div>

      {/* Query Header */}
      <h2 className="text-2xl font-bold text-gray-900 mb-1">
        Legal Advice on Property Dispute
      </h2>
      <p className="text-sm text-[#4580A1] mb-8">
        Submitted on:{" "}
        <span className="font-medium text-gray-700">July 15, 2024</span> | 
        Answered on:{" "}
        <span className="font-medium text-gray-700">July 16, 2024</span>
      </p>

      {/* Chat Section */}
      <section className="space-y-8 sm:space-y-10 mb-10">
        {/* User Message (Right) */}
        <div className="flex justify-end">
          <div className="flex items-start gap-3 sm:gap-4 max-w-full sm:max-w-xl">
            <div className="flex-1 text-right">
              <div className="bg-[#28475A] text-white rounded-2xl rounded-tr-none p-4 sm:p-5 inline-block text-left max-w-[90%] sm:max-w-[80%] break-words">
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
              <div className="bg-[#F0F2F5] rounded-2xl rounded-tl-none p-4 sm:p-5 inline-block text-left max-w-[90%] sm:max-w-[80%] break-words">
                <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
                  You have several options. First, document all
                  communication with your landlord and any damages caused by
                  the leak. You can send a formal notice demanding repairs
                  within a reasonable timeframe, citing your lease agreement
                  and local housing laws. If the landlord fails to comply,
                  you may consider withholding rent, filing a complaint with
                  a housing authority, or pursuing legal action.
                </p>
              </div>
              <p className="text-xs text-gray-400 mt-2 ml-2">Legal Expert</p>
            </div>
          </div>
        </div>
      </section>

        {/* Reply Section */}
        <div className="border-t border-gray-200 pt-6">
          <div className="w-full flex justify-center">
            <div className="relative w-full max-w-3xl">
              <input type="text" placeholder="Type your reply" value={replyText} onChange={(e) => setReplyText(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4FC1FF] text-sm sm:text-base text-gray-900 bg-gray-100 pr-[110px]" // ✅ reserve exact space for Send
              />

              <button onClick={() => setReplyText("")} className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#4FC1FF] hover:opacity-90 text-black font-semibold rounded-lg px-5 py-2 text-sm sm:text-base transition-all" style={{ whiteSpace: "nowrap" }}
              >
                Send
              </button>
            </div>
          </div>
        </div>
    </Layout>
  );
};

export default UserQuery;
