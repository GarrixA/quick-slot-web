"use client";

import Link from "next/link";
import { useEffect, useState, useRef, MouseEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, User, LogOut, ChevronDown } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/app/components/ui/sheet";
import { cn } from "@/app/lib/utils";
import Cookies from "js-cookie";
import { useDispatch } from "react-redux";
import { clearToken } from "@/store/reducer/app";
import { useLogoutMutation } from "@/store/actions/auth";
import { useToast } from "@/app/components/ui/use-toast";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "How We Work", href: "#how-we-work" },
  { label: "Pricing", href: "#pricings" },
  { label: "Services", href: "#services" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();
  const { toast } = useToast();
  const [active, setActive] = useState(pathname || "/");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [userData, setUserData] = useState<any>(null);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const [logout] = useLogoutMutation();

  // Check if user is logged in
  useEffect(() => {
    const token = Cookies.get("access_token");
    const userDataCookie = Cookies.get("user_data");
    
    if (token) {
      setIsLoggedIn(true);
      if (userDataCookie) {
        try {
          setUserData(JSON.parse(userDataCookie));
        } catch (error) {
          console.error("Error parsing user data:", error);
        }
      }
    } else {
      setIsLoggedIn(false);
      setUserData(null);
    }
  }, [pathname]);

  // Close profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: globalThis.MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
    };

    if (showProfileMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showProfileMenu]);

  // Handle logout
  const handleLogout = async () => {
    try {
      // Call logout API
      await logout().unwrap();
    } catch (error) {
      // Even if API call fails, clear local data
      console.error("Logout error:", error);
    } finally {
      // Clear token from cookies
      Cookies.remove("access_token");
      Cookies.remove("user_data");
      
      // Clear token from Redux
      dispatch(clearToken());
      
      // Update state
      setIsLoggedIn(false);
      setUserData(null);
      setShowProfileMenu(false);
      
      // Show success toast
      toast({
        variant: "success",
        title: "Logged Out",
        description: "You have been successfully logged out.",
      });
      
      // Navigate to landing page
      router.push("/");
    }
  };

  // Get user initials
  const getUserInitials = () => {
    if (!userData) return "U";
    const firstName = userData.first_name || "";
    const lastName = userData.last_name || "";
    return `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase() || "U";
  };

  // Get user full name
  const getUserFullName = () => {
    if (!userData) return "User";
    const firstName = userData.first_name || "";
    const lastName = userData.last_name || "";
    return `${firstName} ${lastName}`.trim() || "User";
  };

  useEffect(() => {
    // Only track sections on home page
    if (pathname !== "/") {
      setActive(pathname);
      return;
    }

    setActive("/");
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      const scrollY = window.scrollY;
      const navbarOffset = 200; // Offset for navbar height
      const viewportTop = scrollY + navbarOffset;
      
      // Check if we're at the very top (Home section)
      if (scrollY < 100) {
        setActive("/");
        return;
      }
      
      // Find which section is currently most visible in the viewport
      const sections: Array<{ href: string; top: number; bottom: number; height: number }> = [];
      
      navLinks.forEach(({ href }) => {
        if (href.startsWith("#")) {
          const target = document.querySelector(href);
          if (!target) return;
          
          const rect = target.getBoundingClientRect();
          const elementTop = rect.top + scrollY;
          const elementBottom = elementTop + rect.height;
          
          sections.push({ 
            href, 
            top: elementTop, 
            bottom: elementBottom,
            height: rect.height 
          });
        }
      });
      
      // Sort sections by their top position (ascending - from top to bottom)
      sections.sort((a, b) => a.top - b.top);
      
      // Find the section that contains the viewport top point
      let activeSection = "/";
      
      if (sections.length > 0) {
        // Check each section to see if viewport top is within it
        for (let i = sections.length - 1; i >= 0; i--) {
          const section = sections[i];
          // If viewport top is past this section's top, this is the active section
          if (viewportTop >= section.top - 100) {
            activeSection = section.href;
            break;
          }
        }
        
        // If we're past all sections, activate the last one (Services)
        const lastSection = sections[sections.length - 1];
        if (lastSection && viewportTop >= lastSection.top - 50) {
          activeSection = lastSection.href;
        }
      }
      
      setActive(activeSection);
    };

    // Initial check
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      event.preventDefault();
      if (pathname !== "/") {
        // If not on home page, navigate to home with hash
        window.location.href = `/${href}`;
      } else {
        // On home page, just scroll to section
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          setActive(href);
        }
      }
      setIsMobileMenuOpen(false);
    } else {
      setActive(href);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header 
      className={cn(
        "sticky top-0 z-[100] transition-all duration-300",
        isScrolled && "shadow-lg"
      )}
    >
      <div 
        className={cn(
          "relative bg-[#222a46] text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition-all duration-300",
          isScrolled && "shadow-[0_15px_40px_rgba(0,0,0,0.35)]"
        )}
        style={{
          clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 30px), 50% 100%, 0 calc(100% - 30px))'
        }}
      >
        <div className="relative mx-auto flex max-w-7xl items-center justify-between px-4 pt-4 pb-10 md:px-6">
          <Link 
            href="/" 
            className="flex items-center gap-2 transition-transform hover:scale-105"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f2994a] shadow-lg transition-shadow hover:shadow-xl">
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" className="text-white">
                <path
                  d="M4 7c3-2 9-2 12 0M4 10c3-2 9-2 12 0M4 13c3-2 9-2 12 0"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <p className="text-lg font-bold tracking-wide">QuickSlot</p>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-6 md:flex">
            <nav className="flex items-center gap-6 text-sm font-semibold uppercase tracking-wide">
              {navLinks.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  onClick={(event) => handleNavClick(event, href)}
                  className={cn(
                    "relative pb-1 transition-colors duration-200",
                    active === href 
                      ? "text-[#f2994a]" 
                      : "text-white/80 hover:text-white"
                  )}
                >
                  {label}
                  <span
                    className={cn(
                      "pointer-events-none absolute inset-x-0 -bottom-1 h-0.5 bg-[#f2994a] transition-all duration-300",
                      active === href ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
                    )}
                  />
                </Link>
              ))}
            </nav>
            {isLoggedIn ? (
              <div className="relative" ref={profileMenuRef}>
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all"
                >
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#f2994a] to-[#e6890d] flex items-center justify-center text-white font-semibold text-sm">
                    {getUserInitials()}
                  </div>
                  <span className="hidden md:block text-sm font-semibold">{getUserFullName()}</span>
                  <ChevronDown className="h-4 w-4 hidden md:block" />
                </button>
                
                {/* Profile Dropdown */}
                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-200 py-2 z-[9999]">
                    <div className="px-4 py-3 border-b border-gray-200">
                      <p className="text-sm font-semibold text-gray-900">{getUserFullName()}</p>
                      <p className="text-xs text-gray-500 truncate">{userData?.email || ""}</p>
                    </div>
                    <div className="py-2">
                      <Link
                        href="/dashboard"
                        onClick={() => setShowProfileMenu(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <User className="h-4 w-4" />
                        <span>Dashboard</span>
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Button
                asChild
                variant="default"
                className="bg-[#f2994a] hover:bg-[#e6890d] text-white font-semibold uppercase tracking-wide shadow-md hover:shadow-lg transition-all"
              >
                <Link href="/login">Login</Link>
              </Button>
            )}
          </div>

          {/* Mobile Menu */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-white hover:bg-white/10"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent 
              side="right" 
              className="w-[300px] bg-[#222a46] text-white border-l border-white/10"
            >
              <SheetHeader>
                <SheetTitle className="text-left text-white flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#f2994a]">
                    <svg width="14" height="14" viewBox="0 0 20 20" fill="none" className="text-white">
                      <path
                        d="M4 7c3-2 9-2 12 0M4 10c3-2 9-2 12 0M4 13c3-2 9-2 12 0"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  QuickSlot
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-8 flex flex-col gap-4">
                {navLinks.map(({ label, href }) => (
                  <Link
                    key={label}
                    href={href}
                    onClick={(event) => handleNavClick(event, href)}
                    className={cn(
                      "px-4 py-3 rounded-lg text-sm font-semibold uppercase tracking-wide transition-all duration-200",
                      active === href
                        ? "bg-[#f2994a] text-white"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    )}
                  >
                    {label}
                  </Link>
                ))}
                {isLoggedIn ? (
                  <div className="mt-4 space-y-2">
                    <div className="px-4 py-2 border-b border-white/10">
                      <p className="text-sm font-semibold text-white">{getUserFullName()}</p>
                      <p className="text-xs text-white/70 truncate">{userData?.email || ""}</p>
                    </div>
                    <Link
                      href="/dashboard"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-4 py-3 rounded-lg text-sm font-semibold uppercase tracking-wide text-white/80 hover:bg-white/10 hover:text-white transition-all"
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full px-4 py-3 rounded-lg text-sm font-semibold uppercase tracking-wide text-red-400 hover:bg-red-500/20 transition-all"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <Button
                    asChild
                    className="mt-4 w-full bg-[#f2994a] hover:bg-[#e6890d] text-white font-semibold uppercase tracking-wide"
                  >
                    <Link href="/login">Login</Link>
                  </Button>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
