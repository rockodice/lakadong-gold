'use client'
import { useState } from 'react'

const NAV_LINKS = ['Products', 'Why Lakadong', 'Who We Serve', 'Contact']

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0E0900]/95 backdrop-blur-md border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5">
          <span className="text-2xl">🌿</span>
          <span className="text-white font-semibold tracking-tight">Lakadong<span className="text-[#F0C060]"> Gold</span></span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/\s+/g,'-')}`}
              className="text-sm text-zinc-400 hover:text-[#F0C060] transition-colors">
              {l}
            </a>
          ))}
        </div>
        <a href="#contact"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2 bg-[#C9922A] hover:bg-[#F0C060] text-black text-sm font-semibold rounded-full transition-colors">
          Request B2B Access
        </a>
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white p-2">
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-[#0E0900] border-t border-white/[0.06] px-6 py-4 space-y-3">
          {NAV_LINKS.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/\s+/g,'-')}`}
              onClick={() => setMenuOpen(false)}
              className="block text-sm text-zinc-300 hover:text-[#F0C060] py-1">
              {l}
            </a>
          ))}
          <a href="#contact"
            className="block text-center mt-3 px-5 py-2.5 bg-[#C9922A] text-black text-sm font-semibold rounded-full">
            Request B2B Access
          </a>
        </div>
      )}
    </nav>
  )
}

function Hero() {
  return (
    <section className="relative min-h-screen bg-[#0E0900] flex items-center overflow-hidden pt-16">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{backgroundImage:'radial-gradient(circle at 25% 50%, #F0C060 0%, transparent 60%), radial-gradient(circle at 75% 20%, #C9922A 0%, transparent 50%)'}} />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9922A]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-24 md:py-36">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#C9922A]/15 border border-[#C9922A]/30 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F0C060] animate-pulse" />
            <span className="text-[#F0C060] text-xs font-medium tracking-widest uppercase">B2B Distribution Only</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.05] mb-6">
            The world's{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C9922A] via-[#F0C060] to-[#C9922A]">
              most potent
            </span>{' '}
            turmeric.
          </h1>

          <p className="text-xl md:text-2xl text-zinc-400 leading-relaxed mb-10 max-w-2xl">
            Lakadong turmeric from Meghalaya, India — with 6–9% curcumin content.
            The global average is 3%. We source direct and distribute wholesale to
            brands that demand the difference.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C9922A] hover:bg-[#F0C060] text-black font-semibold rounded-full text-base transition-all hover:scale-[1.02]">
              Request Wholesale Pricing
              <span>→</span>
            </a>
            <a href="#why-lakadong"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/10 text-zinc-300 hover:text-white hover:border-white/30 rounded-full text-base transition-colors">
              Why Lakadong?
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Stats() {
  const stats = [
    { value: '6–9%', label: 'Curcumin Content', sub: 'vs. 3% industry average' },
    { value: '2×', label: 'More Potent', sub: 'than standard turmeric' },
    { value: 'Direct', label: 'Farm Sourcing', sub: 'Meghalaya, India' },
    { value: 'B2B', label: 'Wholesale Only', sub: 'MOQ from 25kg' },
  ]
  return (
    <section className="bg-[#1C1400] border-y border-[#C9922A]/20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map(s => (
          <div key={s.label} className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#F0C060] mb-1">{s.value}</div>
            <div className="text-sm font-semibold text-white mb-0.5">{s.label}</div>
            <div className="text-xs text-zinc-500">{s.sub}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Products() {
  const products = [
    {
      emoji: '🌿',
      name: 'Lakadong Whole Root',
      desc: 'Freshly dried whole root, hand-selected from certified farms. Ideal for extraction or specialty food applications.',
      specs: ['Curcumin: 6–9%', 'Moisture: <12%', 'Minimum Order: 25kg', 'Shelf Life: 24 months'],
    },
    {
      emoji: '✨',
      name: 'Lakadong Gold Powder',
      desc: 'Fine-milled to 200 mesh, lab-tested for curcumin purity. Ready for supplement, beverage, or food manufacturing.',
      specs: ['Curcumin: 6–9%', 'Mesh: 200 (40µm)', 'Minimum Order: 10kg', 'Certifications: Organic, Non-GMO'],
    },
    {
      emoji: '⚗️',
      name: 'Standardized Extract',
      desc: '95% curcuminoid extract, solvent-free CO₂ process. For brands requiring clinical-grade label claims.',
      specs: ['Curcuminoids: 95%', 'Process: CO₂ / Ethanol', 'Min Order: 5kg', 'COA provided per lot'],
    },
    {
      emoji: '🏷️',
      name: 'Private Label',
      desc: 'Finished product under your brand — capsules, pouches, sticks, or bulk. Formulation support included.',
      specs: ['All formats available', 'Custom formulations', 'Min Order: 1,000 units', 'Turnkey packaging'],
    },
  ]
  return (
    <section id="products" className="py-24 bg-[#FEFCF5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-14">
          <div className="text-xs font-semibold text-[#C9922A] uppercase tracking-widest mb-3">Product Line</div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0E0900] mb-4">From root to ready.</h2>
          <p className="text-lg text-zinc-500 max-w-xl">
            Every SKU starts with the same Lakadong harvest. You choose how far down the value chain you want to go.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map(p => (
            <div key={p.name}
              className="bg-white border border-[#E8D9B0] rounded-2xl p-8 hover:border-[#C9922A]/50 hover:shadow-lg hover:shadow-[#C9922A]/5 transition-all">
              <div className="text-4xl mb-4">{p.emoji}</div>
              <h3 className="text-xl font-bold text-[#0E0900] mb-2">{p.name}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed mb-5">{p.desc}</p>
              <ul className="space-y-1.5">
                {p.specs.map(s => (
                  <li key={s} className="flex items-center gap-2 text-sm text-zinc-600">
                    <span className="text-[#C9922A] text-xs">◆</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function WhyLakadong() {
  const points = [
    {
      title: 'Highest curcumin in the world',
      body: 'Lakadong turmeric from the Jaintia Hills of Meghalaya consistently tests at 6–9% curcumin. Commercial turmeric averages 3%. That\'s the difference between a label claim and a clinical outcome.',
    },
    {
      title: 'Terroir-driven quality',
      body: 'The volcanic soil and altitude of Meghalaya produce a root unlike any other. It\'s not a process — it\'s geography. No other turmeric replicates it.',
    },
    {
      title: 'Direct farm relationships',
      body: 'We work directly with smallholder farmers, bypassing commodity markets. Traceability to the source, consistent quality, fair pricing — and you get the margin that usually goes to middlemen.',
    },
    {
      title: 'Lab-verified every lot',
      body: 'HPLC testing on every batch. Full Certificate of Analysis provided. Heavy metals, pesticides, microbials — all tested. Your compliance team will thank you.',
    },
  ]
  return (
    <section id="why-lakadong" className="py-24 bg-[#0E0900]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-14">
          <div className="text-xs font-semibold text-[#F0C060] uppercase tracking-widest mb-3">The Difference</div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Not all turmeric is equal.</h2>
          <p className="text-lg text-zinc-400 max-w-xl">
            Most turmeric on the market is commodity. Lakadong is the exception — and that exception compounds across your entire product line.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {points.map((p, i) => (
            <div key={p.title}
              className="bg-[#1C1400] border border-[#C9922A]/20 rounded-2xl p-8 hover:border-[#C9922A]/50 transition-colors">
              <div className="text-[#F0C060]/50 text-sm font-mono mb-4">0{i + 1}</div>
              <h3 className="text-xl font-bold text-white mb-3">{p.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>

        {/* Curcumin comparison bar */}
        <div className="mt-12 bg-[#1C1400] border border-[#C9922A]/20 rounded-2xl p-8">
          <h3 className="text-white font-semibold mb-6">Curcumin Content Comparison</h3>
          <div className="space-y-4">
            {[
              { label: 'Lakadong Gold (ours)', pct: 85, display: '6–9%', highlight: true },
              { label: 'Premium Indian', pct: 40, display: '3.5–4%', highlight: false },
              { label: 'Commercial Standard', pct: 30, display: '2.5–3%', highlight: false },
              { label: 'Chinese/Generic', pct: 20, display: '1.5–2%', highlight: false },
            ].map(row => (
              <div key={row.label} className="flex items-center gap-4">
                <div className="w-36 text-sm text-zinc-400 shrink-0">{row.label}</div>
                <div className="flex-1 bg-[#0E0900] rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${row.highlight ? 'bg-gradient-to-r from-[#C9922A] to-[#F0C060]' : 'bg-zinc-700'}`}
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
                <div className={`text-sm font-semibold w-16 text-right ${row.highlight ? 'text-[#F0C060]' : 'text-zinc-500'}`}>
                  {row.display}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function WhoWeServe() {
  const segments = [
    { emoji: '💊', title: 'Supplement Brands', desc: 'Higher curcumin per capsule. Less filler needed. Better label claims. Same or lower formulation cost.' },
    { emoji: '🥤', title: 'Beverage Manufacturers', desc: 'Golden lattes, functional shots, adaptogen blends — Lakadong delivers color and potency without artificial enhancement.' },
    { emoji: '🍫', title: 'Food Brands', desc: 'Chocolate, snacks, condiments, baking — turmeric as a real ingredient, not an afterthought.' },
    { emoji: '🏪', title: 'Private Label / Contract Mfg.', desc: 'We can supply your contract manufacturer or work direct with you on formulation and finished goods.' },
    { emoji: '🌿', title: 'Wellness & Ayurvedic Brands', desc: 'The most authentic Ayurvedic ingredient, sourced right. For brands where provenance is part of the product.' },
    { emoji: '🔬', title: 'Clinical Nutrition', desc: 'Research-grade supply with full traceability, third-party testing, and documentation for clinical or medical food applications.' },
  ]
  return (
    <section id="who-we-serve" className="py-24 bg-[#FEFCF5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-14">
          <div className="text-xs font-semibold text-[#C9922A] uppercase tracking-widest mb-3">Who We Work With</div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0E0900] mb-4">Built for brands that care about the source.</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {segments.map(s => (
            <div key={s.title}
              className="bg-white border border-[#E8D9B0] rounded-2xl p-7 hover:border-[#C9922A]/40 hover:shadow-md transition-all">
              <div className="text-3xl mb-3">{s.emoji}</div>
              <h3 className="text-base font-bold text-[#0E0900] mb-2">{s.title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', product: '', volume: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // For now just show success state — can wire to Formspree/Resend later
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-24 bg-[#1C1400]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="text-xs font-semibold text-[#F0C060] uppercase tracking-widest mb-3">Get Started</div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">Request wholesale access.</h2>
            <p className="text-lg text-zinc-400 leading-relaxed mb-8">
              We work B2B only. Tell us what you're building and we'll come back with pricing, samples, and availability within 24 hours.
            </p>
            <div className="space-y-5">
              {[
                { icon: '📦', title: 'MOQ from 10kg', sub: 'Powder and whole root. Extract from 5kg.' },
                { icon: '📋', title: 'Full documentation', sub: 'COA, spec sheets, origin certificates on every order.' },
                { icon: '🚚', title: 'Global shipping', sub: 'DDP and FOB terms available. Customs clearance support.' },
              ].map(item => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#C9922A]/10 border border-[#C9922A]/20 flex items-center justify-center text-lg shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{item.title}</div>
                    <div className="text-sm text-zinc-500">{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0E0900] border border-[#C9922A]/20 rounded-2xl p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">🌿</div>
                <h3 className="text-xl font-bold text-white mb-2">We'll be in touch.</h3>
                <p className="text-zinc-400 text-sm">Usually within 24 hours. Keep an eye on your inbox.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wider mb-1.5">Name *</label>
                    <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                      className="w-full bg-[#1C1400] border border-white/[0.08] text-white rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9922A]/50 placeholder-zinc-600"
                      placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wider mb-1.5">Company *</label>
                    <input required value={form.company} onChange={e => setForm({...form, company: e.target.value})}
                      className="w-full bg-[#1C1400] border border-white/[0.08] text-white rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9922A]/50 placeholder-zinc-600"
                      placeholder="Your company" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wider mb-1.5">Email *</label>
                  <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                    className="w-full bg-[#1C1400] border border-white/[0.08] text-white rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9922A]/50 placeholder-zinc-600"
                    placeholder="you@company.com" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wider mb-1.5">Phone</label>
                  <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}
                    className="w-full bg-[#1C1400] border border-white/[0.08] text-white rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9922A]/50 placeholder-zinc-600"
                    placeholder="+1 (000) 000-0000" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wider mb-1.5">Product Interest</label>
                  <select value={form.product} onChange={e => setForm({...form, product: e.target.value})}
                    className="w-full bg-[#1C1400] border border-white/[0.08] text-white rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9922A]/50">
                    <option value="">Select product</option>
                    <option>Whole Root</option>
                    <option>Gold Powder</option>
                    <option>Standardized Extract (95%)</option>
                    <option>Private Label</option>
                    <option>Multiple / Not Sure</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wider mb-1.5">Monthly Volume (kg)</label>
                  <select value={form.volume} onChange={e => setForm({...form, volume: e.target.value})}
                    className="w-full bg-[#1C1400] border border-white/[0.08] text-white rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9922A]/50">
                    <option value="">Estimated volume</option>
                    <option>10–50 kg</option>
                    <option>50–200 kg</option>
                    <option>200–500 kg</option>
                    <option>500kg+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wider mb-1.5">Message</label>
                  <textarea value={form.message} onChange={e => setForm({...form, message: e.target.value})}
                    rows={3}
                    className="w-full bg-[#1C1400] border border-white/[0.08] text-white rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9922A]/50 resize-none placeholder-zinc-600"
                    placeholder="What are you building? Any specific requirements?" />
                </div>
                <button type="submit"
                  className="w-full py-3.5 bg-[#C9922A] hover:bg-[#F0C060] text-black font-semibold rounded-full text-sm transition-colors">
                  Request Wholesale Pricing →
                </button>
                <p className="text-xs text-zinc-600 text-center">B2B inquiries only. We respond within 24 hours.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-[#0E0900] border-t border-white/[0.06] py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xl">🌿</span>
          <span className="text-white font-semibold">Lakadong<span className="text-[#F0C060]"> Gold</span></span>
        </div>
        <div className="text-sm text-zinc-600">
          Premium Turmeric Distribution · B2B Wholesale Only · Sourced from Meghalaya, India
        </div>
        <div className="text-xs text-zinc-700">© 2026 Lakadong Gold</div>
      </div>
    </footer>
  )
}

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Stats />
      <Products />
      <WhyLakadong />
      <WhoWeServe />
      <ContactForm />
      <Footer />
    </main>
  )
}
