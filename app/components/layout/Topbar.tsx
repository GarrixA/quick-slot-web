"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Search,
  Bell,
  MessageCircle,
  ShoppingCart,
  Menu,
  X,
  ChevronDown,
  Settings,
  User,
  LogOut,
  Moon,
  Sun,
} from "lucide-react";
import { cn } from "@/app/lib/utils";
import { useProfileQuery } from "@/store/actions/auth";

export default function Topbar() {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const { data: profileData } = useProfileQuery();
  
  // Extract profile information
  const profile = profileData?.data || profileData;
  const firstName = profile?.first_name || "";
  const lastName = profile?.last_name || "";
  const email = profile?.email || "";
  const role = profile?.role || "Business Owner";
  const fullName = `${firstName} ${lastName}`.trim() || "User";
  const initials = `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase() || "U";
  const [notifications] = useState([
    { id: 1, message: "New booking received", time: "2 min ago", unread: true },
    { id: 2, message: "Payment received from John Doe", time: "15 min ago", unread: true },
    { id: 3, message: "New employee registered", time: "1 hour ago", unread: false },
  ]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left Section - Search */}
          <div className="flex-1 max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search anything..."
                className="w-full pl-12 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6d28d9]/20 focus:border-[#6d28d9] transition-all"
              />
            </div>
          </div>

          {/* Right Section - Icons and Profile */}
          <div className="flex items-center gap-3 ml-6">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2.5 text-gray-600 hover:text-[#6d28d9] hover:bg-gray-50 rounded-xl transition-all"
              >
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {showNotifications && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowNotifications(false)}
                  />
                  <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 z-20 max-h-96 overflow-y-auto">
                    <div className="p-4 border-b border-gray-200">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-gray-900">Notifications</h3>
                        <button className="text-sm text-[#6d28d9] hover:text-[#5b21b6]">
                          Mark all as read
                        </button>
                      </div>
                    </div>
                    <div className="divide-y divide-gray-100">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={cn(
                            "p-4 hover:bg-gray-50 transition-colors cursor-pointer",
                            notification.unread && "bg-blue-50/50"
                          )}
                        >
                          <p className="text-sm font-medium text-gray-900">
                            {notification.message}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 border-t border-gray-200">
                      <button className="w-full text-center text-sm text-[#6d28d9] hover:text-[#5b21b6] font-medium">
                        View all notifications
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Messages */}
            <button className="relative p-2.5 text-gray-600 hover:text-[#6d28d9] hover:bg-gray-50 rounded-xl transition-all">
              <MessageCircle className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>

            {/* Cart */}
            <button className="relative p-2.5 text-gray-600 hover:text-[#6d28d9] hover:bg-gray-50 rounded-xl transition-all">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>

            {/* Divider */}
            <div className="h-8 w-px bg-gray-200 mx-2"></div>

            {/* Profile Menu */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-3 p-1.5 rounded-xl hover:bg-gray-50 transition-all"
              >
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#6d28d9] to-[#4c1d95] flex items-center justify-center text-white font-semibold">
                  {initials}
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-semibold text-gray-900">{fullName}</p>
                  <p className="text-xs text-gray-500">{role}</p>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-400 hidden md:block" />
              </button>

              {/* Profile Dropdown */}
              {showProfileMenu && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowProfileMenu(false)}
                  />
                  <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-200 z-20 overflow-hidden">
                    <div className="p-4 border-b border-gray-200 bg-gradient-to-br from-[#6d28d9] to-[#4c1d95] text-white">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white font-semibold text-lg">
                          {initials}
                        </div>
                        <div>
                          <p className="font-semibold">{fullName}</p>
                          <p className="text-xs text-white/80">{email || "No email"}</p>
                        </div>
                      </div>
                    </div>
                    <div className="py-2">
                      <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                        <User className="h-4 w-4" />
                        <span>View Profile</span>
                      </button>
                      <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                        <Settings className="h-4 w-4" />
                        <span>Settings</span>
                      </button>
                      <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                        <Moon className="h-4 w-4" />
                        <span>Dark Mode</span>
                      </button>
                      <div className="border-t border-gray-200 my-2"></div>
                      <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors">
                        <LogOut className="h-4 w-4" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

