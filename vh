import React from "react";

export default function HealthHero() {
  return (
    <div className="relative min-h-screen bg-[#070018] text-white overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute w-[500px] h-[500px] bg-purple-700/20 blur-[120px] rounded-full top-[-120px] left-[-100px]" />
        <div className="absolute w-[400px] h-[400px] bg-fuchsia-500/10 blur-[120px] rounded-full bottom-0 right-0" />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 container mx-auto px-6 lg:px-20 py-16">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* LEFT CONTENT */}
          <div>

            {/* Tag */}
            <div className="inline-flex items-center px-4 py-2 rounded-full border border-purple-500/40 bg-purple-500/10 text-xs tracking-wider uppercase text-purple-300 mb-8">
              AI-Powered • Human-Centered • Health-First
            </div>

            {/* Heading */}
            <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight">
              YOUR HEALTH,
              <br />
              <span className="text-white">OUR PRIORITY.</span>
              <br />
              <span className="text-purple-400">
                ANYTIME,
                <br />
                ANYWHERE.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 text-gray-300 max-w-xl text-lg leading-relaxed">
              ILERA is your AI-powered health assistant that guides,
              connects, and supports you to make smarter health decisions.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">
              <button className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 transition font-semibold shadow-lg shadow-purple-700/40">
                Talk to ILERA
              </button>

              <button className="px-6 py-3 rounded-xl border border-purple-500/40 hover:bg-purple-500/10 transition font-semibold">
                Explore Features
              </button>
            </div>

            {/* App Store Buttons */}
            <div className="mt-10 flex gap-4 flex-wrap">

              <button className="bg-black border border-gray-700 rounded-xl px-5 py-3 hover:border-purple-500 transition">
                <p className="text-xs text-gray-400">
                  Download on the
                </p>

                <p className="font-semibold">
                  App Store
                </p>
              </button>

              <button className="bg-black border border-gray-700 rounded-xl px-5 py-3 hover:border-purple-500 transition">
                <p className="text-xs text-gray-400">
                  GET IT ON
                </p>

                <p className="font-semibold">
                  Google Play
                </p>
              </button>

            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative flex justify-center items-center min-h-[650px]">

            {/* Glow Ring */}
            <div className="absolute w-[420px] h-[420px] rounded-full border border-purple-500/20 animate-pulse" />

            {/* Main Phone Image */}
            <img
              src="/home.png"
              alt="Phone UI"
              className="relative z-10 w-[320px] lg:w-[360px] drop-shadow-[0_0_50px_rgba(168,85,247,0.5)]"
            />

            {/* Doctor Card */}
            <img
              src="/doc.png"
              alt="Doctor Card"
              className="absolute bottom-12 right-0 w-44 lg:w-52 rounded-2xl border border-purple-500/20 shadow-2xl"
            />

            {/* Nearby Care Card */}
            <div className="absolute top-10 right-0 bg-[#14052e] border border-purple-500/20 rounded-2xl p-5 w-44 shadow-2xl backdrop-blur-xl">
              <h3 className="text-sm font-semibold mb-3">
                Nearby Care
              </h3>

              <ul className="space-y-2 text-xs text-gray-300">
                <li>• Hospitals</li>
                <li>• Pharmacies</li>
                <li>• Labs</li>
              </ul>
            </div>

            {/* Bottom Glow */}
            <div className="absolute bottom-0 w-80 h-20 bg-purple-600/20 blur-3xl rounded-full" />
          </div>
        </div>
      </section>
    </div>
  );
}
