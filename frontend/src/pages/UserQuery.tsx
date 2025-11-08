import React, { useEffect, useRef, useState } from "react";
import Layout from "../components/Layout";
import useSocket from "../hooks/useSocket";

const UserQuery = () => {
  const [replyText, setReplyText] = useState("");
  const { messages, sendMessage } = useSocket();
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!replyText.trim()) return;
    sendMessage("", replyText.trim());
    setReplyText("");
  };

  return (
    <Layout activeTab="Ask a query">
      <div className="text-sm text-gray-500 mb-6">
        <span className="text-[#2075A3] font-medium">Responses</span> /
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
      <section className="space-y-4 sm:space-y-6 mb-6">
        <div ref={listRef} className="max-h-[60vh] overflow-y-auto space-y-4 p-4 bg-white rounded-lg border border-gray-200">
          {messages.length === 0 && (
            <div className="text-center text-sm text-gray-500">No messages yet. Say hi 👋</div>
          )}

          {messages.map((m) => (
            <div key={m._id || m.tempId} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
              {m.from !== "me" && (
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-teal-600 to-teal-800 rounded-full flex-shrink-0 mr-3" />
              )}
              <div className={`${m.from === "me" ? "bg-[#28475A] text-white rounded-2xl rounded-tr-none" : "bg-[#F0F2F5] rounded-2xl rounded-tl-none text-gray-900"} p-3 sm:p-4 inline-block max-w-[90%] sm:max-w-[80%]`}> 
                <div className="whitespace-pre-wrap">{m.text}</div>
                <div className="text-[10px] text-gray-400 mt-1 text-right">{m.status}</div>
              </div>
              {m.from === "me" && (
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-orange-400 to-pink-400 rounded-full flex-shrink-0 ml-3" />
              )}
            </div>
          ))}
        </div>

  {/* Reply Section */}
        <div className="border-t border-gray-200 pt-4">
          <div className="w-full flex justify-center">
            <div className="relative w-full max-w-3xl">
              <input
                type="text"
                placeholder="Type your reply"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleSend(); }}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4FC1FF] text-sm sm:text-base text-gray-900 bg-gray-100 pr-[110px]"
              />

              <button onClick={handleSend} className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#4FC1FF] hover:opacity-90 text-black font-semibold rounded-lg px-5 py-2 text-sm sm:text-base transition-all" style={{ whiteSpace: "nowrap" }}>
                Send
              </button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default UserQuery;
