export default function LoginHero() {
  return (
    <div className="flex flex-1 items-center justify-center bg-transparent px-6 py-4 lg:px-12">
      <div className="flex max-w-2xl flex-col items-center gap-4 text-center">
        {/* Large light purple circle with illustration */}
        <div className="relative h-[350px] w-[350px] rounded-full bg-[#d8b4fe] p-8 shadow-2xl">
          <div className="relative h-full w-full">
            {/* Abstract background elements - browser windows */}
            <div className="absolute right-8 top-8 h-20 w-24 rounded-lg border-2 border-purple-300 bg-purple-100 shadow-sm">
              <div className="flex gap-1 p-2">
                <div className="h-2 w-2 rounded-full bg-red-400"></div>
                <div className="h-2 w-2 rounded-full bg-yellow-400"></div>
                <div className="h-2 w-2 rounded-full bg-green-400"></div>
              </div>
              <div className="h-2 w-16 bg-purple-200 rounded mx-2"></div>
            </div>
            <div className="absolute bottom-16 left-8 h-16 w-20 rounded border border-purple-300 bg-purple-50 shadow-sm">
              <div className="p-2 space-y-1">
                <div className="h-1.5 w-full bg-purple-200 rounded"></div>
                <div className="h-1.5 w-3/4 bg-purple-200 rounded"></div>
              </div>
            </div>
            
            {/* Person on left - sitting on brown block with laptop */}
            <div className="absolute left-12 top-24">
              <div className="relative">
                {/* Brown block */}
                <div className="absolute left-0 top-16 h-8 w-16 rounded bg-[#8b4513]"></div>
                {/* Head */}
                <div className="relative z-10 h-14 w-14 rounded-full bg-[#4c1d95]"></div>
                {/* Hair bun */}
                <div className="absolute -right-1 top-2 h-6 w-6 rounded-full bg-[#2d1b4e]"></div>
                {/* Body - white shirt */}
                <div className="absolute left-1 top-12 h-20 w-14 rounded-t-lg bg-white shadow-sm"></div>
                {/* Pants - purple */}
                <div className="absolute left-1 top-28 h-12 w-14 rounded-b-lg bg-[#7c3aed]"></div>
                {/* Laptop - silver */}
                <div className="absolute left-4 top-20 h-10 w-14 rounded border-2 border-gray-400 bg-gray-200 shadow-md">
                  <div className="h-1 w-8 bg-gray-400 rounded mx-auto mt-1"></div>
                  <div className="h-1 w-10 bg-gray-300 rounded mx-auto mt-1"></div>
                </div>
                {/* Purple speech bubble */}
                <div className="absolute -left-6 top-0 flex h-8 w-10 items-center justify-center rounded-lg border-2 border-purple-400 bg-purple-200 text-xs font-semibold shadow-sm">
                  ...
                </div>
              </div>
            </div>

            {/* Person on right - standing with light blue hair */}
            <div className="absolute right-12 top-20">
              <div className="relative">
                {/* Head with light blue hair */}
                <div className="h-12 w-12 rounded-full bg-[#4c1d95]"></div>
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 h-4 w-10 rounded-full bg-[#87ceeb]"></div>
                {/* Body - light blue shirt */}
                <div className="absolute left-0 top-10 h-24 w-12 rounded-lg bg-[#87ceeb] shadow-sm">
                  {/* Sleeves */}
                  <div className="absolute -left-2 top-12 h-8 w-4 rounded-l-full bg-[#6bb6d6]"></div>
                  <div className="absolute -right-2 top-12 h-8 w-4 rounded-r-full bg-[#6bb6d6]"></div>
                </div>
                {/* Pants - purple */}
                <div className="absolute left-0 top-[120px] h-14 w-12 rounded-b-lg bg-[#7c3aed]"></div>
                {/* Code icon near waist - blue square */}
                <div className="absolute right-0 top-28 flex h-10 w-10 items-center justify-center rounded-lg border-2 border-blue-400 bg-blue-200 text-xs font-bold text-blue-600 shadow-md">
                  &lt;/&gt;
                </div>
                {/* Light blue speech bubble */}
                <div className="absolute -right-4 top-0 flex h-6 w-8 items-center justify-center rounded border border-blue-300 bg-blue-100 text-xs shadow-sm">
                  ...
                </div>
              </div>
            </div>

            {/* Potted plant with purple leaves */}
            <div className="absolute bottom-16 right-16">
              {/* Pot */}
              <div className="h-10 w-8 rounded-t-lg bg-[#8b4513]"></div>
              {/* Purple leaves */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                <div className="h-8 w-10 rounded-full bg-[#7c3aed]"></div>
                <div className="absolute -left-2 top-2 h-6 w-8 rounded-full bg-[#9d5bd4]"></div>
                <div className="absolute -right-2 top-2 h-6 w-8 rounded-full bg-[#9d5bd4]"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Marketing text */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-white lg:text-3xl">
            Make reservation like never before!
          </h1>
          <p className="text-sm text-white/90 lg:text-base">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididun
          </p>
        </div>
      </div>
    </div>
  );
}

