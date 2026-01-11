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
    answered: {
      color: "bg-emerald-100 text-emerald-700 border-emerald-200",
      icon: CheckCircle2,
    },
    "in progress": {
      color: "bg-blue-100 text-blue-700 border-blue-200",
      icon: CircleDot,
    },
    pending: {
      color: "bg-amber-100 text-amber-700 border-amber-200",
      icon: Clock,
    },
    closed: {
      color: "bg-slate-100 text-slate-600 border-slate-200",
      icon: XCircle,
    },
  };

  const config = configs[status] || configs.pending;
  const Icon = config.icon;

  return (
    <span
      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${config.color}`}
    >
      <Icon size={14} />
      {status.toUpperCase()}
    </span>
  );
};

const UserQuery = () => {
  const [queries, setQueries] = useState<QueryItem[]>([]);
  const [query, setQuery] = useState<QueryItem | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [messageInput, setMessageInput] = useState("");
  const [, setLoading] = useState(false);
  const [, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const queryId = searchParams.get("queryId");

  /* ---------------- LOAD USER QUERIES ---------------- */

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchMyQueries();
        if (mounted) setQueries(data || []);
      } catch {
        if (mounted) setError("Failed to load queries");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();
    return () => {
      mounted = false;
    };
  }, []);

  /* ---------------- SELECT QUERY ---------------- */

  useEffect(() => {
    if (!queries.length) return;

    const matched = queryId
      ? queries.find((q) => q._id === queryId)
      : queries.find((q) => q.status !== "closed");

    setQuery(matched || queries[0]);
    setMessages([]);
  }, [queryId, queries]);

  /* ---------------- SOCKET HANDLING ---------------- */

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
        setMessages((prev) =>
          prev.some((m) => m._id === msg._id) ? prev : [...prev, msg]
        );
      }
    };

    socket.on("chat_history", handleHistory);
    socket.on("receive_message", handleReceive);

    return () => {
      socket.off("chat_history", handleHistory);
      socket.off("receive_message", handleReceive);
    };
  }, [query]);

  /* ---------------- AUTO SCROLL ---------------- */

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* ---------------- REPLY RULES ---------------- */

  const lastMessage = messages[messages.length - 1];

  const canUserReply =
    query &&
    query.status !== "closed" &&
    lastMessage &&
    lastMessage.senderRole === "Admin";

  /* ---------------- SEND MESSAGE ---------------- */

  const sendMessage = () => {
    if (
      !messageInput.trim() ||
      !query ||
      query.status === "closed" ||
      !canUserReply
    )
      return;

    const tempMsg: ChatMessage = {
      _id: `temp-${Date.now()}`,
      queryId: query._id,
      senderRole: "Client",
      message: messageInput,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, tempMsg]);

    socket.emit("send_message", {
      queryId: query._id,
      message: messageInput,
    });

    setMessageInput("");
  };

  const filteredQueries = queries.filter((q) =>
    q.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  /* ---------------- RENDER ---------------- */

  return (
    <Layout activeTab="Support">
      <div className="bg-[#F7FAFC] min-h-screen">
        <div className="max-w-[1440px] mx-auto h-[calc(100vh-80px)] flex gap-6 p-6">
          {/* SIDEBAR */}
          <aside className="w-80 hidden lg:flex flex-col bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 bg-slate-50/50">
              <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-3">
                <MessageSquare size={18} className="text-[#28475A]" /> My Queries
              </h3>

              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={16}
                />
                <input
                  type="text"
                  placeholder="Search queries..."
                  className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-xl outline-none"
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-1">
              {filteredQueries.map((q) => (
                <button
                  key={q._id}
                  onClick={() => setSearchParams({ queryId: q._id })}
                  className={`w-full text-left p-3 rounded-xl transition-all ${
                    query?._id === q._id
                      ? "bg-[#28475A] text-white"
                      : "hover:bg-slate-50 text-slate-600"
                  }`}
                >
                  <p className="text-sm font-semibold truncate">{q.subject}</p>
                  <div className="text-[10px] mt-1 flex justify-between">
                    <span className="uppercase">{q.status}</span>
                    <span>
                      {q.createdAt ? new Date(q.createdAt).toLocaleDateString() : "-"}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </aside>

          {/* MAIN AREA */}
          <main className="flex-1 flex flex-col bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            {query ? (
              <>
                {/* HEADER */}
                <header className="px-6 py-4 border-b border-slate-100 flex justify-between items-start">
                  <div className="space-y-1">
                    <h2 className="font-semibold text-slate-900 leading-snug">
                      {query.subject}
                    </h2>

                    <p className="text-xs font-medium text-slate-500 tracking-wide uppercase">
                      {query.issueCategory}
                    </p>
                  </div>

                  <StatusBadge status={query.status} />
                </header>


                {/* MESSAGES */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#FBFCFD]">
                  {messages.map((m) => {
                    const isUser = m.senderRole === "Client";
                    return (
                      <div
                        key={m._id}
                        className={`flex ${
                          isUser ? "justify-end" : "justify-start"
                        }`}
                      >
                        <div className="max-w-[70%]">
                          <div
                            className={`px-4 py-3 rounded-2xl text-sm ${
                              isUser
                                ? "bg-[#28475A] text-white"
                                : "bg-white border border-slate-200"
                            }`}
                          >
                            {m.message}
                          </div>
                          <p className="text-[10px] text-slate-400 mt-1">
                            {m.createdAt
                              ? new Date(m.createdAt).toLocaleTimeString([], {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })
                              : ""}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>

                {/* FOOTER */}
                <footer className="p-4 border-t border-slate-100">
                  <div className="flex gap-3">
                    <textarea
                      rows={1}
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      disabled={!canUserReply}
                      placeholder={
                        query.status === "closed"
                          ? "This query is closed"
                          : canUserReply
                          ? "Reply to admin..."
                          : "Waiting for admin reply"
                      }
                      className={`flex-1 resize-none px-3 py-2 rounded-xl border border-slate-200 ${
                        canUserReply
                          ? "bg-white"
                          : "bg-slate-100 cursor-not-allowed"
                      }`}
                    />
                    <button
                      onClick={sendMessage}
                      disabled={!canUserReply}
                      className={`p-3 rounded-xl ${
                        canUserReply
                          ? "bg-[#4FC1FF]"
                          : "bg-slate-200 cursor-not-allowed"
                      }`}
                    >
                      <Send size={18} />
                    </button>
                  </div>
                </footer>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-slate-400">
                Select a query to view details
              </div>
            )}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default UserQuery;
