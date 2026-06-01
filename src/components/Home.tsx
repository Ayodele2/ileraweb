import { useEffect, useRef, useState, type RefObject } from 'react'
import { STATS } from '../utils/constants'
import { layout, text, btn, badge, glow } from '../utils/styles'

const useInView = (threshold = 0.15): [RefObject<HTMLDivElement | null>, boolean] => {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState<boolean>(false)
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
  const [heroVisible, setHeroVisible] = useState<boolean>(false)
  const [imgVisible,  setImgVisible]  = useState<boolean>(false)
  const [statsRef, statsInView] = useInView()

  useEffect(() => { const t = setTimeout(() => setHeroVisible(true), 50);  return () => clearTimeout(t) }, [])
  useEffect(() => { const t = setTimeout(() => setImgVisible(true),  300); return () => clearTimeout(t) }, [])

  return (
    <div className="relative min-h-screen bg-[#070018] text-white overflow-hidden">

      <div className={glow.topLeft} />
      <div className={glow.bottomRight} />

      {/* Hero */}
      <div className={`${layout.container} px-4 sm:px-6 lg:px-12 ${layout.hero}`}>

        {/* Left */}
        <div className="flex-1 flex flex-col items-start w-full"
          style={{ opacity: heroVisible ? 1 : 0, transform: heroVisible ? 'translateY(0)' : 'translateY(32px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}>

          <div className={`${badge.yellow} mb-6 sm:mb-8`}>
            AI-Powered • Human-Centered • Health-First
          </div>

          <h1 className={text.h1}>
            YOUR HEALTH,<br />
            <span className="text-white">OUR PRIORITY.</span><br />
            <span className="text-purple-400">ANYTIME,<br />ANYWHERE.</span>
          </h1>

          <p className={`${text.bodyLg} mt-5 sm:mt-6 max-w-xl`}>
            ILERA is your AI-powered health assistant that guides, connects, and supports you to make smarter health decisions.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-wrap gap-4"
            style={{ opacity: heroVisible ? 1 : 0, transform: heroVisible ? 'translateY(0)' : 'translateY(20px)', transition: 'opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s' }}>
            <button className={btn.primary}>
              <img src="talk.png" className="w-5 h-5" alt="" />
              Talk to ILERA
            </button>
            <button className={btn.outline}>Explore Features</button>
          </div>

          <div className="mt-6 sm:mt-10 flex flex-wrap gap-3 sm:gap-4"
            style={{ opacity: heroVisible ? 1 : 0, transform: heroVisible ? 'translateY(0)' : 'translateY(20px)', transition: 'opacity 0.7s ease 0.4s, transform 0.7s ease 0.4s' }}>
            <button className={btn.store}>
              <img src="apple.png" className="w-5 h-5 sm:w-6 sm:h-6" alt="Apple" />
              <div className="text-left">
                <p className="text-xs text-gray-400 leading-none">Download on the</p>
                <p className="font-semibold text-xs sm:text-sm mt-0.5">App Store</p>
              </div>
            </button>
            <button className={btn.store}>
              <img src="play.png" className="w-5 h-5 sm:w-6 sm:h-6" alt="Google Play" />
              <div className="text-left">
                <p className="text-xs text-gray-400 leading-none">GET IT ON</p>
                <p className="font-semibold text-xs sm:text-sm mt-0.5">Google Play</p>
              </div>
            </button>
          </div>
        </div>

        {/* Right */}
        <div className="flex-1 flex items-center justify-center w-full"
          style={{ opacity: imgVisible ? 1 : 0, transform: imgVisible ? 'translateX(0) scale(1)' : 'translateX(40px) scale(0.96)', transition: 'opacity 0.8s ease, transform 0.8s ease' }}>
          <img src="homee.png" alt="ILERA app home screen"
            className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-xl rounded-3xl shadow-2xl shadow-purple-900/50 object-cover" />
        </div>
      </div>

      {/* Stats bar */}
      <div ref={statsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pb-12 sm:pb-16">
        <div className="flex flex-col lg:flex-row rounded-2xl border border-purple-500/40 bg-purple-500/10 overflow-hidden">
          {STATS.map((stat, index) => (
            <div key={index}
              className={`flex-1 flex flex-col gap-3 p-5 sm:p-6 hover:bg-purple-500/20 transition-all duration-200 cursor-pointer
                ${index !== 0 ? 'border-t border-purple-500/30 lg:border-t-0 lg:border-l lg:border-purple-500/30' : ''}`}
              style={{ opacity: statsInView ? 1 : 0, transform: statsInView ? 'translateY(0)' : 'translateY(24px)', transition: `opacity 0.6s ease ${index * 120}ms, transform 0.6s ease ${index * 120}ms` }}>
              <div className="flex items-center gap-2">
                <span className="text-yellow-300 text-sm font-bold tracking-widest uppercase">{stat.label}</span>
                <img src={stat.icon} alt={stat.alt} className="w-8 h-8" />
              </div>
              <p className="text-white font-bold text-base">{stat.title}</p>
              <p className={text.body}>{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home