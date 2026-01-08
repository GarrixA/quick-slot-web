"use client";

import Navbar from "../components/layout/Navbar";
import { useState } from "react";

const features = [
  "Attendance Management",
  "Leave System Management",
  "Employee Management",
  "Chat Support",
  "Expense Tracking",
  "Invoice Generate",
  "Purchase Generate",
  "Payroll",
  "App Management",
];

const plans = [
  {
    name: "Basic",
    monthlyPrice: 7,
    yearlyPrice: 7 * 12 * 0.975, // 2.5% discount
    features: features,
  },
  {
    name: "Advance",
    monthlyPrice: 9,
    yearlyPrice: 9 * 12 * 0.975,
    features: features,
    highlighted: true,
  },
  {
    name: "Premium",
    monthlyPrice: 12,
    yearlyPrice: 12 * 12 * 0.975,
    features: features,
  },
];

export default function PricingsPage() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="bg-white py-20 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute left-0 top-1/4 opacity-20">
          <svg width="100" height="400" viewBox="0 0 100 400">
            {Array.from({ length: 20 }).map((_, i) => (
              <circle
                key={i}
                cx="20"
                cy={i * 20 + 10}
                r="3"
                fill="#22c55e"
              />
            ))}
          </svg>
        </div>
        <div className="absolute right-0 top-1/4 opacity-20">
          <svg width="100" height="400" viewBox="0 0 100 400">
            {Array.from({ length: 20 }).map((_, i) => (
              <circle
                key={i}
                cx="80"
                cy={i * 20 + 10}
                r="3"
                fill="#22c55e"
              />
            ))}
          </svg>
        </div>

        <div className="mx-auto max-w-7xl px-6 relative z-10">
          {/* Title */}
          <h1 className="text-5xl font-bold text-gray-800 text-center mb-8">
            Choose Your Plan
          </h1>

          {/* Toggle Switch */}
          <div className="flex justify-center items-center mb-6">
            <div className="inline-flex rounded-lg bg-gray-100 p-1">
              <button
                onClick={() => setIsYearly(false)}
                className={`px-8 py-3 rounded-lg font-semibold transition ${
                  !isYearly
                    ? "bg-blue-100 text-blue-700 shadow-sm"
                    : "text-gray-600"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setIsYearly(true)}
                className={`px-8 py-3 rounded-lg font-semibold transition ${
                  isYearly
                    ? "bg-blue-100 text-blue-700 shadow-sm"
                    : "text-gray-600"
                }`}
              >
                Yearly (Save 2.5%)
              </button>
            </div>
          </div>

          {/* Description */}
          <p className="text-center text-gray-600 mb-16">
            Lorem ipsum dolor sit amet, consectetur{" "}
            <span className="text-[#f2994a] font-semibold">adipiscing elit</span>.
          </p>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 ${
                  plan.highlighted
                    ? "bg-[#222a46] text-white"
                    : "bg-white border border-gray-200"
                } shadow-lg`}
              >
                {/* Plan Name Badge */}
                <div
                  className={`inline-block px-4 py-2 rounded-full mb-6 ${
                    plan.highlighted ? "bg-gray-600" : "bg-gray-100"
                  }`}
                >
                  <span
                    className={`text-sm font-semibold ${
                      plan.highlighted ? "text-white" : "text-gray-600"
                    }`}
                  >
                    {plan.name}
                  </span>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <span
                    className={`text-5xl font-bold ${
                      plan.highlighted
                        ? "text-white"
                        : "text-[#f2994a]"
                    }`}
                  >
                    £{isYearly ? Math.round(plan.yearlyPrice) : plan.monthlyPrice}
                  </span>
                  <p
                    className={`text-sm mt-2 ${
                      plan.highlighted ? "text-white/80" : "text-gray-500"
                    }`}
                  >
                    User/Month
                  </p>
                </div>

                {/* Features List */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li
                      key={index}
                      className={`text-sm ${
                        plan.highlighted ? "text-white/90" : "text-gray-600"
                      }`}
                    >
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Choose Plan Button */}
                <button
                  className={`w-full py-3 rounded-lg font-semibold transition ${
                    plan.highlighted
                      ? "bg-white text-[#222a46] hover:bg-gray-100"
                      : "bg-blue-500 text-white hover:bg-blue-600"
                  }`}
                >
                  Choose Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

