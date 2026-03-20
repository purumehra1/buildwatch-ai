"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Satellite, Shield, AlertTriangle, TrendingUp, Brain, FileText,
  ChevronRight, Star, Building2, IndianRupee, Users, MapPin,
  Bell, Lock, CheckCircle, ArrowRight, Menu, X, Zap, Eye
} from "lucide-react";

function useCountUp(target: number, duration: number = 2000, suffix: string = '') {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const start = Date.now();
        const timer = setInterval(() => {
          const elapsed = Date.now() - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * target));
          if (progress >= 1) clearInterval(timer);
        }, 16);
      }
    }, { threshold: 0.3 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return { count, ref };
}

const NAV_LINKS = [
  { label: 'How it Works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'For Banks', href: '#banks' },
];

const FEATURES = [
  {
    icon: Satellite,
    title: 'Satellite Monitoring',
    desc: 'Weekly high-res optical + SAR satellite scans of every registered project. Monsoon-proof with radar imagery.',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
  },
  {
    icon: Brain,
    title: 'AI Delay Prediction',
    desc: 'ML models trained on 10,000+ project timelines predict delays 6 months before they happen with 84% accuracy.',
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
  },
  {
    icon: AlertTriangle,
    title: 'Early Warning Alerts',
    desc: 'WhatsApp + SMS alerts when construction slows, developer financials deteriorate, or RERA violations detected.',
    color: 'text-amber-400',
    bg: 'bg-amber-400/10',
  },
  {
    icon: FileText,
    title: 'Legal-Ready Reports',
    desc: 'Court-admissible PDF reports with blockchain-verified satellite imagery, timeline analysis, and developer risk assessment.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10',
  },
  {
    icon: Shield,
    title: 'Developer Risk Score',
    desc: 'NLP analysis of RERA filings, court records, financial disclosures, and past project performance into a 0–100 risk score.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-400/10',
  },
  {
    icon: TrendingUp,
    title: 'Progress Analytics',
    desc: 'Construction velocity tracking with month-over-month progress charts, stage completion detection, and timeline projections.',
    color: 'text-rose-400',
    bg: 'bg-rose-400/10',
  },
];

const STEPS = [
  { step: '01', title: 'Register Your Project', desc: 'Enter your RERA ID or search by developer name. We find and link your project automatically.', icon: MapPin },
  { step: '02', title: 'AI Analyses Satellite Data', desc: 'Our computer vision models scan weekly satellite imagery to measure construction progress and detect anomalies.', icon: Brain },
  { step: '03', title: 'Get Alerts & Reports', desc: 'Receive instant alerts on delays, monthly progress reports, and legal-ready documentation when needed.', icon: Bell },
];

const TESTIMONIALS = [
  {
    name: 'Rahul Sharma',
    location: 'Greater Noida',
    text: 'BuildWatch alerted me 8 months before my project officially "stalled". I used the legal report to get a RERA refund. Saved ₹47 lakhs.',
    stars: 5,
    project: 'Supertech Eco Village 2',
  },
  {
    name: 'Priya Nair',
    location: 'Bengaluru',
    text: 'Finally some transparency! The monthly satellite reports are incredible — I can literally see my apartment floors being built. Zero anxiety now.',
    stars: 5,
    project: 'Brigade Utopia',
  },
  {
    name: 'Amit Verma',
    location: 'Gurugram',
    text: 'Our NBFC uses BuildWatch to monitor all 400+ projects in our portfolio. Detected 3 high-risk cases before they defaulted. ROI in week 1.',
    stars: 5,
    project: 'Enterprise — NBFC',
  },
];

const PRICING = [
  {
    name: 'Basic',
    price: '₹99',
    period: '/month',
    desc: 'For homebuyers who want peace of mind',
    features: [
      'Monthly satellite progress photos',
      'Delay risk score',
      'Email + WhatsApp alerts',
      'RERA compliance tracker',
      '1 project monitored',
    ],
    cta: 'Start Free Trial',
    highlight: false,
  },
  {
    name: 'Premium',
    price: '₹499',
    period: '/month',
    desc: 'Full visibility + early warning system',
    features: [
      'Weekly satellite analysis',
      'AI delay prediction (6-month forecast)',
      'Developer financial health score',
      'Priority alerts + SMS',
      'Monthly detailed reports',
      'Up to 3 projects',
    ],
    cta: 'Get Premium',
    highlight: true,
  },
  {
    name: 'Legal Package',
    price: '₹2,999',
    period: 'one-time',
    desc: 'Court-ready report for legal action',
    features: [
      'Full satellite timeline (all months)',
      'Blockchain-verified evidence',
      'Developer risk assessment',
      'Legal-ready PDF report',
      'RERA complaint guidance',
      'Lawyer referral network',
    ],
    cta: 'Get Legal Report',
    highlight: false,
  },
];

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const stalledCounter = useCountUp(512847, 2500);
  const valueCounter = useCountUp(448, 2000);
  const citiesCounter = useCountUp(44, 1500);
  const projectsCounter = useCountUp(28400, 2200);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <Satellite className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">BuildWatch<span className="text-blue-400"> AI</span></span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(l => (
              <Link key={l.label} href={l.href} className="text-sm text-slate-400 hover:text-slate-100 transition-colors">
                {l.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/login" className="text-sm text-slate-400 hover:text-slate-100 transition-colors px-4 py-2">
              Sign In
            </Link>
            <Link href="/signup" className="text-sm bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition-colors font-medium">
              Track Your Home
            </Link>
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-slate-400">
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-slate-950 px-4 py-4 space-y-3">
            {NAV_LINKS.map(l => (
              <Link key={l.label} href={l.href} className="block text-slate-300 hover:text-white py-2" onClick={() => setMenuOpen(false)}>
                {l.label}
              </Link>
            ))}
            <Link href="/signup" className="block text-center bg-blue-600 text-white px-4 py-2 rounded-lg font-medium mt-4">
              Track Your Home Free
            </Link>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-slate-950 to-slate-950" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
          {/* Satellite orbit animation */}
          <div className="absolute top-20 right-20 opacity-20">
            <div className="w-64 h-64 rounded-full border border-blue-500/30 flex items-center justify-center">
              <div className="w-40 h-40 rounded-full border border-blue-400/20 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full border border-blue-300/10" />
              </div>
            </div>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-blue-400 rounded-full animate-spin" style={{ transformOrigin: '0 132px', animationDuration: '8s' }} />
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="max-w-4xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-1.5 mb-6">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-sm text-blue-300 font-medium">Live satellite monitoring — 44 cities across India</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] mb-6">
              Your ₹50L home.
              <br />
              <span className="gradient-text">Don&apos;t lose it</span>
              <br />
              to a stalled project.
            </h1>

            <p className="text-xl text-slate-400 mb-8 max-w-2xl leading-relaxed">
              BuildWatch AI monitors construction progress via satellite, predicts delays 6 months early, 
              and generates legal-ready reports — so you have evidence before it&apos;s too late.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/signup" className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25">
                Track Your Project Free <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/dashboard" className="flex items-center justify-center gap-2 border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all">
                <Eye className="w-5 h-5" /> View Live Dashboard
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500">
              <span className="flex items-center gap-2"><Shield className="w-4 h-4 text-emerald-400" /> No credit card required</span>
              <span className="flex items-center gap-2"><Lock className="w-4 h-4 text-blue-400" /> Bank-grade security</span>
              <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-purple-400" /> RERA database integrated</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-slate-800 bg-slate-900/50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div ref={stalledCounter.ref}>
              <div className="text-3xl sm:text-4xl font-black text-red-400 tabular-nums">
                {stalledCounter.count.toLocaleString('en-IN')}+
              </div>
              <div className="text-sm text-slate-400 mt-1">Stalled homes in India</div>
            </div>
            <div ref={valueCounter.ref}>
              <div className="text-3xl sm:text-4xl font-black text-orange-400 tabular-nums">
                ₹{valueCounter.count}K Cr
              </div>
              <div className="text-sm text-slate-400 mt-1">Worth of locked investments</div>
            </div>
            <div ref={citiesCounter.ref}>
              <div className="text-3xl sm:text-4xl font-black text-blue-400 tabular-nums">
                {citiesCounter.count}
              </div>
              <div className="text-sm text-slate-400 mt-1">Cities monitored by AI</div>
            </div>
            <div ref={projectsCounter.ref}>
              <div className="text-3xl sm:text-4xl font-black text-emerald-400 tabular-nums">
                {projectsCounter.count.toLocaleString('en-IN')}+
              </div>
              <div className="text-sm text-slate-400 mt-1">Projects tracked</div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How BuildWatch Works</h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              From satellite orbit to your WhatsApp — fully automated, zero effort required.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {STEPS.map((step, i) => (
              <div key={step.step} className="relative">
                {i < STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-blue-500/50 to-transparent z-0" style={{ width: 'calc(100% - 2.5rem)', left: 'calc(100% - 1.25rem)' }} />
                )}
                <div className="relative glass-card rounded-2xl p-8 hover:border-blue-500/30 transition-colors">
                  <div className="text-5xl font-black text-slate-800 mb-4">{step.step}</div>
                  <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4">
                    <step.icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything You Need to Stay Protected</h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Six layers of intelligence working 24/7 to protect your investment.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(f => (
              <div key={f.title} className="glass-card rounded-2xl p-6 hover:border-slate-600/50 transition-all hover:-translate-y-1 group">
                <div className={`w-12 h-12 ${f.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <f.icon className={`w-6 h-6 ${f.color}`} />
                </div>
                <h3 className="text-lg font-bold mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Project Preview */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-4 py-1.5 mb-6">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                <span className="text-sm text-emerald-300 font-medium">Live monitoring — updated weekly</span>
              </div>
              <h2 className="text-4xl font-bold mb-6">See Your Project&apos;s Real Progress — Not the Builder&apos;s Version</h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                Stop waiting for the builder&apos;s monthly newsletter. Our AI analyses actual satellite imagery 
                every week and gives you ground truth — not marketing spin.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  'Compare actual vs expected progress visually',
                  'Track construction velocity month-over-month',
                  'Get notified the moment activity drops',
                  'See when cranes, trucks & workers disappear',
                ].map(item => (
                  <li key={item} className="flex items-start gap-3 text-slate-300">
                    <CheckCircle className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/dashboard" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-semibold transition-all">
                View Live Demo <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Mock Dashboard Preview */}
            <div className="relative">
              <div className="glass-card rounded-2xl overflow-hidden border border-slate-700/50">
                <div className="bg-slate-800/80 px-4 py-3 flex items-center gap-2 border-b border-slate-700">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="ml-2 text-xs text-slate-400 font-mono">buildwatch.ai/dashboard</span>
                </div>
                <div className="p-4 space-y-3">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-semibold text-slate-300">Mahagun Mywoods Phase 3</span>
                    <span className="text-xs bg-orange-400/10 text-orange-400 border border-orange-400/30 px-2 py-0.5 rounded-full">Critical</span>
                  </div>
                  {/* Progress bar */}
                  <div>
                    <div className="flex justify-between text-xs text-slate-400 mb-1">
                      <span>Construction Progress</span>
                      <span>34% / 65% expected</span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full" style={{ width: '34%' }} />
                    </div>
                  </div>
                  {/* AI Prediction */}
                  <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-3 mt-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Brain className="w-4 h-4 text-red-400" />
                      <span className="text-xs font-semibold text-red-300">AI Prediction</span>
                    </div>
                    <p className="text-xs text-slate-400">82% probability of 18+ month delay. Construction velocity down 60% vs expected. Developer cash flow signals: <span className="text-red-400">Negative</span></p>
                  </div>
                  {/* Alerts */}
                  <div className="space-y-2 mt-2">
                    {['Construction activity dropped 70%', 'No crane movement for 3 weeks', 'RERA compliance alert filed'].map((a, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-400 bg-slate-800/50 rounded-lg px-3 py-2">
                        <AlertTriangle className="w-3 h-3 text-amber-400 flex-shrink-0" />
                        {a}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Glow */}
              <div className="absolute -inset-4 bg-blue-500/5 rounded-3xl -z-10 blur-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* For Banks */}
      <section id="banks" className="py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">For Banks, NBFCs & Institutions</h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Monitor your entire construction finance portfolio in real-time. Detect risk before it becomes default.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: Building2, title: '50+ Banks in India', desc: 'Finance 500+ construction projects each. Zero visibility into actual progress.', color: 'text-blue-400', bg: 'bg-blue-400/10' },
              { icon: IndianRupee, title: '₹10L Crore Market', desc: 'Construction finance market. 0.1% captured = ₹10–50 Cr annual revenue.', color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
              { icon: Users, title: 'Portfolio Monitoring', desc: 'Monitor 500+ projects at once. Real-time risk scoring. Automated compliance alerts.', color: 'text-purple-400', bg: 'bg-purple-400/10' },
            ].map(card => (
              <div key={card.title} className="glass-card rounded-2xl p-6 text-center">
                <div className={`w-14 h-14 ${card.bg} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <card.icon className={`w-7 h-7 ${card.color}`} />
                </div>
                <h3 className="text-lg font-bold mb-2">{card.title}</h3>
                <p className="text-slate-400 text-sm">{card.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/contact" className="inline-flex items-center gap-2 border border-blue-500/50 hover:border-blue-400 text-blue-300 hover:text-white px-8 py-3 rounded-xl font-semibold transition-all">
              Contact Enterprise Sales <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-slate-400 text-lg">You&apos;re investing crores. ₹99/month is nothing compared to early warning.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {PRICING.map(plan => (
              <div key={plan.name} className={`relative rounded-2xl p-8 ${plan.highlight ? 'bg-blue-600 border-2 border-blue-400' : 'glass-card'}`}>
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-900 text-xs font-bold px-4 py-1 rounded-full">
                    MOST POPULAR
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                  <p className={`text-sm ${plan.highlight ? 'text-blue-200' : 'text-slate-400'}`}>{plan.desc}</p>
                </div>
                <div className="mb-6">
                  <span className="text-4xl font-black">{plan.price}</span>
                  <span className={`text-sm ml-1 ${plan.highlight ? 'text-blue-200' : 'text-slate-400'}`}>{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map(f => (
                    <li key={f} className={`flex items-start gap-2 text-sm ${plan.highlight ? 'text-blue-100' : 'text-slate-300'}`}>
                      <CheckCircle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlight ? 'text-blue-200' : 'text-emerald-400'}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/signup" className={`w-full flex items-center justify-center py-3 rounded-xl font-semibold transition-all ${plan.highlight ? 'bg-white text-blue-600 hover:bg-blue-50' : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'}`}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Real Homebuyers. Real Protection.</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="glass-card rounded-2xl p-6">
                <div className="flex gap-1 mb-4">
                  {Array(t.stars).fill(0).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 mb-6 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.location} • {t.project}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="glass-card rounded-3xl p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20" />
            <div className="relative">
              <Zap className="w-12 h-12 text-blue-400 mx-auto mb-6" />
              <h2 className="text-4xl font-bold mb-4">Your ₹50L is at risk. Know it early.</h2>
              <p className="text-slate-400 text-lg mb-8">
                Join 12,000+ homebuyers who track their construction progress with satellite AI. 
                First month free, cancel anytime.
              </p>
              <Link href="/signup" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25">
                Start Tracking Free <ArrowRight className="w-5 h-5" />
              </Link>
              <p className="text-slate-500 text-sm mt-4">No credit card required • Setup in 2 minutes</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                  <Satellite className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-lg">BuildWatch AI</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Satellite-powered construction monitoring to protect Indian homebuyers.
              </p>
            </div>
            {[
              { title: 'Product', links: ['How it Works', 'Pricing', 'Dashboard', 'Alerts'] },
              { title: 'For Business', links: ['Banks & NBFCs', 'RERA', 'Insurance', 'Brokers'] },
              { title: 'Company', links: ['About', 'Blog', 'Contact', 'Privacy Policy'] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="font-semibold text-sm mb-3">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map(l => (
                    <li key={l}>
                      <Link href="#" className="text-sm text-slate-400 hover:text-slate-300 transition-colors">{l}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between text-sm text-slate-500">
            <span>© 2025 BuildWatch AI. All rights reserved.</span>
            <span className="mt-2 sm:mt-0">Built to protect Indian homebuyers 🇮🇳</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
