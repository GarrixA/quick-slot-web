"use client";

import Image from "next/image";
import { useState } from "react";

const products = [
  {
    title: "Chiken",
    count: "8 Products",
    image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Pro Burger",
    count: "3 Products",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Pro Pasta",
    count: "3 Products",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Pro Pizza",
    count: "3 Products",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
  },
];

const services = [
  {
    title: "LOREM IPSUM",
    description: "Lorem ipsum has been the industry's standard dummy text ever since the 1500s.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" className="h-6 w-6 text-[#4a90e2]">
        {/* Grid/database icon */}
        <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" />
        <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" />
        <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" />
        <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" />
      </svg>
    ),
  },
  {
    title: "LOREM IPSUM",
    description: "Lorem ipsum has been the industry's standard dummy text ever since the 1500s.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" className="h-6 w-6 text-[#4a90e2]">
        {/* Monitor/desktop icon */}
        <rect x="2" y="4" width="20" height="14" rx="2" stroke="currentColor" />
        <path d="M8 18h8M12 18v4" stroke="currentColor" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "LOREM IPSUM",
    description: "Lorem ipsum has been the industry's standard dummy text ever since the 1500s.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" className="h-6 w-6 text-[#4a90e2]">
        {/* Document with pen icon */}
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18 15l2 2-4 4-2-2z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "LOREM IPSUM",
    description: "Lorem ipsum has been the industry's standard dummy text ever since the 1500s.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" className="h-6 w-6 text-[#4a90e2]">
        {/* Rocket ship icon */}
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function ProductsAndServices() {
  const [productIndex, setProductIndex] = useState(0);
  const [serviceIndex, setServiceIndex] = useState(0);

  return (
    <>
      {/* Our Products Section */}
      <section id="products" className="relative bg-white py-16">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="food-pattern" width="100" height="100" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="3" fill="#2d3748" />
                <circle cx="80" cy="40" r="2" fill="#2d3748" />
                <circle cx="50" cy="70" r="2.5" fill="#2d3748" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#food-pattern)" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="mb-2 text-sm font-medium uppercase tracking-wide text-[#22c55e]">
                Crispy, Every Bite Taste
              </p>
              <h2 className="text-4xl font-bold text-[#2d3748]">Our Products</h2>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setProductIndex((prev) => Math.max(0, prev - 1))}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-gray-600 transition hover:bg-gray-300"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => setProductIndex((prev) => Math.min(products.length - 4, prev + 1))}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f8991d] text-white transition hover:bg-[#e6890d]"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, index) => (
              <div
                key={product.title}
                className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-shadow hover:shadow-xl"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                    unoptimized
                  />
                </div>
                <div className="p-5">
                  <h3 className="mb-1 text-lg font-bold text-[#2d3748]">{product.title}</h3>
                  <p className="text-sm text-[#a67c52]">{product.count}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section id="services" className="relative overflow-hidden bg-white pt-20">
        {/* Orange-brown rounded background with curved right edge */}
        <div className="relative min-h-[500px]">
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 500">
            <defs>
              <pattern id="service-pattern" width="50" height="50" patternUnits="userSpaceOnUse">
                <circle cx="25" cy="25" r="1.5" fill="white" opacity="0.15" />
              </pattern>
            </defs>
            {/* Smooth curved right edge */}
            <path
              d="M0,0 L0,0 Q0,80 40,160 Q80,240 150,320 Q250,400 400,450 Q600,480 900,470 Q1100,460 1200,420 L1200,500 L0,500 Z"
              fill="#d97757"
            />
            <path
              d="M0,0 L0,0 Q0,80 40,160 Q80,240 150,320 Q250,400 400,450 Q600,480 900,470 Q1100,460 1200,420 L1200,500 L0,500 Z"
              fill="url(#service-pattern)"
            />
          </svg>

          <div className="relative z-10 mx-auto max-w-7xl px-6 py-16">
            {/* Centered heading with underline */}
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-5xl font-bold text-[#2d3748]">Our Services</h2>
              <div className="mx-auto mb-5 h-1 w-24 bg-[#2d3748]"></div>
              <p className="text-xl text-[#2d3748]">Lorem ipsum dolor sit amet</p>
            </div>

            {/* Service cards with navigation */}
            <div className="relative">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
                {services.map((service, index) => (
                  <div
                    key={index}
                    className="group rounded-2xl bg-white border border-gray-300 p-7 shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                  >
                    <div className="mb-5 flex h-14 w-14 items-center justify-center">
                      {service.icon}
                    </div>
                    <h3 className="mb-3 text-lg font-bold uppercase tracking-wider text-[#2d3748]">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-gray-600">{service.description}</p>
                  </div>
                ))}
              </div>

              {/* Navigation buttons on the right */}
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => setServiceIndex((prev) => Math.max(0, prev - 1))}
                  className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#2d3748] bg-transparent text-[#2d3748] transition-all hover:bg-[#2d3748] hover:text-white hover:scale-110"
                  aria-label="Previous services"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={() => setServiceIndex((prev) => Math.min(services.length - 4, prev + 1))}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2d3748] text-white transition-all hover:bg-[#1a202c] hover:scale-110 shadow-lg"
                  aria-label="Next services"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

