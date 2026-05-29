import React from 'react'

const team = [
  {
    name: 'Nurse. Titi Emanuel',
    role: 'Chief Medical Officer',
    bio: 'Board-certified physician with 12 years in digital health and AI-assisted diagnostics.',
    avatar: 'team1.png',
    twitter: '#',
    linkedin: '#',
  },
  {
    name: 'Akinteye Mayowa',
    role: 'CEO & Co-Founder',
    bio: 'Serial healthtech entrepreneur passionate about making quality healthcare accessible to all.',
    avatar: 'team2.png',
    twitter: '#',
    linkedin: '#',
  },
  {
    name: 'Ogar Emmanuel',
    role: 'Head of AI & Engineering',
    bio: 'ML researcher and engineer building the intelligence layer that powers ILERA\'s symptom engine.',
    avatar: 'team3.png',
    twitter: '#',
    linkedin: '#',
  },
  {
    name: 'Akinteye Dunnie',
    role: 'Head of Design',
    bio: 'UX designer focused on creating health experiences that feel human, calm, and trustworthy.',
    avatar: 'team4.png',
    twitter: '#',
    linkedin: '#',
  },
]

const Team = () => {
  return (
    <div className="relative bg-[#070018] text-white overflow-hidden py-24 px-6 lg:px-12">

      {/* Background glow */}
      <div className="absolute bottom-[-100px] left-[-100px] w-[500px] h-[500px] rounded-full bg-purple-700/15 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-yellow-300 text-sm font-semibold tracking-widest uppercase mb-3">
            The people behind ILERA
          </p>
          <h2 className="text-4xl lg:text-5xl font-extrabold">
            Meet the <span className="text-purple-400">Team.</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto text-base leading-relaxed">
            A passionate group of doctors, engineers, and designers on a mission to make healthcare smarter and more accessible.
          </p>
        </div>

        {/* Team cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <div
              key={index}
              className="group flex flex-col items-center text-center gap-4 p-6 rounded-2xl border border-purple-500/30 bg-purple-500/5 hover:bg-purple-500/15 hover:border-purple-400/60 hover:shadow-lg hover:shadow-purple-900/40 transition-all duration-200"
            >
              {/* Avatar */}
              <div className="w-20 h-20 rounded-full border-2 border-purple-500/40 overflow-hidden bg-purple-900/30 group-hover:border-purple-400 transition">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Name & role */}
              <div>
                <p className="text-white font-bold text-base">{member.name}</p>
                <p className="text-purple-400 text-xs font-semibold tracking-wide mt-0.5">{member.role}</p>
              </div>

              {/* Bio */}
              <p className="text-gray-400 text-sm leading-relaxed flex-1">{member.bio}</p>

              {/* Social links */}
              <div className="flex items-center gap-3 mt-auto pt-2">
                <a
                  href={member.twitter}
                  className="w-8 h-8 flex items-center justify-center rounded-lg border border-purple-500/30 bg-purple-600/10 hover:bg-purple-600/30 hover:border-purple-400 transition"
                  aria-label={`${member.name} Twitter`}
                >
                  <img src="twitter.png" alt="Twitter" className="w-4 h-4 [filter:invert(1)_opacity(0.7)] hover:[filter:invert(1)]" />
                </a>
                <a
                  href={member.linkedin}
                  className="w-8 h-8 flex items-center justify-center rounded-lg border border-purple-500/30 bg-purple-600/10 hover:bg-purple-600/30 hover:border-purple-400 transition"
                  aria-label={`${member.name} LinkedIn`}
                >
                  <img src="linkedin.png" alt="LinkedIn" className="w-4 h-4 [filter:invert(1)_opacity(0.7)] hover:[filter:invert(1)]" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Join the team CTA */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 p-8 rounded-2xl border border-purple-500/40 bg-purple-500/10">
          <div>
            <p className="text-white font-bold text-lg">Want to join us?</p>
            <p className="text-gray-400 text-sm mt-1">We're always looking for passionate people to help shape the future of health.</p>
          </div>
          <button className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 active:scale-[0.98] transition-all font-semibold text-sm shadow-lg shadow-purple-700/40">
            View Open Roles
            <img src="arrow.png" alt="" className="w-4 h-4 [filter:invert(1)]" />
          </button>
        </div>

      </div>
    </div>
  )
}

export default Team