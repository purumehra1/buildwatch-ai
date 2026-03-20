"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Filter, Satellite, Brain, MapPin, SlidersHorizontal } from "lucide-react";
import { PROJECTS, ProjectStatus } from "@/lib/data";
import { getStatusColor, getStatusLabel, getRiskColor } from "@/lib/utils";

const STATUS_FILTERS: { label: string; value: ProjectStatus | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'On Track', value: 'on_track' },
  { label: 'Delayed', value: 'delayed' },
  { label: 'Critical', value: 'critical' },
  { label: 'Stalled', value: 'stalled' },
];

export default function ProjectsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | 'all'>('all');
  const [sortBy, setSortBy] = useState<'risk' | 'progress' | 'name'>('risk');

  const filtered = PROJECTS
    .filter(p => {
      if (statusFilter !== 'all' && p.status !== statusFilter) return false;
      if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.developer.toLowerCase().includes(search.toLowerCase()) && !p.city.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'risk') return b.riskScore - a.riskScore;
      if (sortBy === 'progress') return a.progressPct - b.progressPct;
      return a.name.localeCompare(b.name);
    });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Projects</h1>
        <p className="text-slate-400 text-sm mt-1">{PROJECTS.length} projects monitored across India</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search projects, developers, cities..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-xl text-sm text-slate-300 placeholder-slate-500 outline-none transition-colors"
          />
        </div>
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-slate-400" />
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as typeof sortBy)}
            className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-300 outline-none"
          >
            <option value="risk">Sort: Risk Score</option>
            <option value="progress">Sort: Progress</option>
            <option value="name">Sort: Name</option>
          </select>
        </div>
      </div>

      {/* Status Filter Pills */}
      <div className="flex items-center gap-2 flex-wrap">
        <Filter className="w-4 h-4 text-slate-400" />
        {STATUS_FILTERS.map(f => (
          <button
            key={f.value}
            onClick={() => setStatusFilter(f.value)}
            className={`text-sm px-3 py-1.5 rounded-xl transition-all font-medium ${
              statusFilter === f.value
                ? 'bg-blue-600 text-white'
                : 'bg-slate-900 border border-slate-700 text-slate-400 hover:text-slate-300'
            }`}
          >
            {f.label}
            <span className="ml-1.5 text-xs opacity-60">
              {f.value === 'all' ? PROJECTS.length : PROJECTS.filter(p => p.status === f.value).length}
            </span>
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(project => (
          <Link
            key={project.id}
            href={`/dashboard/project/${project.id}`}
            className="bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-2xl overflow-hidden transition-all hover:-translate-y-1 group"
          >
            {/* Satellite Image */}
            <div className="h-40 bg-slate-800 relative overflow-hidden">
              <img
                src={project.imageUrl}
                alt={project.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />

              {/* Status Badge */}
              <div className="absolute top-3 right-3">
                <span className={`text-xs px-2.5 py-1 rounded-full border font-medium backdrop-blur-sm ${getStatusColor(project.status)}`}>
                  {getStatusLabel(project.status)}
                </span>
              </div>

              {/* Live indicator */}
              <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-slate-900/70 backdrop-blur-sm rounded-lg px-2 py-1">
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                <Satellite className="w-3 h-3 text-blue-400" />
                <span className="text-xs text-slate-300">Live</span>
              </div>

              {/* Risk Score overlay */}
              <div className="absolute bottom-3 right-3 text-right">
                <div className="text-xs font-black text-lg leading-none" style={{ color: getRiskColor(project.riskScore), textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>
                  {project.riskScore}
                </div>
                <div className="text-xs text-slate-300" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.8)' }}>risk</div>
              </div>
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-sm mb-0.5 truncate">{project.name}</h3>
              <div className="flex items-center gap-1 text-xs text-slate-400 mb-3">
                <MapPin className="w-3 h-3" /> {project.city} · {project.developer}
              </div>

              {/* Progress */}
              <div className="mb-3">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-400">Progress</span>
                  <span className="font-medium">{project.progressPct}%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${project.progressPct}%`, background: `linear-gradient(90deg, ${getRiskColor(project.riskScore)}88, ${getRiskColor(project.riskScore)})` }}
                  />
                </div>
              </div>

              {/* Bottom Row */}
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Brain className="w-3 h-3" />
                  <span>Delay risk: <span style={{ color: getRiskColor(project.riskScore) }} className="font-semibold">{Math.round(project.delayProbability * 100)}%</span></span>
                </div>
                <span className="text-slate-500">{project.totalUnits.toLocaleString('en-IN')} units</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-slate-500">
          <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p>No projects match your filters</p>
        </div>
      )}
    </div>
  );
}
