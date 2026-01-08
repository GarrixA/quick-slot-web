"use client";

import { useState } from "react";
import DashboardLayout from "@/app/components/layout/DashboardLayout";
import { Search, Send, Paperclip, Smile } from "lucide-react";

export default function MessagesPage() {
  const [selectedChat, setSelectedChat] = useState(1);
  const [message, setMessage] = useState("");

  const conversations = [
    {
      id: 1,
      name: "John Doe",
      lastMessage: "Thanks for the quick response!",
      time: "2 min ago",
      unread: 2,
      avatar: "JD",
    },
    {
      id: 2,
      name: "Jane Smith",
      lastMessage: "Can we schedule a meeting?",
      time: "1 hour ago",
      unread: 0,
      avatar: "JS",
    },
    {
      id: 3,
      name: "Mike Johnson",
      lastMessage: "The service was excellent",
      time: "3 hours ago",
      unread: 1,
      avatar: "MJ",
    },
    {
      id: 4,
      name: "Sarah Williams",
      lastMessage: "I'll be there at 3 PM",
      time: "Yesterday",
      unread: 0,
      avatar: "SW",
    },
  ];

  const messages = [
    { id: 1, sender: "John Doe", text: "Hello, I'd like to book an appointment", time: "10:30 AM", isOwn: false },
    { id: 2, sender: "You", text: "Sure! What date works for you?", time: "10:32 AM", isOwn: true },
    { id: 3, sender: "John Doe", text: "How about this Friday?", time: "10:33 AM", isOwn: false },
    { id: 4, sender: "You", text: "Friday at 2 PM works perfectly!", time: "10:35 AM", isOwn: true },
    { id: 5, sender: "John Doe", text: "Thanks for the quick response!", time: "10:36 AM", isOwn: false },
  ];

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Messages</h1>
        <p className="text-gray-600">Communicate with your customers and team</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden h-[calc(100vh-250px)] flex">
        {/* Conversations List */}
        <div className="w-1/3 border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search conversations..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6d28d9]/20 focus:border-[#6d28d9]"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map((conv) => (
              <div
                key={conv.id}
                onClick={() => setSelectedChat(conv.id)}
                className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                  selectedChat === conv.id ? "bg-purple-50 border-l-4 border-l-[#6d28d9]" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#6d28d9] to-[#4c1d95] flex items-center justify-center text-white font-semibold">
                    {conv.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-gray-900 truncate">{conv.name}</h3>
                      <span className="text-xs text-gray-500">{conv.time}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-600 truncate">{conv.lastMessage}</p>
                      {conv.unread > 0 && (
                        <span className="bg-[#6d28d9] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                          {conv.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {selectedChat && (
            <>
              <div className="p-4 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#6d28d9] to-[#4c1d95] flex items-center justify-center text-white font-semibold">
                    {conversations.find(c => c.id === selectedChat)?.avatar}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {conversations.find(c => c.id === selectedChat)?.name}
                    </h3>
                    <p className="text-xs text-gray-500">Online</p>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.isOwn ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                        msg.isOwn
                          ? "bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] text-white"
                          : "bg-gray-100 text-gray-900"
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                      <p className={`text-xs mt-1 ${msg.isOwn ? "text-white/70" : "text-gray-500"}`}>
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 border-t border-gray-200 bg-gray-50">
                <div className="flex items-center gap-2">
                  <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-colors">
                    <Paperclip className="h-5 w-5" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-colors">
                    <Smile className="h-5 w-5" />
                  </button>
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6d28d9]/20 focus:border-[#6d28d9]"
                    onKeyPress={(e) => {
                      if (e.key === "Enter" && message.trim()) {
                        setMessage("");
                      }
                    }}
                  />
                  <button
                    onClick={() => {
                      if (message.trim()) setMessage("");
                    }}
                    className="p-2 bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] text-white rounded-lg hover:opacity-90 transition-opacity"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

