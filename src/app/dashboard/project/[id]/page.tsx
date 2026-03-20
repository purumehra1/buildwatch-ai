"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft, Satellite, Brain, Shield, FileText, Bell,
  MapPin, Calendar, Building2, Users, AlertTriangle,
  CheckCircle2, Clock, Download, ExternalLink, TrendingDown, TrendingUp
} from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine
} from "recharts";
import { PROJECTS, ALERTS, getProgressHistory } from "@/lib/data";
import { getStatusColor, getStatusLabel, getSeverityColor, getRiskColor, formatDate, timeAgo } from "@/lib/utils";

const STAGES = ['foundation', 'structure', 'cladding', 'finishing', 'completed'] as const;
const STAGE_LABELS: Record<string, string> = {
  foundation: 'Foundation',
  structure: 'Structure',
  cladding: 'Cladding',
  finishing: 'Finishing',
  completed: 'Completed',
};

function RiskGauge({ score }: { score: number }) {
  const color = getRiskColor(score);
  const angle = -135 + (score / 100) * 270;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-20 overflow-hidden">
        <svg viewBox="0 0 120 70" className="w-full h-full">
          {/* Background arc */}
          <path d="M 10 65 A 50 50 0 0 1 110 65" stroke="#1E293B" strokeWidth="12" fill="none" strokeLinecap="round" />
          {/* Score arc */}
          <path d="M 10 65 A 50 50 0 0 1 110 65"
            stroke={color}
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${(score / 100) * 157} 157`}
            style={{ filter: `drop-shadow(0 0 6px ${color}80)` }}
          />
          {/* Needle */}
          <g transform={`rotate(${angle}, 60, 65)`}>
            <line x1="60" y1="65" x2="60" y2="20" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="60" cy="65" r="4" fill={color} />
          </g>
          {/* Score text */}
          <text x="60" y="58" textAnchor="middle" fill={color} fontSize="18" fontWeight="900">{score}</text>
        </svg>
      </div>
      <div className="text-xs text-slate-400 mt-1">Developer Risk Score</div>
      <div className="text-xs font-semibold mt-0.5" style={{ color }}>
        {score >= 80 ? 'Very High Risk' : score >= 60 ? 'High Risk' : score >= 40 ? 'Moderate Risk' : 'Low Risk'}
      </div>
    </div>
  );
}

export default function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const project = PROJECTS.find(p => p.id === id);
  if (!project) notFound();

  const history = getProgressHistory(id);
  const projectAlerts = ALERTS.filter(a => a.projectId === id);
  const stageIndex = STAGES.indexOf(project.currentStage as typeof STAGES[number]);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <Link href="/dashboard" className="mt-1 p-2 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-xl font-bold">{project.name}</h1>
            <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${getStatusColor(project.status)}`}>
              {getStatusLabel(project.status)}
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm text-slate-400">
            <span className="flex items-center gap-1"><Building2 className="w-3.5 h-3.5" />{project.developer}</span>
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{project.location}</span>
            <span className="flex items-center gap-1"><Satellite className="w-3.5 h-3.5 text-blue-400" />RERA: {project.reraId}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 text-sm border border-slate-700 hover:border-slate-600 text-slate-300 px-4 py-2 rounded-xl transition-all">
            <Bell className="w-4 h-4" /> Manage Alerts
          </button>
          <button className="flex items-center gap-2 text-sm bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl transition-all">
            <Download className="w-4 h-4" /> Legal Report
          </button>
        </div>
      </div>

      {/* Top Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Satellite Image */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="relative h-56">
            <img src={project.imageUrl} alt={project.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 satellite-overlay" />
            <div className="absolute top-4 left-4 flex items-center gap-2 bg-slate-900/80 backdrop-blur-sm rounded-xl px-3 py-1.5">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-xs text-slate-200 font-medium">Live Satellite Feed</span>
            </div>
            <div className="absolute bottom-4 right-4 bg-slate-900/80 backdrop-blur-sm rounded-xl px-3 py-1.5 text-xs text-slate-300">
              Last updated: 2h ago
            </div>
            {/* Progress overlay */}
            <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-sm rounded-xl px-4 py-2">
              <div className="text-xs text-slate-400 mb-1">Construction Progress</div>
              <div className="flex items-center gap-3">
                <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${project.progressPct}%`, background: getRiskColor(project.riskScore) }} />
                </div>
                <span className="text-sm font-bold">{project.progressPct}%</span>
              </div>
            </div>
          </div>

          {/* Construction Stage Timeline */}
          <div className="p-5">
            <h3 className="text-sm font-semibold mb-4">Construction Stage Progress</h3>
            <div className="flex items-center gap-0">
              {STAGES.map((stage, i) => {
                const done = i < stageIndex;
                const active = i === stageIndex;
                const future = i > stageIndex;
                return (
                  <div key={stage} className="flex items-center flex-1">
                    <div className="flex flex-col items-center gap-1.5 flex-1">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
                        done ? 'bg-emerald-500 border-emerald-500' :
                        active ? 'bg-blue-600 border-blue-400 ring-4 ring-blue-500/20' :
                        'bg-slate-800 border-slate-600'
                      }`}>
                        {done ? (
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        ) : active ? (
                          <div className="w-2.5 h-2.5 bg-white rounded-full animate-pulse" />
                        ) : (
                          <div className="w-2 h-2 bg-slate-600 rounded-full" />
                        )}
                      </div>
                      <span className={`text-xs font-medium text-center leading-tight ${
                        done ? 'text-emerald-400' : active ? 'text-blue-300' : 'text-slate-500'
                      }`}>
                        {STAGE_LABELS[stage]}
                      </span>
                    </div>
                    {i < STAGES.length - 1 && (
                      <div className={`h-0.5 flex-1 -mt-5 ${i < stageIndex ? 'bg-emerald-500' : 'bg-slate-700'}`} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Risk + Key Stats */}
        <div className="space-y-4">
          {/* Risk Gauge */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col items-center">
            <RiskGauge score={project.riskScore} />
            <div className="mt-4 w-full space-y-2 text-sm">
              <div className="flex justify-between text-slate-400">
                <span>Delay Probability</span>
                <span className="font-bold" style={{ color: getRiskColor(project.riskScore) }}>
                  {Math.round(project.delayProbability * 100)}%
                </span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Units</span>
                <span className="font-semibold text-slate-200">{project.totalUnits.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Price Range</span>
                <span className="font-semibold text-slate-200">{project.price}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Expected By</span>
                <span className="font-semibold text-slate-200">{formatDate(project.expectedCompletion)}</span>
              </div>
            </div>
          </div>

          {/* AI Prediction */}
          <div className={`border rounded-2xl p-5 ${project.delayProbability > 0.7 ? 'bg-red-500/5 border-red-500/30' : project.delayProbability > 0.4 ? 'bg-amber-500/5 border-amber-500/30' : 'bg-emerald-500/5 border-emerald-500/30'}`}>
            <div className="flex items-center gap-2 mb-3">
              <Brain className={`w-4 h-4 ${project.delayProbability > 0.7 ? 'text-red-400' : project.delayProbability > 0.4 ? 'text-amber-400' : 'text-emerald-400'}`} />
              <span className="text-sm font-semibold">AI Delay Prediction</span>
            </div>
            <div className="text-2xl font-black mb-1" style={{ color: getRiskColor(project.riskScore) }}>
              {Math.round(project.delayProbability * 100)}%
            </div>
            <p className="text-xs text-slate-400 mb-3">
              {project.delayProbability > 0.8
                ? 'Very high probability of significant delay (12+ months). Immediate action recommended.'
                : project.delayProbability > 0.5
                ? 'Moderate-high delay probability. Project is running behind schedule.'
                : 'Low delay probability. Project appears on track.'}
            </p>
            <div className="text-xs text-slate-500">
              Based on: construction velocity, developer financials, RERA compliance, labor patterns
            </div>
          </div>

          {/* Blockchain Badge */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-semibold text-blue-300">Blockchain Verified</span>
            </div>
            <p className="text-xs text-slate-400">All satellite imagery and milestone data is timestamped and hash-anchored on the ledger. Tamper-proof for legal use.</p>
            <button className="mt-3 flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors">
              <ExternalLink className="w-3 h-3" /> View on-chain record
            </button>
          </div>
        </div>
      </div>

      {/* Progress Chart */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-semibold">Construction Progress — Last 12 Months</h2>
            <p className="text-xs text-slate-400 mt-0.5">Actual vs expected progress based on satellite analysis</p>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-blue-400 inline-block" /> Actual</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-slate-500 border-dashed border-t inline-block" /> Expected</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={history}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
            <XAxis dataKey="date" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} tickFormatter={v => `${v}%`} />
            <Tooltip
              contentStyle={{ background: '#1E293B', border: '1px solid #334155', borderRadius: '12px', color: '#F1F5F9' }}
            />
            <ReferenceLine y={project.progressPct} stroke={getRiskColor(project.riskScore)} strokeDasharray="3 3" strokeWidth={1} />
            <Line type="monotone" dataKey="expected" stroke="#475569" strokeDasharray="5 5" strokeWidth={2} dot={false} name="expected" />
            <Line type="monotone" dataKey="progress" stroke="#3B82F6" strokeWidth={2.5} dot={{ fill: '#3B82F6', r: 3 }} activeDot={{ r: 5 }} name="progress" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Project Info + Alerts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Project Details */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h2 className="font-semibold mb-4">Project Details</h2>
          <div className="space-y-3">
            {[
              { label: 'Developer', value: project.developer, icon: Building2 },
              { label: 'Location', value: project.location, icon: MapPin },
              { label: 'City', value: project.city, icon: MapPin },
              { label: 'Total Units', value: project.totalUnits.toLocaleString('en-IN'), icon: Users },
              { label: 'RERA ID', value: project.reraId, icon: Shield },
              { label: 'Start Date', value: formatDate(project.startDate), icon: Calendar },
              { label: 'Expected Completion', value: formatDate(project.expectedCompletion), icon: Calendar },
              { label: 'Price Range', value: project.price, icon: TrendingUp },
            ].map(row => (
              <div key={row.label} className="flex items-center gap-3 py-2 border-b border-slate-800 last:border-0">
                <row.icon className="w-4 h-4 text-slate-500 flex-shrink-0" />
                <span className="text-sm text-slate-400 w-40 flex-shrink-0">{row.label}</span>
                <span className="text-sm font-medium">{row.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts for this project */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Project Alerts ({projectAlerts.length})</h2>
            <Link href="/dashboard/alerts" className="text-xs text-blue-400 hover:text-blue-300">View all alerts</Link>
          </div>

          {projectAlerts.length === 0 ? (
            <div className="text-center py-8 text-slate-500">
              <CheckCircle2 className="w-8 h-8 mx-auto mb-2 text-emerald-500" />
              <p className="text-sm">No alerts for this project</p>
            </div>
          ) : (
            <div className="space-y-3">
              {projectAlerts.map(alert => (
                <div key={alert.id} className={`p-4 rounded-xl border ${getSeverityColor(alert.severity)}`}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2 flex-1">
                      <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-semibold">{alert.title}</p>
                        <p className="text-xs mt-1 opacity-80 leading-relaxed">{alert.message}</p>
                        <div className="flex items-center gap-1 mt-2 opacity-60">
                          <Clock className="w-3 h-3" />
                          <span className="text-xs">{timeAgo(alert.createdAt)}</span>
                        </div>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full border capitalize flex-shrink-0 ${getSeverityColor(alert.severity)}`}>
                      {alert.severity}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Legal Report CTA */}
          {(project.status === 'critical' || project.status === 'stalled') && (
            <div className="mt-4 p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-semibold text-blue-300">Legal Report Available</span>
              </div>
              <p className="text-xs text-slate-400 mb-3">
                This project qualifies for a court-admissible legal report with blockchain-verified satellite evidence.
              </p>
              <button className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold py-2.5 rounded-xl transition-all">
                <Download className="w-4 h-4" /> Download Legal Report — ₹2,999
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
