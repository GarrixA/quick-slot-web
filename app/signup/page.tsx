import Link from "next/link";
import SignupHero from "../components/sections/SignupHero";
import SignupForm from "../components/sections/SignupForm";

export default function SignupPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-gradient-to-br from-[#4c1d95] via-[#6d28d9] to-[#a855f7] relative">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      </div>

      {/* Back to home link */}
      <div className="absolute top-6 left-6 z-10">
        <Link
          href="/"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-all"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="text-sm font-medium">Back to Home</span>
        </Link>
      </div>

      <div className="relative flex min-h-screen flex-col lg:flex-row">
        <SignupHero />
        <SignupForm />
      </div>
    </main>
  );
}

