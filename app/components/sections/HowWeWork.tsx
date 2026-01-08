import Image from "next/image";

const steps = [
  {
    number: "1",
    title: "Explore products and services",
    description:
      "A range of powerful tools for viewing, querying and filtering your data.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="2"
        xmlns="http://www.w3.org/2000/svg"
        className="h-7 w-7 text-black"
      >
        {/* Menu card with MENU text and wavy lines */}
        <rect x="5" y="7" width="14" height="10" rx="1" stroke="currentColor" strokeWidth="2" />
        {/* MENU text using paths */}
        <path d="M8 10 L8 11 L9 11 L9 10 M10 10 L10 11 L11 11 L11 10 M12 10 L12 11 L13 11 L13 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8 12 L8 13 L9 13 L9 12 M10 12 L10 13 L11 13 L11 12 M12 12 L12 13 L13 13 L13 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        {/* Wavy lines */}
        <path d="M7 16 Q9 17 11 16 T15 16" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M7 18 Q9 19 11 18 T15 18" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "2",
    title: "Reserve place or make order",
    description:
      "A range of powerful tools for viewing, querying and filtering your data.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="2"
        xmlns="http://www.w3.org/2000/svg"
        className="h-7 w-7 text-black"
      >
        {/* Cloche (food cover) on serving plate */}
        <ellipse cx="12" cy="19" rx="7" ry="1.5" stroke="currentColor" strokeWidth="2" />
        <path d="M9 19 L9 13 Q9 9 12 9 Q15 9 15 13 L15 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="11" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
  {
    number: "3",
    title: "make Payment",
    description:
      "A range of powerful tools for viewing, querying and filtering your data.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="2"
        xmlns="http://www.w3.org/2000/svg"
        className="h-7 w-7 text-black"
      >
        {/* Delivery truck with location pin on top */}
        <rect x="5" y="11" width="10" height="6" rx="0.5" stroke="currentColor" strokeWidth="2" />
        <rect x="7" y="13" width="2.5" height="3" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="8.5" cy="20" r="1.5" stroke="currentColor" strokeWidth="2" />
        <circle cx="15.5" cy="20" r="1.5" stroke="currentColor" strokeWidth="2" />
        <path d="M15 11 L15 9 L17 7 L19 7 L19 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {/* Location pin on top */}
        <path d="M12 3 L12 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="3" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
];

export default function HowWeWorkSection() {
  return (
    <section id="how-we-work" className="relative bg-white py-12 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative">
          {/* Reddish-orange background with completely curved right edge using SVG */}
          <div className="relative text-white min-h-[450px]">
            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 450">
              <defs>
                <pattern id="coffee-beans-hww" width="60" height="60" patternUnits="userSpaceOnUse">
                  <ellipse cx="30" cy="30" rx="20" ry="12" fill="white" opacity="0.1" />
                  <ellipse cx="30" cy="30" rx="15" ry="8" fill="white" opacity="0.05" />
                </pattern>
              </defs>
              {/* Curved right edge path - smooth curve */}
              <path
                d="M0,0 L800,0 Q1000,75 1050,225 Q1000,375 800,450 L0,450 Z"
                fill="#cc4b2f"
                fillOpacity="1"
              />
              <path
                d="M0,0 L800,0 Q1000,75 1050,225 Q1000,375 800,450 L0,450 Z"
                fill="url(#coffee-beans-hww)"
              />
            </svg>

            <div className="relative z-10 px-6 py-8 lg:px-10 lg:py-10 h-full">
              <div className="grid lg:grid-cols-2 gap-8 items-start">
                {/* Left Section - Title and Steps */}
                <div className="space-y-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/90 mb-1">FEEL THE SUCCESS</p>
                    <h2 className="text-3xl lg:text-4xl font-bold text-white">How We Work</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {steps.map((step) => (
                      <div key={step.number} className="flex flex-col items-start">
                        <div className="relative flex flex-col items-center mb-3">
                          <span className="absolute -top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-black text-white text-xs font-semibold">
                            {step.number}
                          </span>
                          <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-black bg-white">
                            <div className="h-7 w-7 text-black">{step.icon}</div>
                          </div>
                        </div>
                        <h3 className="text-sm lg:text-base font-semibold text-white mb-2">{step.title}</h3>
                        <p className="text-xs text-white/80 leading-relaxed">{step.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Section - Watch and Follow with Image */}
                <div className="relative lg:pl-6">
                  <div className="relative">
                    {/* Watch and Follow text */}
                    <div className="mb-4">
                      <p className="text-xs uppercase tracking-widest text-white mb-3">Watch and Follow</p>
                      {/* Dashed yellow line with arrow pointing to image */}
                      <div className="relative">
                        <svg className="w-full h-16" viewBox="0 0 300 80" preserveAspectRatio="none">
                          <path
                            d="M0 15 Q80 30 160 50 T260 65"
                            stroke="#FFD700"
                            strokeWidth="2"
                            strokeDasharray="5,5"
                            fill="none"
                            strokeLinecap="round"
                          />
                          <path
                            d="M255 60 L260 65 L255 70"
                            stroke="#FFD700"
                            strokeWidth="2"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Circular Image positioned at the end of the curve, part inside part outside */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-[25%] z-20">
              <div className="relative w-56 h-56 lg:w-72 lg:h-72">
                <div className="absolute inset-0 rounded-full overflow-hidden shadow-xl">
                  <Image
                    src="https://images.unsplash.com/photo-1528607929212-2636ec44253e?auto=format&fit=crop&w=800&q=80"
                    alt="People at restaurant"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

