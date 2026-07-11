import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef } from 'react'

export const Route = createFileRoute('/')({
  component: InsightsHomepage,
})

/* ─── NAVBAR ───────────────────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const links = ['Home', 'Services', 'About', 'Team', 'Contact']

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase())
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 border-b border-gray-100 shadow-sm'
          : 'bg-white/80'
      }`}
      style={{ backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollTo('home') }} className="flex items-center gap-2">
            <img src="/logo.png" alt="INSIGHTS" className="h-9 w-9 object-contain" />
            <span className="text-lg font-bold tracking-wider text-black">INSIGHTS</span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className="text-sm font-medium text-gray-600 hover:text-black transition-colors tracking-wide"
              >
                {link}
              </button>
            ))}
            <button
              onClick={() => scrollTo('Contact')}
              className="text-sm font-semibold px-5 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition-colors tracking-wide"
            >
              Get Started
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-5 flex flex-col gap-1">
              <span className={`block h-0.5 bg-black transition-all ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
              <span className={`block h-0.5 bg-black transition-all ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 bg-black transition-all ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-3">
          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-sm font-medium text-gray-700 hover:text-black text-left py-2 border-b border-gray-50 tracking-wide"
            >
              {link}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}

/* ─── HERO ──────────────────────────────────────────────────────────────── */
function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col bg-white pt-16">
      {/* Top: Text content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-20 pb-16 max-w-4xl mx-auto w-full">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 bg-gray-50 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-black inline-block" />
          <span className="text-xs font-semibold tracking-widest text-gray-600 uppercase">Sports Analytics & Management</span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-black leading-[1.05] mb-6">
          Insights Today,<br />
          <span className="relative inline-block">
            Champions
            <svg className="absolute -bottom-2 left-0 w-full" height="6" viewBox="0 0 300 6" fill="none">
              <path d="M0 3 Q150 6 300 3" stroke="#0a0a0a" strokeWidth="2.5" fill="none" />
            </svg>
          </span>{' '}
          Tomorrow
        </h1>

        <p className="text-lg sm:text-xl text-gray-500 font-light max-w-2xl leading-relaxed mb-10">
          Reach New Heights — where data-driven intelligence meets elite sports performance.
          We transform raw analytics into championship strategies.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3.5 bg-black text-white text-sm font-semibold rounded-full hover:bg-gray-800 transition-colors tracking-wide"
          >
            Explore Services
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3.5 bg-white text-black text-sm font-semibold rounded-full border border-gray-200 hover:border-black transition-colors tracking-wide"
          >
            Get In Touch
          </button>
        </div>
      </div>

      {/* Hero image — full width centerpiece */}
      <div className="relative w-full flex-1 min-h-[400px] lg:min-h-[500px]">
        <div className="absolute inset-x-0 top-0 bottom-0 overflow-hidden">
          <img
            src="/hero-bg.png"
            alt="Analytics Dashboard"
            className="w-full h-full object-cover object-top"
          />
          {/* Fade bottom */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" />
        </div>
      </div>

      {/* Data viz accent bar */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Data Driven Insights', icon: '◈' },
            { label: 'Performance Excellence', icon: '⬡' },
            { label: 'Talent Development', icon: '◇' },
            { label: 'Strategic Partnerships', icon: '⬟' },
          ].map((item) => (
            <div
              key={item.label}
              className="service-card flex flex-col items-center text-center p-5 rounded-2xl border border-gray-100 bg-white hover:bg-gray-50"
            >
              <span className="text-2xl mb-3 text-black">{item.icon}</span>
              <span className="text-xs font-semibold text-gray-700 tracking-wide">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── ABOUT ─────────────────────────────────────────────────────────────── */
function AboutSection() {
  return (
    <section id="about" className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="block section-line bg-white mb-6" />
            <h2 className="text-4xl lg:text-5xl font-black tracking-tight leading-tight mb-6">
              About<br />INSIGHTS
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Insights is a premier sports consultancy and management firm dedicated to elevating the professional sports landscape. We specialize in data-driven performance analysis, strategic talent management, and holistic player development.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mt-4">
              By leveraging advanced analytics and expert guidance, we empower athletes, coaches, and clubs to realize their full potential through innovation, precision, and strategic insight.
            </p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-8 px-7 py-3 border border-white text-white text-sm font-semibold rounded-full hover:bg-white hover:text-black transition-colors tracking-wide"
            >
              Work With Us
            </button>
          </div>

          {/* Data visualization panel */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: '85+', label: 'Countries Covered' },
              { value: '2,450+', label: 'Players Scouted' },
              { value: '180+', label: 'Successful Placements' },
              { value: '120+', label: 'Club Partners' },
            ].map((stat) => (
              <div key={stat.label} className="p-6 rounded-2xl border border-white/10 bg-white/5">
                <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── GAUGE ──────────────────────────────────────────────────────────────── */
function RadialGauge({ percent, label }: { percent: number; label: string }) {
  const r = 45
  const circumference = 2 * Math.PI * r
  const dashOffset = circumference - (percent / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-2">
      <svg width="110" height="110" viewBox="0 0 110 110">
        <circle cx="55" cy="55" r={r} fill="none" stroke="#f0f0f0" strokeWidth="8" />
        <circle
          cx="55" cy="55" r={r}
          fill="none"
          stroke="#0a0a0a"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 55 55)"
          style={{ transition: 'stroke-dashoffset 1.5s ease' }}
        />
        <text x="55" y="55" textAnchor="middle" dominantBaseline="middle" className="text-sm font-black" fill="#0a0a0a" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: '16px' }}>
          {percent}%
        </text>
      </svg>
      <span className="text-xs font-semibold text-gray-600 tracking-wide text-center">{label}</span>
    </div>
  )
}

/* ─── PERFORMANCE ANALYSIS SECTION ──────────────────────────────────────── */
function PerformanceSection() {
  const services = [
    {
      icon: '◈',
      title: 'Precision Technical Analysis',
      desc: 'Comprehensive evaluation to enhance individual skills and on-pitch efficiency.',
    },
    {
      icon: '⬡',
      title: 'Tactical Assessment',
      desc: 'Identifying tactical strengths and weaknesses via advanced data tracking and video analysis.',
    },
    {
      icon: '◇',
      title: 'Strategic Analytical Roadmaps',
      desc: 'Providing data-backed feedback and reports to guide technical improvement.',
    },
    {
      icon: '⊕',
      title: 'Sports Nutrition',
      desc: 'Specialized monitoring and customized nutritional programs to optimize performance and recovery.',
    },
    {
      icon: '◉',
      title: 'Sports Psychology',
      desc: 'Expert mental support to build resilience, enhance focus, and manage performance pressure.',
    },
  ]

  return (
    <section id="services" className="py-24 bg-white grid-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-12">
          <span className="section-line" />
          <div className="flex flex-col md:flex-row md:items-end gap-6 justify-between">
            <div>
              <span className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-3 block">01 / Services</span>
              <h2 className="text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                Performance Analysis &<br />Technical Development
              </h2>
            </div>
            <p className="text-gray-500 max-w-sm text-base leading-relaxed">
              Focusing on the science of the game to refine technical execution and athlete well-being.
            </p>
          </div>
        </div>

        {/* Stats row */}
        <div className="flex flex-wrap justify-center gap-12 py-10 mb-14 border-y border-gray-100">
          <RadialGauge percent={87} label="Pass Accuracy" />
          <RadialGauge percent={76} label="Duel Success" />
          <div className="flex flex-col items-center gap-2">
            <div className="w-[110px] h-[110px] flex items-center justify-center">
              <span className="text-4xl font-black text-black">9.2</span>
            </div>
            <span className="text-xs font-semibold text-gray-600 tracking-wide">Match Rating</span>
          </div>
        </div>

        {/* Service cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <div key={s.title} className="service-card p-6 rounded-2xl border border-gray-100 bg-white">
              <span className="text-2xl mb-4 block">{s.icon}</span>
              <h3 className="text-base font-bold mb-2 tracking-tight">{s.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── TALENT SCOUTING SECTION ────────────────────────────────────────────── */
function TalentSection() {
  const mainServices = [
    {
      title: 'Advanced Elite Scouting',
      desc: 'Data-driven operations focused on discovering and tracking emerging global talents.',
      tags: ['Global Reach', 'Data Analytics', 'Talent Tracking', 'Detailed Reports'],
    },
    {
      title: 'Professional Matchmaking',
      desc: 'Expertly connecting players, coaches, and clubs for the perfect career fit.',
      tags: ['Player Network', 'Club Network', 'Coach Network', 'Perfect Match'],
    },
    {
      title: 'Recruitment Strategy',
      desc: 'Strategic consultancy for clubs to support efficient and competitive signing decisions.',
      tags: ['Market Analysis', 'Player Evaluation', 'Risk Assessment', 'Smart Signing Decisions'],
    },
  ]

  const stats = [
    { value: '85+', label: 'Countries Covered' },
    { value: '2,450+', label: 'Players Scouted' },
    { value: '180+', label: 'Successful Placements' },
    { value: '120+', label: 'Club Partners' },
  ]

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-12">
          <span className="section-line" />
          <div className="flex flex-col md:flex-row md:items-end gap-6 justify-between">
            <div>
              <span className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-3 block">02 / Services</span>
              <h2 className="text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                Talent Scouting &<br />Recruitment Management
              </h2>
            </div>
            <p className="text-gray-500 max-w-sm text-base leading-relaxed">
              Connecting elite talent with the right opportunities to build championship-winning teams.
            </p>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {stats.map((s) => (
            <div key={s.label} className="p-6 rounded-2xl bg-white border border-gray-100 text-center">
              <div className="text-3xl font-black text-black mb-1">{s.value}</div>
              <div className="text-xs text-gray-500 font-medium tracking-wide">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Service cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {mainServices.map((s, i) => (
            <div key={s.title} className="service-card p-7 rounded-2xl border border-gray-100 bg-white">
              <div className="text-xs font-bold text-gray-300 tracking-widest mb-4">0{i + 1}</div>
              <h3 className="text-lg font-bold mb-3 tracking-tight">{s.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-5">{s.desc}</p>
              <div className="flex flex-wrap gap-2">
                {s.tags.map((tag) => (
                  <span key={tag} className="text-xs px-3 py-1 rounded-full bg-gray-50 border border-gray-100 text-gray-600 font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── MEDIA MANAGEMENT SECTION ────────────────────────────────────────────── */
function MediaSection() {
  const stats = [
    { value: '1,250+', label: 'Videos Produced' },
    { value: '300+', label: 'Athletes Represented' },
    { value: '870+', label: 'Highlight Reels Delivered' },
    { value: '500+', label: 'Global Scouts Reached' },
  ]

  const services = [
    {
      icon: '▶',
      title: 'Professional Video Scouting',
      desc: 'Creating detailed, expert-led video scouting reports that analyze player movements, decision-making, and tactical awareness for recruiters.',
    },
    {
      icon: '◈',
      title: 'Cinematic Portfolio Production',
      desc: "High-end visual storytelling that showcases an athlete's unique journey and capabilities.",
    },
    {
      icon: '⬡',
      title: 'Digital Branding',
      desc: 'Complete management of personal brands and digital presence for professional athletes.',
    },
    {
      icon: '◉',
      title: 'High-Impact Highlight Reels',
      desc: 'Specialized video edits tailored to capture the attention of top-tier global scouts and agencies.',
    },
  ]

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-12">
          <span className="section-line" />
          <div className="flex flex-col md:flex-row md:items-end gap-6 justify-between">
            <div>
              <span className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-3 block">03 / Services</span>
              <h2 className="text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                Media Management &<br />Professional Production
              </h2>
            </div>
            <p className="text-gray-500 max-w-sm text-base leading-relaxed">
              Crafting compelling digital identities and professional visual scouting reports.
            </p>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {stats.map((s) => (
            <div key={s.label} className="p-6 rounded-2xl bg-gray-50 border border-gray-100 text-center">
              <div className="text-3xl font-black text-black mb-1">{s.value}</div>
              <div className="text-xs text-gray-500 font-medium tracking-wide">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Service cards — 2x2 grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {services.map((s) => (
            <div key={s.title} className="service-card p-7 rounded-2xl border border-gray-100 bg-white flex gap-5">
              <div className="text-xl flex-shrink-0 w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center">
                {s.icon}
              </div>
              <div>
                <h3 className="text-base font-bold mb-2 tracking-tight">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── TEAM SECTION ────────────────────────────────────────────────────────── */
function TeamSection() {
  const team = [
    {
      name: 'Abdelrahman Ibrahim',
      role: 'Founder & CEO',
      company: 'Insights',
      email: 'Abdelrahman.i@icloud.com',
      phone: '+20 106 508 7512',
      initial: 'AI',
    },
    {
      name: 'Ahmed Gameel',
      role: 'Operation Manager & Head of Video Analysis',
      company: 'Department',
      email: 'ahmed.gz594@gmail.com',
      phone: '+20 120 385 5535',
      initial: 'AG',
    },
  ]

  return (
    <section id="team" className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-14">
          <span className="block w-12 h-0.5 bg-white mb-6" />
          <span className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-3 block">Our Team</span>
          <h2 className="text-4xl lg:text-5xl font-black tracking-tight">
            The People Behind<br />the Analysis
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {team.map((member) => (
            <div
              key={member.name}
              className="p-8 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/8 transition-colors"
            >
              {/* Avatar */}
              <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-6">
                <span className="text-black font-black text-lg tracking-tight">{member.initial}</span>
              </div>
              <h3 className="text-xl font-black mb-1">{member.name}</h3>
              <p className="text-sm text-gray-400 font-medium mb-6">{member.role}</p>

              <div className="flex flex-col gap-2">
                <a href={`mailto:${member.email}`} className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-xs">✉</span> {member.email}
                </a>
                <a href={`tel:${member.phone.replace(/\s/g, '')}`} className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                  <span className="text-xs">✆</span> {member.phone}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── CONTACT SECTION ────────────────────────────────────────────────────── */
function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    const data = new FormData(form)

    try {
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as any).toString(),
      })
      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-24 bg-white grid-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <span className="section-line" />
            <span className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-3 block">Contact</span>
            <h2 className="text-4xl lg:text-5xl font-black tracking-tight leading-tight mb-6">
              Let's Reach<br />New Heights
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-10">
              Ready to elevate your game? Reach out and let's discuss how INSIGHTS can help you achieve your full potential.
            </p>

            <div className="flex flex-col gap-4">
              <a href="mailto:insightsanalysis1@gmail.com" className="flex items-center gap-3 text-sm text-gray-600 hover:text-black transition-colors">
                <div className="w-9 h-9 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-base">✉</div>
                insightsanalysis1@gmail.com
              </a>
              <a href="https://www.facebook.com/share/1DtP1g3ckv/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-gray-600 hover:text-black transition-colors">
                <div className="w-9 h-9 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-base">f</div>
                Insights Analysis
              </a>
              <a href="https://instagram.com/insights_eg" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-gray-600 hover:text-black transition-colors">
                <div className="w-9 h-9 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-base">◉</div>
                @insights_eg
              </a>
            </div>
          </div>

          {/* Form */}
          <div>
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-center p-8 rounded-2xl border border-gray-100 bg-gray-50">
                <span className="text-4xl mb-4">✓</span>
                <h3 className="text-xl font-black mb-2">Message Sent</h3>
                <p className="text-gray-500 text-sm">We'll be in touch shortly. Thank you for reaching out!</p>
                <button onClick={() => setStatus('idle')} className="mt-6 text-sm font-semibold underline text-gray-600 hover:text-black">
                  Send another
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                name="contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="flex flex-col gap-4"
              >
                <input type="hidden" name="form-name" value="contact" />
                <div style={{ display: 'none' }}>
                  <input name="bot-field" />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your full name"
                    className="form-input w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:border-black transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="your@email.com"
                    className="form-input w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:border-black transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">Message</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="How can we help you reach new heights?"
                    className="form-input w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:border-black transition-colors resize-none"
                  />
                </div>

                {status === 'error' && (
                  <p className="text-sm text-red-500">Something went wrong. Please try again.</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="px-7 py-3.5 bg-black text-white text-sm font-semibold rounded-full hover:bg-gray-800 transition-colors tracking-wide disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── FOOTER ────────────────────────────────────────────────────────────── */
function Footer() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="bg-black text-white py-14">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <img src="/logo.png" alt="INSIGHTS" className="h-8 w-8 object-contain" />
              <span className="text-base font-bold tracking-wider">INSIGHTS</span>
            </div>
            <p className="text-sm text-gray-500 max-w-xs leading-relaxed">Reach New Heights — premier sports analytics & player management consultancy.</p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-gray-600 uppercase tracking-widest mb-1">Navigation</span>
            {[['home', 'Home'], ['services', 'Services'], ['about', 'About'], ['team', 'Team'], ['contact', 'Contact']].map(([id, label]) => (
              <button key={id} onClick={() => scrollTo(id)} className="text-sm text-gray-400 hover:text-white transition-colors text-left">
                {label}
              </button>
            ))}
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-gray-600 uppercase tracking-widest mb-1">Get In Touch</span>
            <a href="mailto:insightsanalysis1@gmail.com" className="text-sm text-gray-400 hover:text-white transition-colors">insightsanalysis1@gmail.com</a>
            <a href="https://www.facebook.com/share/1DtP1g3ckv/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors">Facebook: Insights Analysis</a>
            <a href="https://instagram.com/insights_eg" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors">Instagram: @insights_eg</a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <span className="text-xs text-gray-600">© {new Date().getFullYear()} INSIGHTS. All rights reserved.</span>
          <span className="text-xs text-gray-600 italic">Insights Today, Champions Tomorrow.</span>
        </div>
      </div>
    </footer>
  )
}

/* ─── PAGE ────────────────────────────────────────────────────────────── */
function InsightsHomepage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <PerformanceSection />
      <TalentSection />
      <MediaSection />
      <TeamSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
