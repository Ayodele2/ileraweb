import React, { useEffect, useRef, useState } from 'react'

const stats = [
  {
    label: '24/7',
    icon: 'clock.png',
    alt: 'clock image',
    title: 'Always Available',
    description: 'Get health support anytime, anywhere around the clock.',
  },
  {
    label: 'AI',
    icon: 'brain.png',
    alt: 'brain image',
    title: 'AI-Powered',
    description: 'Smart insights driven by advanced health intelligence.',
  },
  {
    label: 'Fast',
    icon: 'bolt.png',
    alt: 'bolt image',
    title: 'Instant Responses',
    description: 'Real-time answers to your health questions in seconds.',
  },
  {
    label: 'Secure',
    icon: 'secure.png',
    alt: 'secure image',
    title: 'Private & Secure',
    description: 'Your health data stays encrypted and confidential.',
  },
]

// Reusable hook: triggers when element enters viewport
const useInView = (threshold = 0.15) => {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])
  return [ref, inView]
}

const Home = () => {
  // Hero entrance — fires immediately on mount
  const [heroVisible, setHeroVisible] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 50)
    return () => clearTimeout(t)
  }, [])

  // Stats bar — fires when scrolled into view
  const [statsRef, statsInView] = useInView()

  // Image — slightly delayed hero entrance
  const [imgVisible, setImgVisible] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setImgVisible(true), 300)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="relative min-h-screen bg-[#070018] text-white overflow-hidden">

      {/* ── Background glows ── */}
      <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] rounded-full bg-purple-700/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] rounded-full bg-indigo-600/15 blur-[100px] pointer-events-none" />

      {/* ── Hero: two columns ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12
                      min-h-screen flex flex-col lg:flex-row items-center gap-10 lg:gap-16
                      py-16 sm:py-20">

        {/* LEFT: Text */}
        <div
          className="flex-1 flex flex-col items-start w-full"
          style={{
            opacity: heroVisible ? 1 : 0,
            transform: heroVisible ? 'translateY(0)' : 'translateY(32px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full border border-yellow-500/40
                          bg-purple-500/10 text-xs tracking-wider uppercase text-yellow-300
                          mb-6 sm:mb-8 cursor-pointer hover:bg-purple-500/20 transition">
            AI-Powered • Human-Centered • Health-First
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight">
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
          <p className="mt-5 sm:mt-6 text-gray-300 max-w-xl text-base sm:text-lg leading-relaxed">
            ILERA is your AI-powered health assistant that guides,
            connects, and supports you to make smarter health decisions.
          </p>

          {/* CTA Buttons */}
          <div
            className="mt-8 sm:mt-10 flex flex-wrap gap-4"
            style={{
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s',
            }}
          >
            <button className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-xl
                               bg-purple-600 hover:bg-purple-500 active:scale-95
                               transition-all duration-200 font-semibold text-sm sm:text-base
                               shadow-lg shadow-purple-700/40 hover:shadow-purple-600/60">
              <img src="talk.png" className="w-5 h-5" alt="" />
              Talk to ILERA
            </button>
            <button className="px-5 sm:px-6 py-3 rounded-xl border border-purple-500/40
                               hover:bg-purple-500/10 active:scale-95
                               transition-all duration-200 font-semibold text-sm sm:text-base">
              Explore Features
            </button>
          </div>

          {/* Store Buttons */}
          <div
            className="mt-6 sm:mt-10 flex flex-wrap gap-3 sm:gap-4"
            style={{
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.7s ease 0.4s, transform 0.7s ease 0.4s',
            }}
          >
            <button className="inline-flex items-center gap-3 bg-black border border-gray-700
                               rounded-xl px-4 sm:px-5 py-2.5 sm:py-3
                               hover:border-purple-500 active:scale-95 transition-all duration-200">
              <img src="apple.png" className="w-5 h-5 sm:w-6 sm:h-6" alt="Apple" />
              <div className="text-left">
                <p className="text-xs text-gray-400 leading-none">Download on the</p>
                <p className="font-semibold text-xs sm:text-sm mt-0.5">App Store</p>
              </div>
            </button>
            <button className="inline-flex items-center gap-3 bg-black border border-gray-700
                               rounded-xl px-4 sm:px-5 py-2.5 sm:py-3
                               hover:border-purple-500 active:scale-95 transition-all duration-200">
              <img src="play.png" className="w-5 h-5 sm:w-6 sm:h-6" alt="Google Play" />
              <div className="text-left">
                <p className="text-xs text-gray-400 leading-none">GET IT ON</p>
                <p className="font-semibold text-xs sm:text-sm mt-0.5">Google Play</p>
              </div>
            </button>
          </div>
        </div>

        {/* RIGHT: Hero image */}
        <div
          className="flex-1 flex items-center justify-center w-full"
          style={{
            opacity: imgVisible ? 1 : 0,
            transform: imgVisible ? 'translateX(0) scale(1)' : 'translateX(40px) scale(0.96)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}
        >
          <img
            src="homee.png"
            className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-xl
                       rounded-3xl shadow-2xl shadow-purple-900/50 object-cover"
            alt="ILERA app home screen"
          />
        </div>
      </div>

      {/* ── Stats Bar ── */}
      <div
        ref={statsRef}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pb-12 sm:pb-16"
      >
        <div className="flex flex-col lg:flex-row rounded-2xl border border-purple-500/40 bg-purple-500/10 overflow-hidden">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`flex-1 flex flex-col gap-3 p-5 sm:p-6
                hover:bg-purple-500/20 transition-all duration-200 cursor-pointer
                ${index !== 0
                  ? 'border-t border-purple-500/30 lg:border-t-0 lg:border-l lg:border-purple-500/30'
                  : ''}`}
              style={{
                opacity: statsInView ? 1 : 0,
                transform: statsInView ? 'translateY(0)' : 'translateY(24px)',
                transition: `opacity 0.6s ease ${index * 120}ms, transform 0.6s ease ${index * 120}ms`,
              }}
            >
              <div className="flex items-center gap-2">
                <span className="text-yellow-300 text-sm font-bold tracking-widest uppercase">
                  {stat.label}
                </span>
                <img src={stat.icon} alt={stat.alt} className="w-8 h-8" />
              </div>
              <p className="text-white font-bold text-base">{stat.title}</p>
              <p className="text-gray-400 text-xs leading-relaxed">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default Home