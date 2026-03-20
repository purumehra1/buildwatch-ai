"use client";

import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { TrendingUp, TrendingDown, AlertTriangle, Building2 } from "lucide-react";
import { PROJECTS } from "@/lib/data";

const monthlyScans = [
  { month: 'Jul', scans: 240, alerts: 12, reports: 8 },
  { month: 'Aug', scans: 252, alerts: 15, reports: 11 },
  { month: 'Sep', scans: 248, alerts: 18, reports: 14 },
  { month: 'Oct', scans: 260, alerts: 22, reports: 18 },
  { month: 'Nov', scans: 255, alerts: 19, reports: 16 },
  { month: 'Dec', scans: 268, alerts: 27, reports: 21 },
];

const cityData = [
  { city: 'Greater Noida', projects: 3, avgRisk: 91, stalled: 2 },
  { city: 'Noida', projects: 2, avgRisk: 72, stalled: 1 },
  { city: 'Gurugram', projects: 1, avgRisk: 31, stalled: 0 },
  { city: 'Mumbai', projects: 2, avgRisk: 41, stalled: 0 },
  { city: 'Bengaluru', projects: 2, avgRisk: 35, stalled: 0 },
];

const statusDist = [
  { name: 'On Track', value: PROJECTS.filter(p => p.status === 'on_track').length, color: '#10B981' },
  { name: 'Delayed', value: PROJECTS.filter(p => p.status === 'delayed').length, color: '#EAB308' },
  { name: 'Critical', value: PROJECTS.filter(p => p.status === 'critical').length, color: '#F97316' },
  { name: 'Stalled', value: PROJECTS.filter(p => p.status === 'stalled').length, color: '#EF4444' },
];

const riskTrend = [
  { month: 'Jul', avgRisk: 48 },
  { month: 'Aug', avgRisk: 52 },
  { month: 'Sep', avgRisk: 55 },
  { month: 'Oct', avgRisk: 58 },
  { month: 'Nov', avgRisk: 61 },
  { month: 'Dec', avgRisk: 64 },
];

export default function AnalyticsPage() {
  const avgRisk = Math.round(PROJECTS.reduce((s, p) => s + p.riskScore, 0) / PROJECTS.length);
  const avgProgress = Math.round(PROJECTS.reduce((s, p) => s + p.progressPct, 0) / PROJECTS.length);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-slate-400 text-sm mt-1">Portfolio-wide performance metrics and trends</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Avg Risk Score', value: avgRisk, suffix: '/100', icon: AlertTriangle, color: 'text-orange-400', trend: '+4 vs last month', up: false },
          { label: 'Avg Progress', value: avgProgress, suffix: '%', icon: TrendingUp, color: 'text-blue-400', trend: '+3% vs last month', up: true },
          { label: 'Satellite Scans', value: 268, suffix: '', icon: Building2, color: 'text-emerald-400', trend: '+5% vs last month', up: true },
          { label: 'Alerts Generated', value: 27, suffix: '', icon: AlertTriangle, color: 'text-red-400', trend: '+8 vs last month', up: false },
        ].map(kpi => (
          <div key={kpi.label} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
              <span className={`text-xs ${kpi.up ? 'text-emerald-400' : 'text-red-400'} flex items-center gap-0.5`}>
                {kpi.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {kpi.trend.split(' ')[0]}
              </span>
            </div>
            <div className="text-3xl font-black mb-1">{kpi.value}<span className="text-slate-500 text-lg">{kpi.suffix}</span></div>
            <div className="text-xs text-slate-400">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Monthly Activity */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h2 className="font-semibold mb-1">Monthly Activity</h2>
          <p className="text-xs text-slate-400 mb-4">Satellite scans, alerts, and reports generated</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyScans} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
              <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#1E293B', border: '1px solid #334155', borderRadius: '12px', color: '#F1F5F9' }}
              />
              <Legend wrapperStyle={{ color: '#94A3B8', fontSize: 12 }} />
              <Bar dataKey="scans" name="Satellite Scans" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="alerts" name="Alerts" fill="#F97316" radius={[4, 4, 0, 0]} />
              <Bar dataKey="reports" name="Reports" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Status Distribution Pie */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h2 className="font-semibold mb-1">Status Distribution</h2>
          <p className="text-xs text-slate-400 mb-4">Portfolio breakdown by project status</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={statusDist} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                {statusDist.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#1E293B', border: '1px solid #334155', borderRadius: '12px', color: '#F1F5F9' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {statusDist.map(s => (
              <div key={s.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                  <span className="text-slate-400">{s.name}</span>
                </span>
                <span className="font-semibold">{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Risk Trend */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h2 className="font-semibold mb-1">Portfolio Risk Trend</h2>
          <p className="text-xs text-slate-400 mb-4">Average developer risk score over time</p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={riskTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
              <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip contentStyle={{ background: '#1E293B', border: '1px solid #334155', borderRadius: '12px', color: '#F1F5F9' }} />
              <Line type="monotone" dataKey="avgRisk" name="Avg Risk" stroke="#F97316" strokeWidth={2.5} dot={{ fill: '#F97316', r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* City Breakdown */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h2 className="font-semibold mb-1">City Risk Breakdown</h2>
          <p className="text-xs text-slate-400 mb-4">Average risk score per city</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={cityData} layout="vertical" barSize={16}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" horizontal={false} />
              <XAxis type="number" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <YAxis type="category" dataKey="city" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} width={90} />
              <Tooltip contentStyle={{ background: '#1E293B', border: '1px solid #334155', borderRadius: '12px', color: '#F1F5F9' }} />
              <Bar dataKey="avgRisk" name="Avg Risk Score" radius={[0, 4, 4, 0]}>
                {cityData.map((entry, i) => (
                  <Cell key={i} fill={entry.avgRisk >= 70 ? '#EF4444' : entry.avgRisk >= 50 ? '#F97316' : entry.avgRisk >= 30 ? '#EAB308' : '#10B981'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Risk Projects Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <h2 className="font-semibold mb-4">High Risk Projects Requiring Attention</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-slate-400 border-b border-slate-800">
                <th className="text-left pb-3 font-medium">Project</th>
                <th className="text-left pb-3 font-medium">City</th>
                <th className="text-center pb-3 font-medium">Risk Score</th>
                <th className="text-center pb-3 font-medium">Progress</th>
                <th className="text-center pb-3 font-medium">Delay Prob.</th>
                <th className="text-left pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {PROJECTS.sort((a, b) => b.riskScore - a.riskScore).map(p => (
                <tr key={p.id} className="hover:bg-slate-800/50 transition-colors">
                  <td className="py-3 font-medium truncate max-w-40">{p.name}</td>
                  <td className="py-3 text-slate-400">{p.city}</td>
                  <td className="py-3 text-center">
                    <span className="font-black" style={{ color: p.riskScore >= 70 ? '#EF4444' : p.riskScore >= 40 ? '#F97316' : '#10B981' }}>
                      {p.riskScore}
                    </span>
                  </td>
                  <td className="py-3 text-center">{p.progressPct}%</td>
                  <td className="py-3 text-center" style={{ color: p.delayProbability > 0.7 ? '#EF4444' : p.delayProbability > 0.4 ? '#F97316' : '#10B981' }}>
                    {Math.round(p.delayProbability * 100)}%
                  </td>
                  <td className="py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full border capitalize font-medium inline-block`} style={{
                      color: p.status === 'on_track' ? '#10B981' : p.status === 'delayed' ? '#EAB308' : p.status === 'critical' ? '#F97316' : '#EF4444',
                      background: p.status === 'on_track' ? '#10B98115' : p.status === 'delayed' ? '#EAB30815' : p.status === 'critical' ? '#F9741615' : '#EF444415',
                      borderColor: p.status === 'on_track' ? '#10B98130' : p.status === 'delayed' ? '#EAB30830' : p.status === 'critical' ? '#F9741630' : '#EF444430',
                    }}>
                      {p.status.replace('_', ' ')}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
