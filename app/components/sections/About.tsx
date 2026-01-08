"use client";

import Image from "next/image";
import { Button } from "@/app/components/ui/button";
import { cn } from "@/app/lib/utils";

const values = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" className="h-8 w-8">
        <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Innovation",
    description: "We continuously innovate to provide cutting-edge solutions for your business needs.",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" className="h-8 w-8">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="9" cy="7" r="4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Customer First",
    description: "Your success is our priority. We build solutions that truly serve your needs.",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" className="h-8 w-8">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Excellence",
    description: "We strive for excellence in every aspect of our service and product delivery.",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" className="h-8 w-8">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Security",
    description: "Your data and business information are protected with enterprise-grade security.",
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" className="h-8 w-8">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 6v6l4 2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "24/7 Support",
    description: "Round-the-clock assistance whenever you need it, wherever you are.",
    color: "text-red-600",
    bgColor: "bg-red-50",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" className="h-8 w-8">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="12" y1="22.08" x2="12" y2="12" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Scalability",
    description: "Grow your business without limits. Our platform scales with you.",
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative bg-gradient-to-b from-white via-gray-50 to-white py-24 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#f2994a]/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#4c1d95]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-[#f2994a]/10 text-[#f2994a] text-sm font-semibold mb-4">
            ABOUT US
          </span>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Building the Future of
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#f2994a] to-[#4c1d95]">
              Business Management
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We empower businesses with innovative solutions that streamline operations,
            enhance productivity, and drive growth. Experience the difference that
            modern technology makes.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20 items-center">
          {/* Left - Image with decorative border */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-[#f2994a] to-[#4c1d95] rounded-3xl opacity-20 group-hover:opacity-30 transition-opacity blur-xl"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10"></div>
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                alt="Team collaboration"
                width={600}
                height={600}
                className="w-full h-[500px] md:h-[600px] object-cover"
                unoptimized
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#f2994a] to-[#4c1d95] flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">10K+</p>
                  <p className="text-sm text-gray-600">Happy Clients</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Story</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Founded with a vision to revolutionize how businesses manage their operations,
                QuickSlot has grown from a simple idea into a comprehensive platform trusted
                by thousands of businesses worldwide.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We combine cutting-edge technology with deep industry insights to deliver
                solutions that don't just meet your needs—they exceed your expectations.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl font-bold text-[#f2994a] mb-2">500+</div>
                <div className="text-gray-600">Active Businesses</div>
              </div>
              <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl font-bold text-[#4c1d95] mb-2">99%</div>
                <div className="text-gray-600">Satisfaction Rate</div>
              </div>
            </div>

            <Button
              size="lg"
              className="bg-gradient-to-r from-[#f2994a] to-[#4c1d95] text-white hover:opacity-90 shadow-lg"
            >
              Learn More About Us
            </Button>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="relative p-8 rounded-3xl bg-gradient-to-br from-[#f2994a]/10 to-[#f2994a]/5 border border-[#f2994a]/20">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#f2994a]/10 rounded-full blur-3xl -z-10"></div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#f2994a] flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              To become the leading platform that empowers businesses of all sizes to achieve
              operational excellence through innovative, accessible, and powerful management tools.
            </p>
          </div>

          <div className="relative p-8 rounded-3xl bg-gradient-to-br from-[#4c1d95]/10 to-[#4c1d95]/5 border border-[#4c1d95]/20">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#4c1d95]/10 rounded-full blur-3xl -z-10"></div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#4c1d95] flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              To provide businesses with intuitive, scalable solutions that simplify complex
              operations, enabling them to focus on what matters most—growing their business.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do and shape how we serve our customers
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className={cn(
                  "group relative p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                )}
              >
                <div className={cn("w-14 h-14 rounded-xl flex items-center justify-center mb-4", value.bgColor, value.color)}>
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h4>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#f2994a]/0 to-[#4c1d95]/0 group-hover:from-[#f2994a]/5 group-hover:to-[#4c1d95]/5 transition-all duration-300 -z-10"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

