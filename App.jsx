import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Megaphone, Workflow, Palette, CalendarDays, LineChart, ArrowRight, Mail, Linkedin, Globe, Instagram } from 'lucide-react'

const gradient = 'bg-gradient-to-br from-[#4285F4] via-[#6F55E0] to-[#9C27B0]'
const textGradient = 'bg-clip-text text-transparent bg-gradient-to-r from-[#4285F4] via-[#6F55E0] to-[#9C27B0]'

export default function App() {
  const [submitted, setSubmitted] = useState(false)

  const services = useMemo(() => [
    {
      icon: Megaphone,
      title: 'Social Media Marketing',
      desc: 'Strategy, content creation, community growth, and paid social across Meta, TikTok & LinkedIn.',
      bullets: ['Content calendars', 'UGC-style assets', 'Paid social setup'],
    },
    {
      icon: Workflow,
      title: 'AI Automation',
      desc: 'Zapier + AI workflows that remove manual busywork: routing, approvals, and reporting.',
      bullets: ['Inbox → Notion tickets', 'Auto follow-ups', 'Dashboards'],
    },
    {
      icon: Palette,
      title: 'Branding & Design',
      desc: 'Logo systems, social aesthetics, and Canva kits so everything you publish feels on-brand.',
      bullets: ['Logo refresh', 'Canva templates', 'Brand guidelines'],
    },
    {
      icon: CalendarDays,
      title: 'Content Strategy',
      desc: 'Channel strategy, trend research, SEO-friendly captions, and publication rhythms that stick.',
      bullets: ['Monthly calendars', 'Series planning', 'Caption bank'],
    },
    {
      icon: LineChart,
      title: 'Consulting',
      desc: 'Audits, playbooks, and coaching to align brand, channels, and operations for growth.',
      bullets: ['Social audit', 'Automation roadmap', '90‑day plan'],
    },
  ], [])

  function handleSubmit(e) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const name = fd.get('name')
    const email = fd.get('email')
    const company = fd.get('company')
    const budget = fd.get('budget')
    const interest = fd.getAll('interest').join(', ')
    const message = fd.get('message')
    const body = encodeURIComponent(`Hi Lexium,\n\nName: ${name}\nEmail: ${email}\nCompany: ${company}\nBudget: ${budget}\nServices: ${interest}\n\nMessage:\n${message}`)
    window.location.href = `mailto:hello@lexium.studio?subject=New inquiry from ${name}&body=${body}`
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen w-full font-sans antialiased text-slate-900">
      {/* NAV */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/80 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <a href="#home" className="flex items-center gap-2">
            <div className={`h-7 w-7 rounded-xl ${gradient}`}></div>
            <span className={`text-xl font-semibold ${textGradient}`}>Lexium</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-700">
            <a href="#services" className="hover:text-slate-950">Services</a>
            <a href="#work" className="hover:text-slate-950">Results</a>
            <a href="#process" className="hover:text-slate-950">Process</a>
            <a href="#pricing" className="hover:text-slate-950">Packages</a>
            <a href="#faq" className="hover:text-slate-950">FAQ</a>
          </nav>
          <div className="hidden md:block">
            <a href="#contact" className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2 ${gradient} text-white shadow-lg shadow-indigo-300/20`}>
              Get a free audit <ArrowRight size={16}/>
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className={`relative overflow-hidden ${gradient} text-white`}>
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_30%_10%,rgba(255,255,255,0.25),rgba(255,255,255,0)_60%)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 relative">
          <motion.h1 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-4xl sm:text-6xl font-extrabold tracking-tight">
            Where <span className="opacity-95">Branding</span> Meets <span className="opacity-95">Automation</span>
          </motion.h1>
          <p className="mt-5 max-w-2xl text-lg/7 text-white/85">
            Lexium is a boutique digital partner blending social media strategy, creative design, and AI‑powered systems to help brands work less and grow more.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#contact" className="rounded-2xl bg-white text-slate-900 hover:bg-white/90 px-4 py-2 inline-flex items-center gap-2">Start a project <ArrowRight size={16}/></a>
            <a href="#services" className="rounded-2xl border border-white/70 text-white hover:bg-white/10 px-4 py-2 inline-flex items-center">See services</a>
          </div>
        </div>
      </section>

      {/* TRUST / OUTCOMES */}
      <section id="work" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { kpi: '+38%', label: 'avg. engagement in 60 days' },
              { kpi: '4.7×', label: 'best‑performing paid ROAS' },
              { kpi: '12h/wk', label: 'saved via automations' },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-slate-100 p-6 shadow-sm">
                <div className={`text-4xl font-bold ${textGradient}`}>{s.kpi}</div>
                <div className="mt-2 text-slate-600">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">What we do</h2>
          <p className="mt-2 text-slate-600 max-w-2xl">End‑to‑end help across social, brand and systems — so every post and process pushes growth.</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <motion.div whileHover={{ y: -3 }} key={s.title} className="rounded-2xl bg-white border border-slate-100 p-6 shadow-sm">
                <div className={`h-10 w-10 rounded-xl ${gradient} grid place-items-center text-white`}>
                  <s.icon size={20} />
                </div>
                <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-slate-600">{s.desc}</p>
                <ul className="mt-4 space-y-1">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm text-slate-600"><Check className="h-4 w-4 text-slate-400" />{b}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">How we work</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { title: 'Discover', desc: 'Goals, audience, assets, and systems.' },
              { title: 'Strategy', desc: 'Channel plan, brand voice, content map.' },
              { title: 'Build', desc: 'Design, copy, automations, and setup.' },
              { title: 'Launch', desc: 'Go‑live, tracking, quick optimizations.' },
              { title: 'Optimize', desc: 'Reporting, iteration, and growth sprints.' },
            ].map((p, i) => (
              <div key={p.title} className="rounded-2xl border border-slate-100 p-6">
                <div className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${gradient} text-white text-sm font-semibold`}>{i + 1}</div>
                <h3 className="mt-3 font-semibold">{p.title}</h3>
                <p className="mt-1 text-slate-600 text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Packages</h2>
          <p className="mt-2 text-slate-600 max-w-2xl">Transparent starting points — we customize every engagement after a quick audit.</p>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              { name: 'Starter', price: '$750+ / mo', perks: ['1–2 channels', 'Monthly calendar', 'Basic reporting'], cta: 'Request audit', featured: false },
              { name: 'Growth', price: '$1.8k+ / mo', perks: ['2–3 channels', 'Paid social setup', 'Automation basics', 'Bi‑weekly reporting'], cta: 'Book intro call', featured: true },
              { name: 'Scale', price: 'Custom', perks: ['Full social + ads', 'Advanced automations', 'Creative production', 'Weekly sprints'], cta: 'Design my plan', featured: false },
            ].map((tier) => (
              <div key={tier.name} className={`rounded-2xl border p-6 shadow-sm ${tier.featured ? 'border-transparent bg-white shadow-md' : 'border-slate-100 bg-white'}`}>
                <h3 className="text-xl font-semibold">{tier.name}</h3>
                <div className={`mt-2 text-3xl font-bold ${textGradient}`}>{tier.price}</div>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {tier.perks.map((p) => (<li key={p} className="flex items-center gap-2"><Check className="h-4 w-4 text-slate-400" />{p}</li>))}
                </ul>
                <a href="#contact" className={`mt-6 w-full rounded-xl ${gradient} text-white px-4 py-2 inline-flex justify-center`}>{tier.cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">FAQ</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {[
              { q: 'What industries do you specialize in?', a: 'Experience across wellness, education, real estate, and local services — but our playbooks work for any brand with a clear audience.' },
              { q: 'Do you offer one‑time projects?', a: 'Yes — audits, brand kits, landing pages, and automation builds are common one‑offs. Ongoing retainers are available after launch.' },
              { q: 'Which tools do you use?', a: 'Meta/TikTok/LinkedIn, Canva, Notion, Zapier, Google Analytics/Looker Studio, and modern web builders like Carrd, Notion and Shopify.' },
              { q: 'How quickly can we start?', a: 'Most projects kick off within 1–2 weeks after a quick discovery call and an audit to scope your goals.' },
            ].map((i) => (
              <div key={i.q} className="rounded-2xl border border-slate-100 p-6">
                <h3 className="font-semibold">{i.q}</h3>
                <p className="mt-2 text-slate-600 text-sm">{i.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-10 bg-[radial-gradient(40%_40%_at_80%_20%,#9C27B0,transparent_60%)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-1">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Let’s build something smarter</h2>
              <p className="mt-3 text-slate-600">Tell us about your brand and goals. We’ll send a free mini‑audit and a simple plan to start.</p>
              <div className="mt-6 space-y-3 text-slate-700">
                <div className="flex items-center gap-3"><Mail className="h-5 w-5 text-slate-400"/> hello@lexium.studio</div>
                <div className="flex items-center gap-3"><Globe className="h-5 w-5 text-slate-400"/> lexium.studio</div>
                <div className="flex items-center gap-3"><Linkedin className="h-5 w-5 text-slate-400"/> linkedin.com/company/lexium</div>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="lg:col-span-2 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Name</label>
                  <input name="name" required className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300"/>
                </div>
                <div>
                  <label className="text-sm font-medium">Email</label>
                  <input type="email" name="email" required className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300"/>
                </div>
                <div>
                  <label className="text-sm font-medium">Company</label>
                  <input name="company" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300"/>
                </div>
                <div>
                  <label className="text-sm font-medium">Budget (monthly)</label>
                  <select name="budget" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300">
                    <option value="Undisclosed">Undisclosed</option>
                    <option value="$500–$1k">$500–$1k</option>
                    <option value="$1k–$2k">$1k–$2k</option>
                    <option value="$2k–$5k">$2k–$5k</option>
                    <option value="$5k+">$5k+</option>
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label className="text-sm font-medium">I'm interested in</label>
                <div className="mt-2 grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {['Social Media', 'Automation', 'Branding & Design', 'Content Strategy', 'Consulting'].map((opt) => (
                    <label key={opt} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm">
                      <input type="checkbox" name="interest" value={opt} /> {opt}
                    </label>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <label className="text-sm font-medium">Message</label>
                <textarea name="message" rows={5} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300" placeholder="Tell us about your goals, timeline, and channels…"/>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4">
                <button type="submit" className={`rounded-2xl ${gradient} text-white px-6 py-2`}>Send inquiry</button>
                {submitted && (<p className="text-sm text-slate-600">Thanks! Your email client should open. If not, write us at <span className="underline">hello@lexium.studio</span>.</p>)}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className={`h-6 w-6 rounded-lg ${gradient}`}></div>
            <span className="font-semibold">Lexium</span>
          </div>
        <p className="text-sm text-slate-500">© {new Date().getFullYear()} Lexium. All rights reserved.</p>
          <div className="flex items-center gap-4 text-slate-500">
            <a href="#" aria-label="Instagram"><Instagram className="h-5 w-5"/></a>
            <a href="#" aria-label="LinkedIn"><Linkedin className="h-5 w-5"/></a>
            <a href="#" aria-label="Website"><Globe className="h-5 w-5"/></a>
          </div>
        </div>
      </footer>
    </div>
  )
}
