"use client";

import { useState } from "react";
import { Button } from "@/app/components/ui/button";
import { Check, X } from "lucide-react";
import { cn } from "@/app/lib/utils";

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
    yearlyPrice: 7 * 12 * 0.975,
    description: "Perfect for small businesses getting started",
    features: features,
    popular: false,
  },
  {
    name: "Advance",
    monthlyPrice: 9,
    yearlyPrice: 9 * 12 * 0.975,
    description: "Best for growing businesses with advanced needs",
    features: features,
    popular: true,
  },
  {
    name: "Premium",
    monthlyPrice: 12,
    yearlyPrice: 12 * 12 * 0.975,
    description: "Enterprise-grade solution for large organizations",
    features: features,
    popular: false,
  },
];

export default function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricings" className="relative bg-gradient-to-b from-white via-gray-50 to-white py-24 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#f2994a]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#4c1d95]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-[#f2994a]/10 text-[#f2994a] text-sm font-semibold mb-4">
            PRICING
          </span>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Choose Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#f2994a] to-[#4c1d95]">
              Perfect Plan
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            Flexible pricing options designed to scale with your business.
            Start small and upgrade as you grow.
          </p>

          {/* Toggle Switch */}
          <div className="inline-flex items-center gap-4 bg-gray-100 rounded-full p-1.5">
            <button
              onClick={() => setIsYearly(false)}
              className={cn(
                "px-6 py-2.5 rounded-full font-semibold transition-all duration-300",
                !isYearly
                  ? "bg-white text-gray-900 shadow-md"
                  : "text-gray-600 hover:text-gray-900"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={cn(
                "px-6 py-2.5 rounded-full font-semibold transition-all duration-300 relative",
                isYearly
                  ? "bg-white text-gray-900 shadow-md"
                  : "text-gray-600 hover:text-gray-900"
              )}
            >
              Yearly
              <span className="absolute -top-1 -right-1 px-2 py-0.5 bg-[#f2994a] text-white text-xs rounded-full">
                Save 2.5%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={cn(
                "relative rounded-3xl p-8 transition-all duration-300",
                plan.popular
                  ? "bg-gradient-to-br from-[#222a46] to-[#1a1f35] text-white shadow-2xl scale-105 border-2 border-[#f2994a]/50"
                  : "bg-white border border-gray-200 shadow-lg hover:shadow-xl"
              )}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-gradient-to-r from-[#f2994a] to-[#4c1d95] text-white text-sm font-semibold rounded-full shadow-lg">
                  Most Popular
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-6">
                <div className={cn(
                  "inline-block px-4 py-2 rounded-full mb-4 text-sm font-semibold",
                  plan.popular ? "bg-white/10 text-white" : "bg-gray-100 text-gray-700"
                )}>
                  {plan.name}
                </div>
                <p className={cn(
                  "text-sm mb-4",
                  plan.popular ? "text-white/80" : "text-gray-600"
                )}>
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="mb-8">
                <div className="flex items-baseline gap-2">
                  <span className={cn(
                    "text-5xl font-bold",
                    plan.popular ? "text-white" : "text-[#f2994a]"
                  )}>
                    £{isYearly ? Math.round(plan.yearlyPrice) : plan.monthlyPrice}
                  </span>
                  <span className={cn(
                    "text-lg",
                    plan.popular ? "text-white/70" : "text-gray-500"
                  )}>
                    /month
                  </span>
                </div>
                {isYearly && (
                  <p className={cn(
                    "text-sm mt-2",
                    plan.popular ? "text-white/60" : "text-gray-500"
                  )}>
                    Billed annually (Save 2.5%)
                  </p>
                )}
              </div>

              {/* Features List */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <div className={cn(
                      "mt-0.5 flex-shrink-0",
                      plan.popular ? "text-[#f2994a]" : "text-green-500"
                    )}>
                      <Check className="w-5 h-5" />
                    </div>
                    <span className={cn(
                      "text-sm",
                      plan.popular ? "text-white/90" : "text-gray-600"
                    )}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                className={cn(
                  "w-full py-6 text-base font-semibold rounded-xl transition-all duration-300",
                  plan.popular
                    ? "bg-gradient-to-r from-[#f2994a] to-[#4c1d95] text-white hover:opacity-90 shadow-lg hover:shadow-xl"
                    : "bg-gray-900 text-white hover:bg-gray-800"
                )}
              >
                Get Started
              </Button>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center">
          <p className="text-gray-600 mb-4">
            All plans include a 14-day free trial. No credit card required.
          </p>
          <p className="text-sm text-gray-500">
            Need a custom solution?{" "}
            <a href="#contact" className="text-[#f2994a] font-semibold hover:underline">
              Contact our sales team
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

