import Navbar from "../components/layout/Navbar";
import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* About Us Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Image with orange border */}
            <div className="relative">
              <div className="absolute -left-8 top-0 bottom-0 w-32 bg-[#f2994a] rounded-r-3xl"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                  alt="Team collaboration"
                  width={600}
                  height={500}
                  className="w-full h-[500px] object-cover"
                  unoptimized
                />
              </div>
            </div>

            {/* Right - Text content */}
            <div className="space-y-6">
              <h1 className="text-5xl font-bold text-[#4c1d95]">About Us</h1>
              <p className="text-xl font-semibold text-[#f2994a]">Fake or Real</p>
              <p className="text-gray-600 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <Link
                href="#"
                className="inline-block rounded-lg bg-[#4c1d95] px-8 py-3 text-white font-semibold transition hover:bg-[#3d1a7a]"
              >
                Learn more
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-5xl font-bold text-[#4c1d95] text-center mb-12">What we Do</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Client side", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
              { title: "Business side", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
              { title: "Employees", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
            ].map((item, index) => (
              <div key={index} className="rounded-2xl bg-[#fef3e7] border-2 border-[#f2994a] p-8">
                <h3 className="text-2xl font-bold text-[#4c1d95] mb-4">{item.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{item.description}</p>
                <button className="rounded-lg bg-[#f2994a] px-6 py-2 text-white font-semibold transition hover:bg-[#e6890d]">
                  View More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Text content */}
            <div className="space-y-6">
              <h2 className="text-5xl font-bold text-[#4c1d95]">Vision</h2>
              <p className="text-gray-600 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>

            {/* Right - Image with orange border */}
            <div className="relative">
              <div className="absolute -right-8 top-0 bottom-0 w-32 bg-[#f2994a] rounded-l-3xl"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80"
                  alt="Business team"
                  width={600}
                  height={500}
                  className="w-full h-[500px] object-cover"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Image with orange border */}
            <div className="relative">
              <div className="absolute -left-8 top-0 bottom-0 w-32 bg-[#f2994a] rounded-r-3xl"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80"
                  alt="Team collaboration"
                  width={600}
                  height={500}
                  className="w-full h-[500px] object-cover"
                  unoptimized
                />
              </div>
            </div>

            {/* Right - Text content */}
            <div className="space-y-6">
              <h2 className="text-5xl font-bold text-[#4c1d95]">Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-5xl font-bold text-[#4c1d95] text-center mb-12">Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { number: 1, bgColor: "bg-green-100", iconColor: "text-green-600" },
              { number: 2, bgColor: "bg-orange-100", iconColor: "text-orange-600" },
              { number: 3, bgColor: "bg-blue-100", iconColor: "text-blue-600" },
              { number: 4, bgColor: "bg-purple-100", iconColor: "text-purple-600" },
              { number: 5, bgColor: "bg-yellow-100", iconColor: "text-yellow-600" },
              { number: 6, bgColor: "bg-red-100", iconColor: "text-red-600" },
            ].map((value, index) => (
              <div key={index} className="rounded-2xl bg-white border border-gray-200 p-8 shadow-sm">
                <div className={`mb-6 flex h-16 w-16 items-center justify-center rounded-full ${value.bgColor}`}>
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" className={`h-8 w-8 ${value.iconColor}`}>
                    <path d="M12 2v20M2 12h20" stroke="currentColor" strokeLinecap="round" />
                    <ellipse cx="12" cy="12" rx="8" ry="4" stroke="currentColor" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#4c1d95] mb-3">Core value #{value.number}</h3>
                <p className="text-gray-600 leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pagination dots */}
      <div className="flex justify-center gap-2 py-8">
        <div className="h-2 w-2 rounded-full bg-[#4c1d95]"></div>
        <div className="h-2 w-2 rounded-full bg-gray-300"></div>
        <div className="h-2 w-2 rounded-full bg-gray-300"></div>
      </div>
    </main>
  );
}

