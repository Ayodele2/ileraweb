// src/utils/constants.ts

export interface NavLink {
  label: string
  href: string
}

export interface Stat {
  label: string
  icon: string
  alt: string
  title: string
  description: string
}

export interface Feature {
  icon: string
  title: string
  description: string
}

export interface TeamMember {
  name: string
  role: string
  bio: string
  avatar: string
  twitter: string
  linkedin: string
}

export interface FooterLink {
  label: string
  href: string
}

export interface Social {
  icon: string
  label: string
  href: string
}

// ── Navbar ──────────────────────────────────
export const NAV_LINKS: NavLink[] = [
  { label: 'Features',      href: '/Features.tsx' },
  { label: 'How It Works',  href: '#how-it-works' },
  { label: 'Why ILERA',     href: '#why-ilera' },
  { label: 'For Providers', href: '#providers' },
  { label: 'About Us',      href: '#about' },
]

// ── Home stats bar ───────────────────────────
export const STATS: Stat[] = [
  { label: '24/7',   icon: 'clock.png',  alt: 'clock',  title: 'Always Available', description: 'Get health support anytime, anywhere around the clock.' },
  { label: 'AI',     icon: 'brain.png',  alt: 'brain',  title: 'AI-Powered',       description: 'Smart insights driven by advanced health intelligence.' },
  { label: 'Fast',   icon: 'bolt.png',   alt: 'bolt',   title: 'Instant Responses',description: 'Real-time answers to your health questions in seconds.' },
  { label: 'Secure', icon: 'secure.png', alt: 'secure', title: 'Private & Secure', description: 'Your health data stays encrypted and confidential.' },
]

// ── Features ─────────────────────────────────
export const FEATURES: Feature[] = [
  { icon: 'talk.png',    title: 'AI Symptom Checker',   description: 'Describe your symptoms and get instant, intelligent health insights powered by AI.' },
  { icon: 'secure.png',  title: 'Risk Assessment',       description: 'Our AI detects risk levels and warns you of red flags before they escalate.' },
  { icon: 'point.png',   title: 'Nearby Care',           description: 'Find the closest clinics, pharmacies, and hospitals near you in real time.' },
  { icon: 'profile.png', title: 'Talk to a Doctor',      description: 'Consult with licensed doctors anytime, anywhere — from the comfort of your phone.' },
  { icon: 'list.png',    title: 'Digital Prescription',  description: 'Get digital prescriptions and access your full health history easily.' },
  { icon: 'card.png',    title: 'Transparent Billing',   description: 'Know the cost before you pay. No hidden charges, ever.' },
]

// ── Team ─────────────────────────────────────
export const TEAM: TeamMember[] = [
  { name: 'Dr. Titi Emmanuel',  role: 'Chief Medical Officer',   bio: 'Board-certified physician with 12 years in digital health and AI-assisted diagnostics.',              avatar: 'mayor.png', twitter: '#', linkedin: '#' },
  { name: 'Akinteye Mayowa',   role: 'CEO & Co-Founder',        bio: 'Serial healthtech entrepreneur passionate about making quality healthcare accessible to all.',         avatar: 'mayor.png', twitter: '#', linkedin: '#' },
  { name: 'Bendict Ogar',     role: 'Head of AI & Engineering',bio: "ML researcher and engineer building the intelligence layer that powers ILERA's symptom engine.",       avatar: 'ben.png', twitter: '#', linkedin: '#' },
  { name: 'Akinteeye Dunnie',    role: 'Head of Design',          bio: 'UX designer focused on creating health experiences that feel human, calm, and trustworthy.',           avatar: 'mayor.png', twitter: '#', linkedin: '#' },
]

// ── Footer ────────────────────────────────────
export const FOOTER_LINKS: Record<string, FooterLink[]> = {
  Product: [
    { label: 'Features',      href: '#features' },
    { label: 'How it Works',  href: '#how-it-works' },
    { label: 'Pricing',       href: '#pricing' },
    { label: 'Download',      href: '#download' },
  ],
  Company: [
    { label: 'About Us',      href: '#about' },
    { label: 'Meet the Team', href: '#team' },
    { label: 'Careers',       href: '#' },
    { label: 'Press',         href: '#' },
  ],
  Support: [
    { label: 'Help Center',      href: '#' },
    { label: 'Contact Us',       href: '#' },
    { label: 'Privacy Policy',   href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
}

export const SOCIALS: Social[] = [
  { icon: 'twitter.png',   label: 'Twitter',   href: '#' },
  { icon: 'linkedin.png',  label: 'LinkedIn',  href: '#' },
  { icon: 'instagram.png', label: 'Instagram', href: '#' },
  { icon: 'facebook.png',  label: 'Facebook',  href: '#' },
]