import Image from 'next/image';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-5xl font-bold text-slate-900 mb-4">
              We Help you
            </h1>
            <p className="text-3xl text-slate-800 mb-2">
              Lorem ipsum dolor
            </p>
            <p className="text-3xl text-slate-800 mb-6">
              sit amet
            </p>
            <div className="h-1 w-24 bg-orange-500 mb-6"></div>
            
            <p className="text-gray-600 mb-8 max-w-md leading-relaxed">
              Lorem ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make.
            </p>
            
            <button className="bg-slate-800 hover:bg-slate-900 text-white px-8 py-3 rounded-md transition font-medium">
              GET STARTED
            </button>
          </div>

          {/* Right Image */}
          <div className="relative h-[500px]">
            <div className="absolute inset-0 bg-orange-200 rounded-full transform translate-x-12 -translate-y-12 scale-110 opacity-30"></div>
            <div className="absolute inset-0 bg-orange-300 rounded-full transform -translate-x-8 translate-y-8 scale-90 opacity-20"></div>
            
            <div className="relative z-10 rounded-full overflow-hidden border-8 border-white shadow-2xl aspect-square w-full h-full">
              <Image 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                alt="Team collaboration"
                fill
                className="object-cover"
                priority
                unoptimized
              />
            </div>
            
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-orange-400 rounded-full opacity-40 blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
