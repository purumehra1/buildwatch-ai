"use client";

import Link from "next/link";
import {
  AlertTriangle, TrendingUp, Building2, CheckCircle2,
  ArrowUpRight, Bell, Clock, Satellite, Brain, RefreshCw
} from "lucide-react";
import { PROJECTS, ALERTS } from "@/lib/data";
import { getStatusColor, getStatusLabel, getSeverityColor, timeAgo, getRiskColor } from "@/lib/utils";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from "recharts";

const portfolioData = [
  { month: 'Jul', onTrack: 12, delayed: 3, critical: 1, stalled: 1 },
  { month: 'Aug', onTrack: 11, delayed: 4, critical: 2, stalled: 1 },
  { month: 'Sep', onTrack: 10, delayed: 4, critical: 2, stalled: 2 },
  { month: 'Oct', onTrack: 10, delayed: 5, critical: 2, stalled: 2 },
  { month: 'Nov', onTrack: 9, delayed: 5, critical: 3, stalled: 2 },
  { month: 'Dec', onTrack: 8, delayed: 5, critical: 4, stalled: 3 },
];

const STAT_CARDS = [
  {
    label: 'Projects Monitored',
    value: PROJECTS.length.toString(),
    sub: 'Across 6 cities',
    icon: Building2,
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    change: '+2 this month',
    positive: true,
  },
  {
    label: 'Active Alerts',
    value: ALERTS.filter(a => !a.isRead).length.toString(),
    sub: '3 critical, 1 warning',
    icon: Bell,
    color: 'text-red-400',
    bg: 'bg-red-400/10',
    change: '+2 since last week',
    positive: false,
  },
  {
    label: 'On Track',
    value: PROJECTS.filter(p => p.status === 'on_track').length.toString(),
    sub: `of ${PROJECTS.length} total projects`,
    icon: CheckCircle2,
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10',
    change: '-1 from last month',
    positive: false,
  },
  {
    label: 'Stalled Projects',
    value: PROJECTS.filter(p => p.status === 'stalled').length.toString(),
    sub: 'Need immediate action',
    icon: AlertTriangle,
    color: 'text-orange-400',
    bg: 'bg-orange-400/10',
    change: 'Same as last month',
    positive: true,
  },
];

export default function DashboardPage() {
  const criticalProjects = PROJECTS.filter(p => p.status === 'critical' || p.status === 'stalled').slice(0, 4);
  const recentAlerts = ALERTS.slice(0, 5);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Portfolio Overview</h1>
          <p className="text-slate-400 text-sm mt-1">Last satellite scan: 2 hours ago</p>
        </div>
        <button className="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-300 border border-slate-700 hover:border-slate-600 px-4 py-2 rounded-xl transition-all">
          <RefreshCw className="w-4 h-4" />
          Refresh Scan
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STAT_CARDS.map(card => (
          <div key={card.label} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 ${card.bg} rounded-xl flex items-center justify-center`}>
                <card.icon className={`w-5 h-5 ${card.color}`} />
              </div>
              <span className={`text-xs ${card.positive ? 'text-emerald-400' : 'text-red-400'}`}>
                {card.change}
              </span>
            </div>
            <div className="text-3xl font-black mb-1">{card.value}</div>
            <div className="text-sm font-medium text-slate-300 mb-0.5">{card.label}</div>
            <div className="text-xs text-slate-500">{card.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Portfolio Trend Chart */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-semibold">Portfolio Health Trend</h2>
              <p className="text-xs text-slate-400 mt-0.5">Project status distribution over 6 months</p>
            </div>
            <TrendingUp className="w-4 h-4 text-slate-400" />
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={portfolioData}>
              <defs>
                <linearGradient id="onTrack" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="critical" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F97316" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#F97316" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
              <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#1E293B', border: '1px solid #334155', borderRadius: '12px', color: '#F1F5F9' }}
                itemStyle={{ color: '#CBD5E1' }}
              />
              <Area type="monotone" dataKey="onTrack" name="On Track" stroke="#10B981" fill="url(#onTrack)" strokeWidth={2} />
              <Area type="monotone" dataKey="delayed" name="Delayed" stroke="#EAB308" fill="none" strokeWidth={2} strokeDasharray="4 4" />
              <Area type="monotone" dataKey="critical" name="Critical" stroke="#F97316" fill="url(#critical)" strokeWidth={2} />
              <Area type="monotone" dataKey="stalled" name="Stalled" stroke="#EF4444" fill="none" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Alerts */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Recent Alerts</h2>
            <Link href="/dashboard/alerts" className="text-xs text-blue-400 hover:text-blue-300">View all</Link>
          </div>
          <div className="space-y-3">
            {recentAlerts.map(alert => (
              <div key={alert.id} className={`p-3 rounded-xl border ${getSeverityColor(alert.severity)} ${!alert.isRead ? 'opacity-100' : 'opacity-60'}`}>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold leading-tight truncate">{alert.title}</p>
                    <p className="text-xs opacity-70 mt-0.5 truncate">{alert.projectName}</p>
                    <div className="flex items-center gap-1 mt-1 opacity-60">
                      <Clock className="w-2.5 h-2.5" />
                      <span className="text-xs">{timeAgo(alert.createdAt)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Projects at Risk */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-semibold">Projects Requiring Attention</h2>
            <p className="text-xs text-slate-400 mt-0.5">Critical and stalled projects in your portfolio</p>
          </div>
          <Link href="/dashboard/projects" className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
            All Projects <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="space-y-3">
          {criticalProjects.map(project => (
            <Link key={project.id} href={`/dashboard/project/${project.id}`}
              className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-600 transition-all group">
              {/* Risk Indicator */}
              <div className="w-12 h-12 rounded-xl flex flex-col items-center justify-center border-2 flex-shrink-0"
                style={{ borderColor: getRiskColor(project.riskScore), background: `${getRiskColor(project.riskScore)}15` }}>
                <span className="text-sm font-black" style={{ color: getRiskColor(project.riskScore) }}>
                  {project.riskScore}
                </span>
                <span className="text-xs text-slate-400">risk</span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-sm truncate">{project.name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full border font-medium flex-shrink-0 ${getStatusColor(project.status)}`}>
                    {getStatusLabel(project.status)}
                  </span>
                </div>
                <p className="text-xs text-slate-400 truncate">{project.location}</p>
                <div className="mt-2 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all"
                    style={{ width: `${project.progressPct}%`, background: getRiskColor(project.riskScore) }} />
                </div>
              </div>

              <div className="text-right flex-shrink-0">
                <div className="text-sm font-bold">{project.progressPct}%</div>
                <div className="text-xs text-slate-400">progress</div>
                <div className="text-xs text-red-400 mt-1">{Math.round(project.delayProbability * 100)}% delay risk</div>
              </div>

              <div className="flex items-center gap-1">
                <Satellite className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* All Projects Grid */}
      <div>
        <h2 className="font-semibold mb-4">All Monitored Projects</h2>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {PROJECTS.map(project => (
            <Link key={project.id} href={`/dashboard/project/${project.id}`}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl overflow-hidden transition-all hover:-translate-y-0.5 group">
              {/* Image */}
              <div className="h-36 bg-slate-800 relative overflow-hidden">
                <img
                  src={project.imageUrl}
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder.jpg'; }}
                />
                <div className="absolute inset-0 satellite-overlay" />
                <div className="absolute top-3 right-3">
                  <span className={`text-xs px-2 py-1 rounded-full border font-medium ${getStatusColor(project.status)}`}>
                    {getStatusLabel(project.status)}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-slate-900/80 rounded-lg px-2 py-1">
                  <Satellite className="w-3 h-3 text-blue-400" />
                  <span className="text-xs text-slate-300">Live</span>
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-sm mb-0.5 truncate">{project.name}</h3>
                <p className="text-xs text-slate-400 mb-3 truncate">{project.developer} • {project.city}</p>

                <div className="mb-3">
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>Progress</span>
                    <span>{project.progressPct}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full rounded-full"
                      style={{ width: `${project.progressPct}%`, background: getRiskColor(project.riskScore) }} />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-slate-400">
                    <Brain className="w-3 h-3" />
                    <span>Delay risk: <span style={{ color: getRiskColor(project.riskScore) }}>{Math.round(project.delayProbability * 100)}%</span></span>
                  </div>
                  <span className="text-slate-500">{project.totalUnits.toLocaleString('en-IN')} units</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
