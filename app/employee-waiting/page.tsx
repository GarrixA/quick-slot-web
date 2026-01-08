"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function EmployeeWaitingPage() {
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in
    const token = Cookies.get("access_token");
    if (!token) {
      router.push("/login");
      return;
    }

    // Check user role - if not employee, redirect appropriately
    const userData = Cookies.get("user_data");
    if (userData) {
      try {
        const user = JSON.parse(userData);
        const role = (user.role || "").toUpperCase();
        if (role === "BUSINESS_OWNER" || role === "ADMIN") {
          router.push("/dashboard");
        } else if (role !== "EMPLOYEE") {
          router.push("/");
        }
      } catch (error) {
        console.error("Error parsing user data:", error);
      }
    }
  }, [router]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#4c1d95] via-[#6d28d9] to-[#a855f7] relative flex items-center justify-center px-6 py-12">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-2xl">
        <div className="rounded-3xl bg-white/95 backdrop-blur-sm p-8 lg:p-12 shadow-2xl border border-white/20 text-center">
          {/* Icon */}
          <div className="mb-8 flex justify-center">
            <div className="h-24 w-24 rounded-full bg-gradient-to-br from-[#6d28d9] to-[#4c1d95] flex items-center justify-center">
              <svg
                className="w-12 h-12 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Waiting for Assignment
          </h1>

          {/* Message */}
          <div className="space-y-4 mb-8">
            <p className="text-lg text-gray-700 leading-relaxed">
              Thank you for joining QuickSlot! Your account has been created successfully.
            </p>
            <p className="text-base text-gray-600 leading-relaxed">
              Please wait for a business owner to assign you to their organization. Once you've been assigned, you'll be able to access your dashboard and start working.
            </p>
            <p className="text-sm text-gray-500 italic">
              You'll receive a notification once you've been assigned to an organization.
            </p>
          </div>

          {/* Go Back Button */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] text-white font-bold uppercase tracking-wide transition-all hover:shadow-xl hover:scale-[1.02]"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Go Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}

