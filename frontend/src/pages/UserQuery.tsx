import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Send,
  MessageSquare,
  Clock,
  CheckCircle2,
  CircleDot,
  XCircle,
  Search,
} from "lucide-react";
import Layout from "../components/Layout";
import Footer from "../components/Footer";
import { Card, CardContent } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { getSocket } from "../lib/socket.client";
import type { QueryItem } from "../lib/query.api";
import { fetchMyQueries } from "../lib/query.api";

const socket = getSocket();

interface ChatMessage {
  _id: string;
  queryId: string;
  senderRole: "Client" | "Admin";
  message: string;
  createdAt: string;
}

const StatusBadge = ({ status }: { status: string }) => {
  const configs: Record<string, { color: string; icon: any }> = {
    answered: { color: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle2 },
    "in progress": { color: "bg-blue-100 text-blue-700 border-blue-200", icon: CircleDot },
    pending: { color: "bg-amber-100 text-amber-700 border-amber-200", icon: Clock },
    closed: { color: "bg-slate-100 text-slate-600 border-slate-200", icon: XCircle },
  };
  const config = configs[status] || configs.pending;
  const Icon = config.icon;

  return (
    <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold border uppercase tracking-wider ${config.color}`}>
      <Icon size={12} />
      {status}
    </span>
  );
};

const UserQuery = () => {
  const [queries, setQueries] = useState<QueryItem[]>([]);
  const [query, setQuery] = useState<QueryItem | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [messageInput, setMessageInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const queryId = searchParams.get("queryId");

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchMyQueries();
        setQueries(data || []);
      } catch (err) { console.error("Failed to load queries", err); }
    };
    load();
  }, []);

  useEffect(() => {
    if (!queries.length) return;
    const matched = queryId ? queries.find((q) => q._id === queryId) : queries.find((q) => q.status !== "closed");
    setQuery(matched || queries[0]);
    setMessages([]);
  }, [queryId, queries]);

  useEffect(() => {
    if (!query) return;
    if (!socket.connected) {
      socket.connect();
      socket.emit("connect_user");
    }
    socket.emit("fetch_history", { queryId: query._id });
    const handleHistory = (payload: any) => {
      const chats = Array.isArray(payload) ? payload : payload?.chats;
      if (Array.isArray(chats)) setMessages(chats);
    };
    const handleReceive = (msg: ChatMessage) => {
      if (msg.queryId === query._id) {
        setMessages((prev) => prev.some((m) => m._id === msg._id) ? prev : [...prev, msg]);
      }
    };
    socket.on("chat_history", handleHistory);
    socket.on("receive_message", handleReceive);
    return () => {
      socket.off("chat_history", handleHistory);
      socket.off("receive_message", handleReceive);
    };
  }, [query]);

  // useEffect(() => {
  //   messagesEndRef.current?.scrollIntoView({ behavior: "ins" });
  // }, [messages]);

  const lastMessage = messages[messages.length - 1];
  const canUserReply = query && query.status !== "closed" && lastMessage && lastMessage.senderRole === "Admin";

  const sendMessage = () => {
    if (!messageInput.trim() || !query || query.status === "closed" || !canUserReply) return;
    const tempMsg: ChatMessage = {
      _id: `temp-${Date.now()}`,
      queryId: query._id,
      senderRole: "Client",
      message: messageInput,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, tempMsg]);
    socket.emit("send_message", { queryId: query._id, message: messageInput });
    setMessageInput("");
  };

  const filteredQueries = queries.filter((q) => q.subject.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#4FC1FF] via-[#FFFFFF] to-[#33405B] font-['Kumbh_Sans']">
      <Layout activeTab="Responses">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-[#242F46] font-bold text-3xl md:text-4xl mb-2">Legal Support Central</h1>
            <p className="text-[#4580A1] text-lg opacity-80">Track your queries and communicate with our legal experts.</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-6 max-h-[calc(100vh-200px)] overflow-hidden">
            {/* SIDEBAR CARD */}
            <Card className="w-full lg:w-80 max-h-full rounded-[27px] bg-white/90 backdrop-blur-sm border-none shadow-[0_4px_15.7px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col">
              <div className="p-5 border-b border-gray-100">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input
                    type="text"
                    placeholder="Search queries..."
                    className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-[#4FC1FF]/20 transition-all"
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {filteredQueries.map((q) => (
                  <button
                    key={q._id}
                    onClick={() => setSearchParams({ queryId: q._id })}
                    className={`w-full text-left p-4 rounded-[20px] transition-all duration-200 ${
                      query?._id === q._id
                        ? "bg-gradient-to-r from-[#7FD8FF] to-[#5A7F95] text-white shadow-sm"
                        : "hover:bg-gray-100 text-[#242F46]"
                    }`}
                  >
                    <p className="text-sm font-bold truncate mb-1">{q.subject}</p>
                    <div className={`text-[10px] flex justify-between opacity-80 font-medium`}>
                      <span>{q.status.toUpperCase()}</span>
                      <span>{q.createdAt ? new Date(q.createdAt).toLocaleDateString() : "-"}</span>
                    </div>
                  </button>
                ))}
              </div>
            </Card>

            {/* MAIN CHAT CARD */}
            <Card className="flex-1 max-h-full rounded-[27px] bg-white border-none shadow-[0_8px_30px_rgba(0,0,0,0.12)] overflow-hidden flex flex-col">
              {query ? (
                <>
                  <header className="px-8 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                    <div>
                      <h2 className="font-bold text-[#242F46] text-xl leading-tight">{query.subject}</h2>
                      <p className="text-xs font-semibold text-[#4580A1] uppercase tracking-widest mt-1">{query.issueCategory}</p>
                    </div>
                    <StatusBadge status={query.status} />
                  </header>

                  <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-white">
                    {messages.map((m) => {
                      const isUser = m.senderRole === "Client";
                      return (
                        <div key={m._id} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                          <div className={`max-w-[75%] ${isUser ? "text-right" : "text-left"}`}>
                            <div className={`px-5 py-3 rounded-[22px] text-sm shadow-sm ${
                              isUser 
                                ? "bg-[#4FC1FF] text-white rounded-tr-none" 
                                : "bg-gray-100 text-[#242F46] rounded-tl-none border border-gray-200"
                            }`}>
                              {m.message}
                            </div>
                            <span className="text-[10px] text-gray-400 mt-2 block font-medium">
                              {m.createdAt ? new Date(m.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : ""}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                    <div ref={messagesEndRef} />
                  </div>

                  <footer className="p-6 bg-gray-50 border-t border-gray-100">
                    <div className="flex gap-3 items-center">
                      <textarea
                        rows={1}
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        disabled={!canUserReply}
                        placeholder={query.status === "closed" ? "This query is closed" : canUserReply ? "Type your response..." : "Awaiting expert response..."}
                        className={`flex-1 resize-none px-5 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4FC1FF]/30 transition-all ${
                          canUserReply ? "bg-white" : "bg-gray-100 cursor-not-allowed"
                        }`}
                      />
                      <Button
                        variant="solid"
                        onClick={sendMessage}
                        disabled={!canUserReply}
                        className="h-12 w-12 rounded-2xl flex items-center justify-center p-0 transition-transform active:scale-95"
                      >
                        <Send size={20} />
                      </Button>
                    </div>
                    {!canUserReply && query.status !== "closed" && (
                      <p className="text-[11px] text-[#4580A1] mt-3 italic text-center font-medium">
                        You can reply once an administrator has responded to your message.
                      </p>
                    )}
                  </footer>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-gray-400 gap-4">
                  <MessageSquare size={48} className="opacity-20" />
                  <p className="font-medium">Select a query from the sidebar to view the conversation</p>
                </div>
              )}
            </Card>
          </div>
        </div>
      </Layout>
      <Footer />
    </div>
  );
};

export default UserQuery;