import Image from "next/image";

const features = [
  {
    title: "Book service",
    description: "Easy Food delivery from the best restaurants.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="2"
        xmlns="http://www.w3.org/2000/svg"
        className="h-7 w-7 text-[#f8991d]"
      >
        {/* Hand holding phone */}
        <path
          d="M8 12c0-2 1-4 3-4s3 2 3 4"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 8h4a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Calendar icon on phone */}
        <rect x="11" y="10" width="2" height="2" rx="0.5" fill="currentColor" />
        <rect x="14" y="10" width="2" height="2" rx="0.5" fill="currentColor" />
        <rect x="11" y="13" width="2" height="2" rx="0.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Online Ordering",
    description: "Easy Food delivery from the best restaurants.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="2"
        xmlns="http://www.w3.org/2000/svg"
        className="h-7 w-7 text-[#f8991d]"
      >
        {/* Hand holding phone */}
        <path
          d="M8 12c0-2 1-4 3-4s3 2 3 4"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 8h4a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Shopping cart icon on phone */}
        <path
          d="M12 11h2M11 13h4"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="13" cy="15" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Reserve a place",
    description: "Eating a wide variety of nutritious Healthy foods.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="2"
        xmlns="http://www.w3.org/2000/svg"
        className="h-7 w-7 text-[#f8991d]"
      >
        {/* Table */}
        <rect
          x="4"
          y="14"
          width="16"
          height="2"
          rx="1"
          fill="currentColor"
        />
        <path
          d="M6 14v-4M18 14v-4M8 10h8"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Plate */}
        <circle cx="10" cy="8" r="2.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        {/* Drink */}
        <path
          d="M16 6v4M15 6h2M15 10h2"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function AboutUsSection() {
  return (
    <section id="about" className="bg-white py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-6">
        <div className="text-center">
          <h2 className="text-5xl font-black tracking-tight text-[#000000]">
            ABOUT US
          </h2>
        </div>

        <div className="flex flex-col gap-12 lg:flex-row lg:items-center">
          {/* Left Side - Two Circular Images */}
          <div className="flex flex-1 items-center justify-center gap-6">
            <div className="relative h-80 w-80 overflow-hidden rounded-full shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=800&q=80"
                alt="Woman in cafe kitchen"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="relative h-80 w-80 -translate-y-12 overflow-hidden rounded-full shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
                alt="Food delivery on mobile"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          </div>

          {/* Right Side - Features */}
          <div className="flex flex-1 flex-col gap-8">
            <div className="space-y-6">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="flex items-start gap-5"
                >
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-[#f8991d] bg-transparent">
                    {feature.icon}
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className="text-lg font-semibold text-[#000000]">
                      {feature.title}
                    </p>
                    <p className="text-base text-[#666666] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-fit rounded-lg bg-[#f8991d] px-10 py-4 text-sm font-semibold uppercase tracking-wider text-white shadow-md transition-colors hover:bg-[#e6890d]">
              SHOW ALL
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}


