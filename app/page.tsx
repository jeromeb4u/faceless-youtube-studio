'use client'

import { useState } from 'react'
import { Play, Zap, Shield, BarChart2, ChevronRight, CheckCircle2, Clock, Film, Mic, Image, Search, Download, Star, ArrowRight, Layers, Users, TrendingUp } from 'lucide-react'

// Navigation
function NavBar() {
  const [scrolled, setScrolled] = useState(false)
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => setScrolled(window.scrollY > 20))
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-surface/95 backdrop-blur-sm border-b border-border' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Film className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">FacelessYT</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-muted">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-sm text-muted hover:text-white transition-colors px-4 py-2">Login</button>
          <button className="text-sm bg-primary hover:bg-primary/90 text-white px-5 py-2 rounded-lg font-medium transition-colors">
            Start Free
          </button>
        </div>
      </div>
    </nav>
  )
}

// Hero Section
function HeroSection() {
  return (
    <section className="pt-32 pb-24 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-8">
          <Zap className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-medium text-primary">Long-Form Automation — Now Live</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
          Turn Any Topic Into<br />
          <span className="text-primary">Full YouTube Videos</span>
        </h1>
        <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10">
          The complete pipeline: AI script, voiceover, stock footage, thumbnail, and SEO metadata. 
          From topic to upload-ready video in 20 minutes — no face, no drama, no crew.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="group flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-semibold text-base transition-all hover:scale-[1.02]">
            Start Creating Free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="flex items-center gap-2 border border-border hover:border-muted text-muted hover:text-white px-8 py-4 rounded-xl font-medium text-base transition-colors">
            <Play className="w-4 h-4" />
            Watch Demo
          </button>
        </div>
        <p className="mt-4 text-xs text-muted">No credit card required. Free tier includes 3 videos/month.</p>
      </div>
    </section>
  )
}

// Feature grid
function FeaturesSection() {
  const features = [
    {
      icon: <Search className="w-6 h-6" />,
      title: 'Niche Research',
      desc: 'AI-powered topic and keyword research. 5 title options generated for every video — optimized for search and click-through.'
    },
    {
      icon: <Film className="w-6 h-6" />,
      title: 'Script Generation',
      desc: 'Claude-powered scripts with proper structure: hook, body, CTA. 8-15 minute reads, fully editable before generation proceeds.'
    },
    {
      icon: <Mic className="w-6 h-6" />,
      title: 'Voiceover',
      desc: 'Natural AI voices via ElevenLabs. Multiple styles: documentary, energetic, calm. Preview before committing.'
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: 'Video Assembly',
      desc: 'Stock footage from Pexels, auto-matched to script keywords. Ken Burns effects, background music, burned-in subtitles.'
    },
    {
      icon: <Image className="w-6 h-6" />,
      title: 'Thumbnail AI',
      desc: '3 AI-generated thumbnail variations per video. Click to select, download as PNG — ready for upload.'
    },
    {
      icon: <BarChart2 className="w-6 h-6" />,
      title: 'SEO Metadata',
      desc: 'Auto-generated: title, description with timestamps, top 10 tags. Copy all with one click.'
    },
  ]

  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">The Full Pipeline. Zero Manual Work.</h2>
          <p className="text-muted text-lg">Everything you need to consistently publish long-form YouTube content — fully automated.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={i} className="bg-surface border border-border rounded-2xl p-6 hover:border-primary/40 transition-all hover:-translate-y-1 cursor-default group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 text-primary group-hover:bg-primary/20 transition-colors">
                {f.icon}
              </div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// How It Works
function HowItWorksSection() {
  const steps = [
    { num: '01', title: 'Enter Your Topic', desc: 'Pick a niche or enter any topic. Our AI suggests 5 high-performing titles based on search data.' },
    { num: '02', title: 'Generate Script', desc: 'AI writes a structured script with hook, core content, and call-to-action — ready to voice.' },
    { num: '03', title: 'Create Voiceover', desc: 'Convert script to natural AI voice. Multiple styles, preview before proceeding.' },
    { num: '04', title: 'Assemble Video', desc: 'Stock footage auto-pulled from Pexels, matched to script scenes. Add music, captions, and done.' },
    { num: '05', title: 'Generate Thumbnail', desc: 'AI creates 3 thumbnail options. Pick your favorite and download as PNG.' },
    { num: '06', title: 'Export & Upload', desc: 'Get your MP4, thumbnail, title, description, and tags. Upload straight to YouTube.' },
  ]

  return (
    <section id="how-it-works" className="py-24 px-6 bg-surface/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">From Topic to Upload in 6 Steps</h2>
          <p className="text-muted text-lg">One session. One flow. No tab switching.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {steps.map((s, i) => (
            <div key={i} className="flex gap-4 p-5 bg-surface border border-border rounded-xl">
              <div className="text-2xl font-bold text-primary/60">{s.num}</div>
              <div>
                <h3 className="font-semibold mb-1">{s.title}</h3>
                <p className="text-muted text-sm">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Stats
function StatsSection() {
  const stats = [
    { value: '5M+', label: 'Creators looking for faceless tools' },
    { value: '$2.3B', label: 'YouTube ad revenue growing annually' },
    { value: '18 min', label: 'Average video production time' },
    { value: '$0', label: 'Cost for your first 3 videos' },
  ]
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <div key={i} className="text-center">
            <div className="text-3xl md:text-4xl font-extrabold text-primary mb-2">{s.value}</div>
            <div className="text-muted text-sm">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

// Testimonials
function TestimonialsSection() {
  const testimonials = [
    { name: 'Marcus R.', handle: '@marcusred', role: 'AI News Channel — 42K subs', body: 'I was spending 6 hours per video. Now it takes 20 minutes and my retention stats actually improved.', rating: 5 },
    { name: 'Sophia K.', handle: '@sophiakcreates', role: 'History Channel — 18K subs', body: 'The script quality is shockingly good. Sounds like a professional narrator wrote it.', rating: 5 },
    { name: 'David L.', handle: '@davidlearns', role: 'Tech Explainers — 31K subs', body: 'I cancelled my video editor subscription. This pipeline does 80% of what I was paying $200/month for.', rating: 5 },
  ]
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Creators Are Saying</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-surface border border-border rounded-2xl p-6">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => <Star key={j} className="w-4 h-4 fill-warning text-warning" />)}
              </div>
              <p className="text-sm mb-5 leading-relaxed">&ldquo;{t.body}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-sm font-semibold text-primary">{t.name[0]}</div>
                <div>
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="text-xs text-muted">{t.handle} · {t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Pricing
function PricingSection() {
  const tiers = [
    {
      name: 'Starter',
      price: '$0',
      period: 'forever',
      desc: 'Dip your toes in. No credit card required.',
      features: ['3 videos/month', '720p export', '3 thumbnail options', 'Standard voice styles', 'Community support'],
      cta: 'Start Free',
      highlight: false,
    },
    {
      name: 'Creator',
      price: '$29',
      period: '/month',
      desc: 'For serious YouTubers publishing weekly.',
      features: ['20 videos/month', '1080p export', 'Unlimited thumbnails', 'Premium voice styles', 'Priority generation', 'SEO metadata auto-fill', 'Commercial usage'],
      cta: 'Start Creating',
      highlight: true,
    },
    {
      name: 'Studio',
      price: '$79',
      period: '/month',
      desc: 'Full automation for channels with multiple shows.',
      features: ['Unlimited videos', '4K export (beta)', 'Unlimited thumbnails', 'All voice styles', 'Bulk generation mode', 'Advanced SEO suite', 'Priority support', 'API access'],
      cta: 'Go Studio',
      highlight: false,
    },
  ]

  return (
    <section id="pricing" className="py-24 px-6 bg-surface/30">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple Pricing, No Surprises</h2>
          <p className="text-muted text-lg">Start free. Upgrade when you start making money from your videos.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((t, i) => (
            <div key={i} className={`rounded-2xl p-8 border ${t.highlight ? 'bg-surface border-primary shadow-[0_0_30px_rgba(124,58,237,0.15)]' : 'bg-surface border-border'}`}>
              {t.highlight && <div className="text-xs font-semibold text-primary mb-3 uppercase tracking-wider">Most Popular</div>}
              <div className="text-2xl font-extrabold mb-1">{t.price}<span className="text-sm font-normal text-muted">{t.period}</span></div>
              <p className="text-muted text-sm mb-6">{t.desc}</p>
              <ul className="space-y-3 mb-8">
                {t.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-xl font-semibold text-sm transition-colors ${t.highlight ? 'bg-primary hover:bg-primary/90 text-white' : 'border border-border hover:border-muted'}`}>
                {t.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// CTA Banner
function CTABanner() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center bg-surface border border-border rounded-3xl p-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Fill Your Upload Schedule?</h2>
        <p className="text-muted text-lg mb-10">Join thousands of creators who went from sporadic uploads to consistent, fully-automated publishing.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-semibold transition-all hover:scale-[1.02]">
            Start Free — No Credit Card
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
            <Film className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-bold text-sm">FacelessYT</span>
        </div>
        <div className="flex items-center gap-6 text-xs text-muted">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
        <div className="text-xs text-muted">© 2026 FacelessYT. All rights reserved.</div>
      </div>
    </footer>
  )
}

// Main Page
export default function HomePage() {
  return (
    <main className="min-h-screen bg-bg text-white">
      <NavBar />
      <HeroSection />
      <FeaturesSection />
      <StatsSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <PricingSection />
      <CTABanner />
      <Footer />
    </main>
  )
}