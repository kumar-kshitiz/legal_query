import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MoreVertical, Paperclip, Search, Send } from "lucide-react";
import { getSocket } from "../../lib/socket";
import api from "@/config/api";
import { useSearchParams } from "react-router-dom";
import { updateQuery } from "@/lib/query.api";


const socket = getSocket();

interface Query {
  _id: string;
  subject: string;
  question: string;
  fullName: string; // person concerned
  age: string;
  gender: string;
  city: string;
  state: string;
  issueCategory: string;
  status: string;
  userId: {
    _id: string;
    fullName: string; // account holder
    email: string;
  };
}

interface ChatMessage {
  _id: string;
  queryId: string;
  senderId: string;
  senderRole: "Client" | "Admin";
  message: string;
  createdAt: string;
  status: "sent" | "delivered" | "read";
}

const normalizeMessage = (m: any): ChatMessage => ({
  ...m,
  _id: String(m._id),
  queryId: String(m.queryId),
  senderId: String(m.senderId),
});

const SupportQueries = () => {
  const [queries, setQueries] = useState<Query[]>([]);
  const [activeQuery, setActiveQuery] = useState<Query | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [messageInput, setMessageInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [searchParams] = useSearchParams();
  const queryIdFromURL = searchParams.get("queryId");
  const hasAdminReplied = (messages: ChatMessage[]) =>
  messages.some((m) => m.senderRole === "Admin");


  // socket setup 

  useEffect(() => {
    socket.connect();
    socket.emit("connect_user");

    socket.on("receive_message", (raw: any) => {
      const msg = normalizeMessage(raw);
      if (msg.queryId !== activeQuery?._id) return;

      setMessages((prev) =>
        prev.some((m) => m._id === msg._id) ? prev : [...prev, msg]
      );
    });

    socket.on("chat_history", ({ chats }) => {
      const normalized = chats.map(normalizeMessage);
      setMessages(normalized);
    });

    return () => {
      socket.off("receive_message");
      socket.off("chat_history");
      socket.disconnect();
    };
  }, [activeQuery?._id]);

  // fetch queries

  useEffect(() => {
    const loadQueries = async () => {
      const res = await api.get("/queries");
      setQueries(res.data);
    };
    loadQueries();
  }, []);

  // auto select first query

  useEffect(() => {
    if (!queries.length) return;
    // console.log(queryIdFromURL);
    // If navigated from QueryManagement
    if (queryIdFromURL) {
      const matchedQuery = queries.find(
        (q) => q._id === queryIdFromURL
      );
      console.log("🔁 Queries reloaded", queries);

    if (matchedQuery) {
      setActiveQuery(matchedQuery);
      return;
    }
  }

  // Fallback (direct visit to chat page)
  if (!activeQuery) {
    setActiveQuery(queries[0]);
  }
}, [queries, queryIdFromURL]);


  // fetch History

  useEffect(() => {
    if (!activeQuery) return;
    socket.emit("fetch_history", { queryId: activeQuery._id });
  }, [activeQuery]);

  // send message

  const sendMessage = async () => {
  if (!messageInput.trim() || !activeQuery) return;

  console.log("📨 Admin replying to query:", activeQuery._id);

  const alreadyAnswered = messages.some(
    (m) => m.senderRole === "Admin"
  );

  
  const tempMessage: ChatMessage = {
    _id: `temp-${Date.now()}`,
    queryId: activeQuery._id,
    senderId: "admin",
    senderRole: "Admin",
    message: messageInput,
    createdAt: new Date().toISOString(),
    status: "sent",
  };

  setMessages((prev) => [...prev, tempMessage]);

  // Send chat message via socket
  socket.emit("send_message", {
    queryId: activeQuery._id,
    receiverId: activeQuery.userId._id,
    message: messageInput,
  });

  // UPDATE QUERY STATUS 
  if (!alreadyAnswered && activeQuery.status !== "answered") {
    console.log("✅ First admin reply → marking query as ANSWERED");

    try {
      const updatedQuery = await updateQuery(activeQuery._id, {
        status: "answered",
      });

      console.log("✅ Query updated:", updatedQuery);

      // Update local state
      setQueries((prev) =>
        prev.map((q) =>
          q._id === activeQuery._id
            ? { ...q, status: "answered" }
            : q
        )
      );

      setActiveQuery((prev) =>
        prev ? { ...prev, status: "answered" } : prev
      );
    } catch (err) {
      console.error("❌ Failed to update query status", err);
    }
  }

  setMessageInput("");
};


  //scroll

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);


  return (
    <div className="h-full flex flex-col gap-4">
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold">Support Queries</h1>
        <p className="text-muted-foreground">
          Each conversation represents one legal query
        </p>
      </div>

      <Card className="flex flex-1 overflow-hidden">
        {/* ================= LEFT SIDEBAR ================= */}
        <div className="w-80 border-r flex flex-col">
          <div className="p-4 border-b">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search queries…" className="pl-10" />
            </div>
          </div>

          <ScrollArea className="flex-1">
            {queries.map((q) => (
              <div
                key={q._id}
                onClick={() => setActiveQuery(q)}
                className={`p-4 cursor-pointer space-y-1 border-b hover:bg-muted/50 ${
                  activeQuery?._id === q._id ? "bg-muted" : ""
                }`}
              >
                <h4 className="font-semibold text-sm truncate">
                  {q.subject}
                </h4>

                <p className="text-sm text-muted-foreground truncate">
                  {q.fullName} • {q.gender}, {q.age}
                </p>

                <p className="text-xs text-muted-foreground">
                  By: {q.userId.fullName}
                </p>
              </div>
            ))}
          </ScrollArea>
        </div>

        {/* ================= RIGHT CHAT ================= */}
        {activeQuery ? (
          <div className="flex-1 flex flex-col">
            {/* CHAT HEADER */}
            <div className="p-4 border-b space-y-1">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{activeQuery.subject}</h3>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>

              <p className="text-sm text-muted-foreground">
                For: {activeQuery.fullName} • {activeQuery.city},{" "}
                {activeQuery.state}
              </p>

              <p className="text-xs text-muted-foreground">
                Submitted by: {activeQuery.userId.fullName}
              </p>
            </div>

            {/* MESSAGES */}
            <ScrollArea className="flex-1 p-4">
              {messages.map((m, i) => {
                const isAdmin = m.senderRole === "Admin";
                return (
                  <div
                    key={m._id}
                    className={`mb-3 flex ${
                      isAdmin ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[70%] rounded-lg p-3 text-sm ${
                        isAdmin
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      }`}
                    >
                      {!isAdmin && i === 0 && (
                        <span className="block text-xs text-muted-foreground mb-1">
                          Question
                        </span>
                      )}
                      {m.message}
                      <div className="text-xs opacity-70 mt-1">
                        {new Date(m.createdAt).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </ScrollArea>

            {/* INPUT */}
            <div className="p-4 border-t flex gap-2">
              <Button variant="outline" size="icon">
                <Paperclip className="h-4 w-4" />
              </Button>
              <Input
                placeholder="Type a message…"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              />
              <Button onClick={sendMessage}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-muted-foreground">
            Select a query to start chatting
          </div>
        )}
      </Card>
    </div>
  );
};

export default SupportQueries;
