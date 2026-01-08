"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useProfileQuery } from "@/store/actions/auth";
import {
  LayoutDashboard,
  Building2,
  Calendar,
  MessageSquare,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User,
  BarChart3,
  Tag,
  Store,
} from "lucide-react";
import { cn } from "@/app/lib/utils";

interface NavItem {
  label: string;
  icon: React.ReactNode;
  href: string;
  badge?: number;
}

const navItems: NavItem[] = [
  {
    label: "Dashboard",
    icon: <LayoutDashboard className="h-5 w-5" />,
    href: "/dashboard",
  },
  {
    label: "Businesses",
    icon: <Store className="h-5 w-5" />,
    href: "/dashboard/business",
  },
  {
    label: "Bookings",
    icon: <Calendar className="h-5 w-5" />,
    href: "/dashboard/bookings",
    badge: 3,
  },
  {
    label: "Messages",
    icon: <MessageSquare className="h-5 w-5" />,
    href: "/dashboard/messages",
    badge: 12,
  },
  {
    label: "Reports",
    icon: <BarChart3 className="h-5 w-5" />,
    href: "/dashboard/reports",
  },
  {
    label: "Documents",
    icon: <FileText className="h-5 w-5" />,
    href: "/dashboard/documents",
  },
  {
    label: "Business Categories",
    icon: <Tag className="h-5 w-5" />,
    href: "/dashboard/business-categories",
  },
  {
    label: "Settings",
    icon: <Settings className="h-5 w-5" />,
    href: "/dashboard/settings",
  },
];

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();
  const { data: profileData } = useProfileQuery();
  
  // Extract profile information
  const profile = profileData?.data || profileData;
  const firstName = profile?.first_name || "";
  const lastName = profile?.last_name || "";
  const email = profile?.email || "";
  const fullName = `${firstName} ${lastName}`.trim() || "User";
  const initials = `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase() || "U";

  return (
    <aside
      className={cn(
        "bg-gradient-to-b from-[#6d28d9] to-[#4c1d95] text-white flex flex-col transition-all duration-300 ease-in-out relative",
        isCollapsed ? "w-20" : "w-64"
      )}
    >
      {/* Logo Section */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">Q</span>
              </div>
              <div>
                <h1 className="text-xl font-bold">QuickSlot</h1>
                <p className="text-xs text-white/70">Business Suite</p>
              </div>
            </div>
          )}
          {isCollapsed && (
            <div className="h-10 w-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mx-auto">
              <span className="text-white font-bold text-xl">Q</span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          // For Dashboard, only match exactly /dashboard
          // For other routes, match exactly or if pathname starts with the href + "/"
          const isActive = item.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname === item.href || pathname.startsWith(item.href + "/");
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative",
                isActive
                  ? "bg-white/20 backdrop-blur-sm shadow-lg"
                  : "hover:bg-white/10"
              )}
              title={isCollapsed ? item.label : undefined}
            >
              <div className={cn("flex-shrink-0", isActive && "text-white")}>
                {item.icon}
              </div>
              {!isCollapsed && (
                <>
                  <span className="font-medium flex-1">{item.label}</span>
                  {item.badge && (
                    <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
              {isCollapsed && item.badge && (
                <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-white/10">
        <div className={cn(
          "flex items-center gap-3 p-3 rounded-xl bg-white/10 backdrop-blur-sm",
          isCollapsed && "justify-center"
        )}>
          <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 text-white font-semibold text-sm">
            {initials}
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate">{fullName}</p>
              <p className="text-xs text-white/70 truncate">{email || "No email"}</p>
            </div>
          )}
        </div>
        
        {!isCollapsed && (
          <Link
            href="/dashboard/profile"
            className="flex items-center gap-3 px-4 py-2 mt-2 rounded-xl hover:bg-white/10 transition-colors text-sm"
          >
            <User className="h-4 w-4" />
            <span>View Profile</span>
          </Link>
        )}
        
        <button
          className={cn(
            "flex items-center gap-3 px-4 py-2 mt-2 rounded-xl hover:bg-red-500/20 transition-colors text-sm w-full",
            isCollapsed && "justify-center"
          )}
        >
          <LogOut className="h-4 w-4" />
          {!isCollapsed && <span>Logout</span>}
        </button>
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-20 bg-white text-[#6d28d9] p-1.5 rounded-full shadow-lg hover:shadow-xl transition-all z-10 border-2 border-[#6d28d9]"
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {isCollapsed ? (
          <ChevronRight className="h-4 w-4" />
        ) : (
          <ChevronLeft className="h-4 w-4" />
        )}
      </button>
    </aside>
  );
}

