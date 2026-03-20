"use client";

import { useState } from "react";
import Link from "next/link";
import { Satellite, Mail, Lock, User, Eye, EyeOff, Phone, CheckCircle } from "lucide-react";

const STEPS = ['Account', 'Project', 'Plan'];

export default function SignupPage() {
  const [step, setStep] = useState(0);
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', password: '',
    reraId: '', projectName: '', city: '',
    plan: 'basic',
  });

  const update = (field: string, val: string) => setForm(prev => ({ ...prev, [field]: val }));

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(s => s + 1);
    else handleSubmit();
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 2000));
    setDone(true);
    setTimeout(() => { window.location.href = '/dashboard'; }, 2000);
  };

  if (done) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
        <div className="text-center max-w-sm">
          <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/30">
            <CheckCircle className="w-10 h-10 text-emerald-400" />
          </div>
          <h2 className="text-2xl font-bold mb-2">You&apos;re protected! 🛰️</h2>
          <p className="text-slate-400 mb-4">Account created. First satellite scan starting now for your project.</p>
          <div className="text-sm text-blue-400">Redirecting to dashboard...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Left Branding */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden bg-gradient-to-br from-blue-950 to-slate-950 items-center justify-center p-12">
        <div className="relative max-w-md">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center">
              <Satellite className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold">BuildWatch AI</span>
          </div>
          <h2 className="text-4xl font-black mb-4 leading-tight">
            Setup takes<br /><span className="text-blue-400">2 minutes.</span><br />Monitoring starts immediately.
          </h2>
          <div className="space-y-4 mt-8">
            {[
              { step: '01', text: 'Enter your RERA ID or project name', done: step >= 1 },
              { step: '02', text: 'We link your satellite monitoring automatically', done: step >= 2 },
              { step: '03', text: 'Get your first analysis within 24 hours', done: false },
            ].map(s => (
              <div key={s.step} className={`flex items-center gap-3 ${s.done ? 'text-emerald-400' : 'text-slate-400'}`}>
                <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-xs font-bold flex-shrink-0 ${s.done ? 'border-emerald-500 bg-emerald-500/20' : 'border-slate-600'}`}>
                  {s.done ? '✓' : s.step}
                </div>
                <span className="text-sm">{s.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Form */}
      <div className="flex-1 lg:max-w-md flex flex-col items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-2 mb-6 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <Satellite className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg">BuildWatch AI</span>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-2 mb-6">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${i < step ? 'bg-emerald-500 text-white' : i === step ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-500'}`}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span className={`text-xs ${i === step ? 'text-slate-200' : 'text-slate-500'} hidden sm:block`}>{s}</span>
                {i < STEPS.length - 1 && <div className={`flex-1 h-px ${i < step ? 'bg-emerald-500' : 'bg-slate-700'}`} />}
              </div>
            ))}
          </div>

          <h1 className="text-xl font-bold mb-1">{STEPS[step]} Details</h1>
          <p className="text-slate-400 text-sm mb-5">
            {step === 0 ? 'Create your free account' : step === 1 ? 'Which project do you want to track?' : 'Choose your monitoring plan'}
          </p>

          {/* Step 0: Account */}
          {step === 0 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input type="text" value={form.name} onChange={e => update('name', e.target.value)} placeholder="Rahul Sharma" className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-xl text-sm text-slate-200 placeholder-slate-500 outline-none transition-colors" />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="you@example.com" className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-xl text-sm text-slate-200 placeholder-slate-500 outline-none transition-colors" />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">Mobile Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input type="tel" value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="+91 98765 43210" className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-xl text-sm text-slate-200 placeholder-slate-500 outline-none transition-colors" />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input type={showPass ? 'text' : 'password'} value={form.password} onChange={e => update('password', e.target.value)} placeholder="Min 8 characters" className="w-full pl-10 pr-10 py-3 bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-xl text-sm text-slate-200 placeholder-slate-500 outline-none transition-colors" />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 1: Project */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">RERA Registration Number</label>
                <input type="text" value={form.reraId} onChange={e => update('reraId', e.target.value)} placeholder="e.g. UPRERAPRJ123456" className="w-full px-4 py-3 bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-xl text-sm text-slate-200 placeholder-slate-500 outline-none transition-colors" />
                <p className="text-xs text-slate-500 mt-1">Find on your allotment letter or RERA website</p>
              </div>
              <div className="flex items-center gap-3 text-slate-500">
                <div className="flex-1 h-px bg-slate-800" /> <span className="text-xs">or search by name</span> <div className="flex-1 h-px bg-slate-800" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">Project Name</label>
                <input type="text" value={form.projectName} onChange={e => update('projectName', e.target.value)} placeholder="e.g. Mahagun Mywoods Phase 3" className="w-full px-4 py-3 bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-xl text-sm text-slate-200 placeholder-slate-500 outline-none transition-colors" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">City</label>
                <select value={form.city} onChange={e => update('city', e.target.value)} className="w-full px-4 py-3 bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-xl text-sm text-slate-300 outline-none transition-colors">
                  <option value="">Select city...</option>
                  {['Greater Noida', 'Noida', 'Gurugram', 'Mumbai', 'Pune', 'Bengaluru', 'Hyderabad', 'Chennai', 'Kolkata'].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Step 2: Plan */}
          {step === 2 && (
            <div className="space-y-3">
              {[
                { id: 'basic', name: 'Basic', price: '₹99/month', desc: 'Monthly satellite photos, delay risk score, email alerts' },
                { id: 'premium', name: 'Premium', price: '₹499/month', desc: 'Weekly analysis, AI prediction, WhatsApp alerts, reports' },
              ].map(plan => (
                <label key={plan.id} className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-all ${form.plan === plan.id ? 'border-blue-500 bg-blue-500/10' : 'border-slate-700 hover:border-slate-600'}`}>
                  <input type="radio" name="plan" value={plan.id} checked={form.plan === plan.id} onChange={() => update('plan', plan.id)} className="mt-1 accent-blue-500" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm">{plan.name}</span>
                      <span className="text-blue-400 text-sm font-bold">{plan.price}</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{plan.desc}</p>
                  </div>
                </label>
              ))}
              <p className="text-xs text-slate-500 text-center">First 30 days free — no credit card required</p>
            </div>
          )}

          <button
            onClick={handleNext}
            disabled={loading}
            className="w-full mt-6 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Creating account...</>
            ) : step < STEPS.length - 1 ? 'Continue →' : '🛰️ Start Monitoring'}
          </button>

          <p className="text-center text-sm text-slate-400 mt-4">
            Already have an account?{' '}
            <Link href="/login" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
