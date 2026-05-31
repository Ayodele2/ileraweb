// src/utils/styles.ts

export const layout = {
  section:     'relative bg-[#070018] text-white overflow-hidden px-4 sm:px-6 lg:px-12 py-16 sm:py-20 lg:py-24',
  container:   'relative z-10 max-w-7xl mx-auto',
  hero:        'flex flex-col lg:flex-row items-center gap-10 lg:gap-16 min-h-screen py-16 sm:py-20',
  grid2:       'grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10',
  grid3:       'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6',
  grid4:       'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6',
} as const

export const text = {
  label:       'text-yellow-300 text-sm font-semibold tracking-widest uppercase mb-3',
  h1:          'text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight',
  h2:          'text-3xl sm:text-4xl lg:text-5xl font-extrabold',
  h3:          'text-xl sm:text-2xl font-bold text-white',
  body:        'text-gray-400 text-sm sm:text-base leading-relaxed',
  bodyLg:      'text-gray-300 text-base sm:text-lg leading-relaxed',
  sectionHead: 'text-center mb-12 sm:mb-16',
} as const

export const card = {
  base:        'flex flex-col gap-4 p-5 sm:p-6 rounded-2xl border border-purple-500/30 bg-purple-500/5',
  hover:       'hover:bg-purple-500/15 hover:border-purple-400/60 hover:shadow-lg hover:shadow-purple-900/40 transition-all duration-200',
  interactive: 'flex flex-col gap-4 p-5 sm:p-6 rounded-2xl border border-purple-500/30 bg-purple-500/5 hover:bg-purple-500/15 hover:border-purple-400/60 hover:shadow-lg hover:shadow-purple-900/40 transition-all duration-200 cursor-pointer',
  iconBox:     'flex items-center justify-center rounded-xl bg-purple-600/20 border border-purple-500/30 w-11 h-11 sm:w-12 sm:h-12',
} as const

export const btn = {
  primary:  'inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-purple-600 hover:bg-purple-500 active:scale-95 transition-all duration-200 font-semibold text-sm sm:text-base shadow-lg shadow-purple-700/40',
  outline:  'px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl border border-purple-500/40 hover:bg-purple-500/10 active:scale-95 transition-all duration-200 font-semibold text-sm sm:text-base',
  ghost:    'px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl hover:bg-purple-500/10 active:scale-95 transition-all duration-200 font-semibold text-sm sm:text-base',
  store:    'inline-flex items-center gap-3 bg-black border border-gray-700 rounded-xl px-4 sm:px-5 py-2.5 sm:py-3 hover:border-purple-500 active:scale-95 transition-all duration-200',
  icon:     'w-9 h-9 flex items-center justify-center rounded-lg border border-purple-500/30 bg-purple-600/10 hover:bg-purple-600/30 hover:border-purple-400 transition',
} as const

export const badge = {
  yellow: 'inline-flex items-center px-4 py-2 rounded-full border border-yellow-500/40 bg-purple-500/10 text-xs tracking-wider uppercase text-yellow-300 hover:bg-purple-500/20 transition cursor-pointer',
  purple: 'inline-flex items-center px-4 py-2 rounded-full border border-purple-500/40 bg-purple-500/10 text-xs tracking-wider uppercase text-purple-300 hover:bg-purple-500/20 transition cursor-pointer',
} as const

export const glow = {
  topLeft:     'absolute top-[-200px] left-[-200px] w-[600px] h-[600px] rounded-full bg-purple-700/20 blur-[120px] pointer-events-none',
  topRight:    'absolute top-[-150px] right-[-150px] w-[500px] h-[500px] rounded-full bg-purple-700/15 blur-[120px] pointer-events-none',
  bottomRight: 'absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] rounded-full bg-indigo-600/15 blur-[100px] pointer-events-none',
  bottomLeft:  'absolute bottom-[-100px] left-[-100px] w-[500px] h-[500px] rounded-full bg-purple-700/15 blur-[120px] pointer-events-none',
} as const

export const purpleArrow = 'w-4 h-4 [filter:invert(48%)_sepia(79%)_saturate(500%)_hue-rotate(230deg)_brightness(101%)_contrast(101%)]'
export const whiteArrow  = 'w-4 h-4 [filter:invert(1)]'