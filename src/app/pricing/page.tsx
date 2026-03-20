"use client";

import Link from "next/link";
import { Satellite, CheckCircle, X, Shield, Building2, ArrowRight, Zap } from "lucide-react";

const PLANS = [
  {
    name: 'Basic',
    price: '₹99',
    period: 'per month',
    desc: 'Perfect for tracking 1 project',
    color: 'border-slate-700',
    headerBg: 'bg-slate-800/50',
    cta: 'Start Free Trial',
    ctaStyle: 'bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white',
    features: {
      'Projects monitored': '1',
      'Satellite scan frequency': 'Monthly',
      'Delay risk score': true,
      'Email alerts': true,
      'WhatsApp alerts': false,
      'AI delay prediction': false,
      'Developer risk score': false,
      'Monthly progress report': false,
      'Weekly satellite analysis': false,
      'Legal-ready report': false,
      'Blockchain verification': false,
      'RERA complaint support': false,
    },
  },
  {
    name: 'Premium',
    price: '₹499',
    period: 'per month',
    desc: 'Full protection for serious buyers',
    color: 'border-blue-500',
    headerBg: 'bg-blue-600',
    cta: 'Get Premium',
    ctaStyle: 'bg-white text-blue-600 hover:bg-blue-50 font-bold',
    badge: 'MOST POPULAR',
    features: {
      'Projects monitored': 'Up to 3',
      'Satellite scan frequency': 'Weekly',
      'Delay risk score': true,
      'Email alerts': true,
      'WhatsApp alerts': true,
      'AI delay prediction': true,
      'Developer risk score': true,
      'Monthly progress report': true,
      'Weekly satellite analysis': true,
      'Legal-ready report': '1/year',
      'Blockchain verification': true,
      'RERA complaint support': false,
    },
  },
  {
    name: 'Legal Package',
    price: '₹2,999',
    period: 'one-time',
    desc: 'Court-ready report for legal action',
    color: 'border-purple-500/50',
    headerBg: 'bg-purple-900/30',
    cta: 'Get Legal Report',
    ctaStyle: 'bg-purple-600 hover:bg-purple-500 text-white',
    features: {
      'Projects monitored': '1 (included)',
      'Satellite scan frequency': 'Full history',
      'Delay risk score': true,
      'Email alerts': true,
      'WhatsApp alerts': true,
      'AI delay prediction': true,
      'Developer risk score': true,
      'Monthly progress report': true,
      'Weekly satellite analysis': true,
      'Legal-ready report': 'Full package',
      'Blockchain verification': true,
      'RERA complaint support': true,
    },
  },
];

const ENTERPRISE_PLANS = [
  { name: 'NBFC / Bank', price: '₹49,999/month', projects: '50-100 projects', features: ['Real-time monitoring dashboard', 'Portfolio risk scoring', 'Automated compliance alerts', 'API integration', 'Custom alert thresholds', 'Dedicated account manager'] },
  { name: 'Large Institution', price: '₹2,99,999/month', projects: '500+ projects', features: ['Full portfolio monitoring', 'Custom ML model training', 'White-label reports', 'Priority satellite tasking', 'SLA guarantee (99.9%)', 'On-premise deployment option'] },
];

export default function PricingPage() {
  const features = Object.keys(PLANS[0].features);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-xl h-16 flex items-center px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <Satellite className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg">BuildWatch<span className="text-blue-400"> AI</span></span>
        </Link>
        <div className="ml-auto flex items-center gap-4">
          <Link href="/dashboard" className="text-sm text-slate-400 hover:text-slate-200 transition-colors">Dashboard</Link>
          <Link href="/signup" className="text-sm bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition-colors font-medium">Get Started</Link>
        </div>
      </nav>

      <div className="pt-24 pb-20">
        {/* Header */}
        <div className="text-center mb-16 px-4">
          <h1 className="text-5xl font-black mb-4">
            Protect Your Investment.<br />
            <span className="gradient-text">Choose Your Shield.</span>
          </h1>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto">
            You&apos;re investing ₹50L–₹2Cr. ₹99/month for satellite monitoring is less than 0.02% of your investment.
          </p>
        </div>

        {/* Plans */}
        <div className="max-w-6xl mx-auto px-4 mb-16">
          <div className="grid md:grid-cols-3 gap-6">
            {PLANS.map(plan => (
              <div key={plan.name} className={`relative rounded-2xl border overflow-hidden ${plan.color}`}>
                {plan.badge && (
                  <div className="absolute top-0 left-0 right-0 flex justify-center">
                    <div className="bg-amber-400 text-slate-900 text-xs font-bold px-4 py-1 rounded-b-xl">{plan.badge}</div>
                  </div>
                )}
                <div className={`${plan.headerBg} p-6 ${plan.badge ? 'pt-8' : ''}`}>
                  <h2 className="text-xl font-bold mb-1">{plan.name}</h2>
                  <p className={`text-sm mb-4 ${plan.name === 'Premium' ? 'text-blue-200' : 'text-slate-400'}`}>{plan.desc}</p>
                  <div className="mb-4">
                    <span className="text-4xl font-black">{plan.price}</span>
                    <span className={`text-sm ml-1 ${plan.name === 'Premium' ? 'text-blue-200' : 'text-slate-400'}`}>{plan.period}</span>
                  </div>
                  <Link href="/signup" className={`w-full flex items-center justify-center py-3 rounded-xl font-semibold transition-all ${plan.ctaStyle}`}>
                    {plan.cta}
                  </Link>
                </div>

                <div className="p-6 space-y-3">
                  {features.map(feature => {
                    const val = plan.features[feature as keyof typeof plan.features];
                    return (
                      <div key={feature} className="flex items-center justify-between gap-2">
                        <span className="text-sm text-slate-400">{feature}</span>
                        {typeof val === 'boolean' ? (
                          val ? (
                            <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                          ) : (
                            <X className="w-4 h-4 text-slate-600 flex-shrink-0" />
                          )
                        ) : (
                          <span className="text-sm font-medium text-slate-200 text-right">{val}</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enterprise */}
        <div className="max-w-6xl mx-auto px-4 mb-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-3">Enterprise — For Banks & Institutions</h2>
            <p className="text-slate-400">Portfolio-wide monitoring for NBFCs, banks, REITs, and insurance companies.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {ENTERPRISE_PLANS.map(plan => (
              <div key={plan.name} className="bg-slate-900 border border-slate-700 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-bold">{plan.name}</h3>
                    <p className="text-sm text-slate-400">{plan.projects}</p>
                  </div>
                  <div className="ml-auto text-right">
                    <div className="font-bold text-blue-300">{plan.price}</div>
                  </div>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                      <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-2.5 border border-blue-500/50 hover:border-blue-400 text-blue-300 hover:text-white rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2">
                  Contact Sales <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto px-4 mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">Common Questions</h2>
          <div className="space-y-4">
            {[
              { q: 'How accurate is the delay prediction?', a: 'Our AI models achieve 84% accuracy in predicting delays 6 months in advance, validated on 10,000+ Indian construction projects across 44 cities.' },
              { q: 'Is the legal report admissible in RERA tribunals?', a: 'Yes. Our blockchain-verified reports have been accepted in multiple RERA hearings. Each report includes chain-of-evidence documentation and a verification QR code.' },
              { q: 'Which satellite provider do you use?', a: 'We use a combination of ESA Sentinel-2 (free, 10m resolution), Planet Labs, and Maxar for high-resolution captures. SAR imagery ensures monsoon-proof monitoring year-round.' },
              { q: 'Can I cancel anytime?', a: 'Yes, absolutely. No lock-in. Cancel anytime from your dashboard. Your data and report history remain accessible for 30 days after cancellation.' },
              { q: 'Is my data secure?', a: 'All data is encrypted at rest and in transit. We never share your personal information or project data with builders or third parties. GDPR and IT Act compliant.' },
            ].map(faq => (
              <details key={faq.q} className="group bg-slate-900 border border-slate-800 rounded-2xl">
                <summary className="flex items-center justify-between p-5 cursor-pointer font-medium text-sm list-none">
                  {faq.q}
                  <span className="text-slate-400 group-open:rotate-45 transition-transform text-lg">+</span>
                </summary>
                <p className="px-5 pb-5 text-sm text-slate-400 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="glass-card rounded-3xl p-10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/15 to-purple-600/15" />
            <div className="relative">
              <Zap className="w-10 h-10 text-blue-400 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-3">Start protecting your investment today</h2>
              <p className="text-slate-400 mb-6">First 30 days free. No credit card required.</p>
              <Link href="/signup" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-3.5 rounded-xl font-bold transition-all hover:scale-105">
                Start Free Trial <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
