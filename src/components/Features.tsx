import React from 'react'

const features = [
  {
    icon: 'talk.png',
    title: 'AI Symptom Checker',
    description: 'Describe your symptoms and get instant, intelligent health insights powered by AI.',
  },
  {
    icon: 'secure.png',
    title: 'Risk Assessment',
    description: 'Our AI detects risk levels and warns you of red flags before they escalate.',
  },
  {
    icon: 'point.png',
    title: 'Nearby Care',
    description: 'Find the closest clinics, pharmacies, and hospitals near you in real time.',
  },
  {
    icon: 'profile.png',
    title: 'Talk to a Doctor',
    description: 'Consult with licensed doctors anytime, anywhere — from the comfort of your phone.',
  },
  {
    icon: 'list.png',
    title: 'Digital Prescription',
    description: 'Get digital prescriptions and access your full health history easily.',
  },
  {
    icon: 'card.png',
    title: 'Transparent Billing',
    description: 'Know the cost before you pay. No hidden charges, ever.',
  },
]

const Features = () => {
  return (
    <div className="relative bg-[#070018] text-white overflow-hidden py-24 px-6 lg:px-12">

      {/* Background glow */}
      <div className="absolute top-[-150px] right-[-150px] w-[500px] h-[500px] rounded-full bg-purple-700/15 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-16">
          <p className="capitalize text-yellow-300 text-sm font-semibold tracking-widest uppercase mb-3">
            Everything you need in one app
          </p>
          <h2 className="text-4xl lg:text-5xl font-extrabold capitalize">
            Complete health care.{' '}
            <span className="text-purple-400">Simplified.</span>
          </h2>
        </div>

        {/* Feature cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <button
              key={index}
              onClick={() => console.log(`Clicked: ${feature.title}`)}
              className="group flex flex-col gap-4 p-6 rounded-2xl border border-purple-500/30 bg-purple-500/5 hover:bg-purple-500/15 hover:border-purple-400/60 hover:shadow-lg hover:shadow-purple-900/40 active:scale-[0.98] transition-all duration-200 cursor-pointer text-left w-full"
            >
              {/* Icon */}
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-purple-600/20 border border-purple-500/30 group-hover:bg-purple-600/30 transition">
                <img src={feature.icon} alt={feature.title} className="w-6 h-6" />
              </div>

              {/* Title */}
              <p className="text-white font-bold text-lg">{feature.title}</p>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed flex-1">{feature.description}</p>

              {/* Learn more */}
              <div className="inline-flex items-center gap-2 text-purple-400 text-sm font-semibold group-hover:text-purple-300 group-hover:gap-3 transition-all duration-200">
                <span>Learn more</span>
                <img src="arrow.png" alt="" className="w-4 h-4 [filter:invert(48%)_sepia(79%)_saturate(500%)_hue-rotate(230deg)_brightness(101%)_contrast(101%)] group-hover:translate-x-1 transition-transform duration-200" />
              </div>
            </button>
          ))}
        </div>

        {/* ── CTA Banner ── */}
        <button
          onClick={() => console.log('Get ILERA now')}
          className="group mt-16 w-full flex flex-col sm:flex-row items-center justify-between gap-6 p-8 rounded-2xl border border-purple-500/40 bg-purple-500/10 hover:bg-purple-500/20 hover:border-purple-400/60 hover:shadow-xl hover:shadow-purple-900/40 active:scale-[0.99] transition-all duration-200 text-left"
        >
          {/* Left: icon + text */}
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 flex-shrink-0 flex items-center justify-center rounded-xl bg-purple-600/20 border border-purple-500/30 group-hover:bg-purple-600/30 transition">
              <img src="secure.png" alt="ILERA shield" className="w-7 h-7" />
            </div>
            <div>
              <p className="text-purple-400 capitalize font-bold text-lg mb-1">
                Built for you. Designed for everyone.
              </p>
              <p className="text-gray-300 text-sm leading-relaxed">
                From everyday health questions to urgent care — ILERA is here for you and your family.
              </p>
            </div>
          </div>

          {/* Right: CTA */}
          <div className="inline-flex items-center gap-2 flex-shrink-0 bg-purple-600 hover:bg-purple-500 px-6 py-3 rounded-xl font-semibold text-sm shadow-lg shadow-purple-700/40 transition">
            <span>Get ILERA Now</span>
            <img
              src="arrow.png"
              alt=""
              className="w-4 h-4 [filter:invert(1)] group-hover:translate-x-1 transition-transform duration-200"
            />
          </div>
        </button>

      </div>
    </div>
  )
}

export default Features