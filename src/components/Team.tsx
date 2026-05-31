import { TEAM } from '../utils/constants'
import { layout, text, card, btn, glow } from '../utils/styles'

const Team = () => {
  return (
    <section className={layout.section}>

      <div className={glow.bottomLeft} />

      <div className={layout.container}>

        {/* Header */}
        <div className={text.sectionHead}>
          <p className={text.label}>The people behind ILERA</p>
          <h2 className={text.h2}>Meet the <span className="text-purple-400">Team.</span></h2>
          <p className={`${text.body} mt-4 max-w-xl mx-auto`}>
            A passionate group of doctors, engineers, and designers on a mission to make healthcare smarter and more accessible.
          </p>
        </div>

        {/* Cards */}
        <div className={layout.grid4}>
          {TEAM.map((member, index) => (
            <div key={index} className={`group ${card.interactive} items-center text-center`}>
              <div className="w-20 h-20 rounded-full border-2 border-purple-500/40 overflow-hidden bg-purple-900/30 group-hover:border-purple-400 transition">
                <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <p className={text.h3}>{member.name}</p>
                <p className="text-purple-400 text-xs font-semibold tracking-wide mt-0.5">{member.role}</p>
              </div>
              <p className={`${text.body} flex-1`}>{member.bio}</p>
              <div className="flex items-center gap-3 mt-auto pt-2">
                <a href={member.twitter} aria-label={`${member.name} Twitter`}
                  className="w-8 h-8 flex items-center justify-center rounded-lg border border-purple-500/30 bg-purple-600/10 hover:bg-purple-600/30 hover:border-purple-400 transition">
                  <img src="twitter.png" alt="Twitter" className="w-4 h-4 [filter:invert(1)_opacity(0.7)]" />
                </a>
                <a href={member.linkedin} aria-label={`${member.name} LinkedIn`}
                  className="w-8 h-8 flex items-center justify-center rounded-lg border border-purple-500/30 bg-purple-600/10 hover:bg-purple-600/30 hover:border-purple-400 transition">
                  <img src="linkedin.png" alt="LinkedIn" className="w-4 h-4 [filter:invert(1)_opacity(0.7)]" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Join CTA */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 p-8 rounded-2xl border border-purple-500/40 bg-purple-500/10">
          <div>
            <p className={text.h3}>Want to join us?</p>
            <p className={`${text.body} mt-1`}>We're always looking for passionate people to help shape the future of health.</p>
          </div>
          <button className={`flex-shrink-0 ${btn.primary}`}>
            View Open Roles
            <img src="arrow.png" alt="" className="w-4 h-4 [filter:invert(1)]" />
          </button>
        </div>

      </div>
    </section>
  )
}

export default Team