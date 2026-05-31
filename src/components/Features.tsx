import { FEATURES } from '../utils/constants'
import { layout, text, card, btn, glow, purpleArrow, whiteArrow } from '../utils/styles'

const Features = () => {
  return (
    <section className={layout.section}>

      <div className={glow.topRight} />

      <div className={layout.container}>

        {/* Header */}
        <div className={text.sectionHead}>
          <p className={text.label}>Everything you need in one app</p>
          <h2 className={text.h2}>
            Complete health care.{' '}
            <span className="text-purple-400">Simplified.</span>
          </h2>
        </div>

        {/* Cards */}
        <div className={layout.grid3}>
          {FEATURES.map((feature, index) => (
            <button key={index} onClick={() => console.log(`Clicked: ${feature.title}`)}
              className={`group ${card.interactive} text-left w-full active:scale-[0.98]`}>
              <div className={`${card.iconBox} group-hover:bg-purple-600/30 transition`}>
                <img src={feature.icon} alt={feature.title} className="w-6 h-6" />
              </div>
              <p className={text.h3}>{feature.title}</p>
              <p className={`${text.body} flex-1`}>{feature.description}</p>
              <div className="inline-flex items-center gap-2 text-purple-400 text-sm font-semibold group-hover:text-purple-300 group-hover:gap-3 transition-all duration-200">
                <span>Learn more</span>
                <img src="arrow.png" alt="" className={`${purpleArrow} group-hover:translate-x-1 transition-transform duration-200`} />
              </div>
            </button>
          ))}
        </div>

        {/* CTA banner */}
        <button onClick={() => console.log('Get ILERA now')}
          className="group mt-16 w-full flex flex-col sm:flex-row items-center justify-between gap-6 p-8 rounded-2xl border border-purple-500/40 bg-purple-500/10 hover:bg-purple-500/20 hover:border-purple-400/60 hover:shadow-xl hover:shadow-purple-900/40 active:scale-[0.99] transition-all duration-200 text-left">
          <div className="flex items-center gap-5">
            <div className={`${card.iconBox} w-14 h-14 flex-shrink-0 group-hover:bg-purple-600/30 transition`}>
              <img src="secure.png" alt="ILERA shield" className="w-7 h-7" />
            </div>
            <div>
              <p className="text-purple-400 font-bold text-lg mb-1">Built for you. Designed for everyone.</p>
              <p className={text.body}>From everyday health questions to urgent care — ILERA is here for you and your family.</p>
            </div>
          </div>
          <div className={`inline-flex items-center gap-2 flex-shrink-0 ${btn.primary}`}>
            <span>Get ILERA Now</span>
            <img src="arrow.png" alt="" className={`${whiteArrow} group-hover:translate-x-1 transition-transform duration-200`} />
          </div>
        </button>

      </div>
    </section>
  )
}

export default Features