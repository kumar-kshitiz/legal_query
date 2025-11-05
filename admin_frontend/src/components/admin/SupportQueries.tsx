import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Search, MoreVertical, Paperclip } from "lucide-react";
import { socketConnection } from "@/lib/socket";

interface User {
  id: number;
  name: string;
  avatar?: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  status: "online" | "offline";
}

interface Message {
  id: number;
  senderId: number;
  text: string;
  timestamp: string;
  isAdmin: boolean;
}

interface SupportQueriesProps {
  initialSelectedUserId?: number | null;
}

const SupportQueries = ({ initialSelectedUserId = 1 }: SupportQueriesProps) => {
  const [selectedUser, setSelectedUser] = useState<number | null>(initialSelectedUserId);
  const [searchTerm, setSearchTerm] = useState("");
  const [messageInput, setMessageInput] = useState("");

  const users: User[] = [
    {
      id: 1,
      name: "John Doe",
      lastMessage: "I need help with my legal query",
      timestamp: "10:30 AM",
      unread: 2,
      status: "online"
    },
    {
      id: 2,
      name: "Jane Smith",
      lastMessage: "Thank you for your help!",
      timestamp: "Yesterday",
      unread: 0,
      status: "offline"
    },
    {
      id: 3,
      name: "Mike Johnson",
      lastMessage: "When can I expect a response?",
      timestamp: "2 days ago",
      unread: 1,
      status: "online"
    },
    {
      id: 4,
      name: "Sarah Wilson",
      lastMessage: "I have a question about property law",
      timestamp: "3 days ago",
      unread: 0,
      status: "offline"
    },
    {
      id: 5,
      name: "Anonymous User",
      lastMessage: "Need urgent legal assistance",
      timestamp: "4 days ago",
      unread: 3,
      status: "online"
    }
  ];

  const messages: Message[] = [
    {
      id: 1,
      senderId: 1,
      text: "Hello, I need help with a legal query regarding property dispute",
      timestamp: "10:25 AM",
      isAdmin: false
    },
    {
      id: 2,
      senderId: 0,
      text: "Hello! I'd be happy to help you. Could you please provide more details about your property dispute?",
      timestamp: "10:26 AM",
      isAdmin: true
    },
    {
      id: 3,
      senderId: 1,
      text: "I'm having issues with my neighbor regarding boundary lines",
      timestamp: "10:28 AM",
      isAdmin: false
    },
    {
      id: 4,
      senderId: 0,
      text: "I understand. This is a common property law issue. Let me connect you with our property law specialist.",
      timestamp: "10:29 AM",
      isAdmin: true
    },
    {
      id: 5,
      senderId: 1,
      text: "I need help with my legal query",
      timestamp: "10:30 AM",
      isAdmin: false
    }
  ];

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedUserData = users.find(u => u.id === selectedUser);

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      // Handle sending message
      console.log("Sending message:", messageInput);
      setMessageInput("");
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Support Queries</h1>
        <p className="text-gray-600">Manage and respond to user queries</p>
      </div>

      <Card className="flex-1 flex overflow-hidden">
        {/* Users List - Left Side */}
        <div className="w-80 border-r flex flex-col">
          {/* Search */}
          <div className="p-4 border-b">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Users ScrollArea */}
          <ScrollArea className="flex-1">
            <div className="divide-y">
              {filteredUsers.map((user) => (
                <div
                  key={user.id}
                  onClick={() => setSelectedUser(user.id)}
                  className={`p-4 cursor-pointer hover:bg-muted/50 transition-colors ${
                    selectedUser === user.id ? "bg-muted" : ""
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="relative">
                      <Avatar>
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                      </Avatar>
                      {user.status === "online" && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-semibold text-sm truncate">{user.name}</h4>
                        <span className="text-xs text-gray-500">{user.timestamp}</span>
                      </div>
                      <p className="text-sm text-gray-600 truncate">{user.lastMessage}</p>
                    </div>
                    {user.unread > 0 && (
                      <Badge className="ml-2 h-5 w-5 rounded-full p-0 flex items-center justify-center">
                        {user.unread}
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Chat Area - Right Side */}
        {selectedUser ? (
          <div className="flex-1 flex flex-col">
            {/* Chat Header */}
            <div className="p-4 border-b flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Avatar>
                  <AvatarImage src={selectedUserData?.avatar} />
                  <AvatarFallback>{selectedUserData && getInitials(selectedUserData.name)}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold">{selectedUserData?.name}</h3>
                  <p className="text-sm text-gray-500">
                    {selectedUserData?.status === "online" ? "Active now" : "Offline"}
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </div>

            {/* Messages Area */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isAdmin ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-lg p-3 ${
                        message.isAdmin
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                      <span className={`text-xs mt-1 block ${
                        message.isAdmin ? "text-primary-foreground/70" : "text-muted-foreground"
                      }`}>
                        {message.timestamp}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="p-4 border-t">
              <div className="flex space-x-2">
                <Button variant="outline" size="icon">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Input
                  placeholder="Type a message..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  className="flex-1"
                />
                <Button onClick={handleSendMessage}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            <p>Select a user to start chatting</p>
          </div>
        )}
      </Card>
    </div>
  );
};

export default SupportQueries;