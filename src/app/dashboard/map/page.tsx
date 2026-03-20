"use client";

import { useState } from "react";
import Link from "next/link";
import { PROJECTS } from "@/lib/data";
import { getStatusColor, getStatusLabel, getRiskColor } from "@/lib/utils";
import { MapPin, Satellite, Brain, ChevronRight } from "lucide-react";

// Status colors for map markers
const STATUS_DOT: Record<string, string> = {
  on_track: '#10B981',
  delayed: '#EAB308',
  critical: '#F97316',
  stalled: '#EF4444',
};

export default function MapPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const selectedProject = PROJECTS.find(p => p.id === selected);

  // We render a stylized map UI with positioned pins
  // Using a CSS grid approximation of India since Leaflet requires SSR handling
  const cityPositions: Record<string, { top: string; left: string }> = {
    'Greater Noida': { top: '28%', left: '52%' },
    'Noida': { top: '27%', left: '53%' },
    'Gurugram': { top: '29%', left: '50%' },
    'Mumbai': { top: '52%', left: '38%' },
    'Bengaluru': { top: '68%', left: '46%' },
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="p-5 border-b border-slate-800 flex items-center justify-between flex-shrink-0">
        <div>
          <h1 className="text-xl font-bold">Map View</h1>
          <p className="text-slate-400 text-sm">All monitored projects across India</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-400">
          {[
            { color: '#10B981', label: 'On Track' },
            { color: '#EAB308', label: 'Delayed' },
            { color: '#F97316', label: 'Critical' },
            { color: '#EF4444', label: 'Stalled' },
          ].map(l => (
            <span key={l.label} className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: l.color }} />
              {l.label}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Map Area */}
        <div className="flex-1 relative bg-slate-900 overflow-hidden">
          {/* India outline SVG background */}
          <svg viewBox="0 0 800 900" className="absolute inset-0 w-full h-full opacity-20" preserveAspectRatio="xMidYMid meet">
            {/* Simplified India coastline path */}
            <path d="M 350 50 L 500 80 L 580 120 L 620 180 L 650 250 L 680 320 L 700 400 L 720 480 L 700 550 L 680 620 L 650 680 L 600 730 L 550 770 L 500 800 L 450 830 L 400 850 L 380 800 L 360 750 L 320 720 L 280 690 L 240 660 L 200 620 L 180 560 L 160 500 L 150 430 L 160 360 L 180 300 L 200 240 L 240 180 L 280 130 L 320 90 Z" 
              fill="none" stroke="#3B82F6" strokeWidth="2" />
            {/* Grid lines */}
            {[0, 100, 200, 300, 400, 500, 600, 700, 800].map(x => (
              <line key={x} x1={x} y1="0" x2={x} y2="900" stroke="#1E293B" strokeWidth="1" />
            ))}
            {[0, 100, 200, 300, 400, 500, 600, 700, 800, 900].map(y => (
              <line key={y} x1="0" y1={y} x2="800" y2={y} stroke="#1E293B" strokeWidth="1" />
            ))}
          </svg>

          {/* City labels and project clusters */}
          {Object.entries(cityPositions).map(([city, pos]) => {
            const cityProjects = PROJECTS.filter(p => p.city === city);
            const hasSelected = cityProjects.some(p => p.id === selected);
            const hasHighRisk = cityProjects.some(p => p.status === 'critical' || p.status === 'stalled');
            const topColor = STATUS_DOT[cityProjects.sort((a, b) => b.riskScore - a.riskScore)[0]?.status] || '#3B82F6';

            return (
              <div
                key={city}
                className="absolute cursor-pointer group"
                style={{ top: pos.top, left: pos.left, transform: 'translate(-50%, -50%)' }}
                onClick={() => setSelected(cityProjects[0]?.id || null)}
              >
                {/* Pulse ring */}
                <div
                  className="absolute inset-0 rounded-full animate-ping opacity-30"
                  style={{ background: topColor, transform: 'scale(2)' }}
                />
                {/* Marker */}
                <div
                  className="relative w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all group-hover:scale-125 text-sm font-black"
                  style={{
                    background: `${topColor}20`,
                    borderColor: topColor,
                    color: topColor,
                    boxShadow: hasSelected ? `0 0 20px ${topColor}80` : 'none',
                    transform: hasSelected ? 'scale(1.2)' : undefined,
                  }}
                >
                  {cityProjects.length}
                </div>
                {/* City label */}
                <div className="absolute top-full mt-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap">
                  <span className="text-xs text-slate-300 bg-slate-900/90 px-2 py-0.5 rounded-lg border border-slate-700">
                    {city}
                  </span>
                </div>
                {/* High risk badge */}
                {hasHighRisk && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-xs text-white font-bold">
                    !
                  </div>
                )}
              </div>
            );
          })}

          {/* Map attribution */}
          <div className="absolute bottom-3 right-3 text-xs text-slate-600 bg-slate-900/50 px-2 py-1 rounded-lg">
            BuildWatch AI — Satellite Map View
          </div>

          {/* Info overlay */}
          <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-sm border border-slate-700 rounded-xl p-4 max-w-xs">
            <div className="flex items-center gap-2 mb-2">
              <Satellite className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-semibold">Interactive Map</span>
            </div>
            <p className="text-xs text-slate-400">
              Click city markers to explore projects. Numbers show project count per city.
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {[
                { city: 'Greater Noida', alert: '2 critical' },
                { city: 'Noida', alert: '1 stalled' },
                { city: 'Mumbai', alert: '1 delayed' },
                { city: 'Bengaluru', alert: 'On track' },
              ].map(item => (
                <div key={item.city} className="text-xs">
                  <div className="font-medium text-slate-300">{item.city}</div>
                  <div className="text-slate-500">{item.alert}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Side Panel — Project List */}
        <div className="w-80 border-l border-slate-800 bg-slate-900 overflow-y-auto flex-shrink-0">
          <div className="p-4 border-b border-slate-800">
            <h2 className="font-semibold text-sm">All Projects ({PROJECTS.length})</h2>
            <p className="text-xs text-slate-400 mt-0.5">Sorted by risk score</p>
          </div>

          <div className="p-3 space-y-2">
            {PROJECTS.sort((a, b) => b.riskScore - a.riskScore).map(project => (
              <div
                key={project.id}
                onClick={() => setSelected(selected === project.id ? null : project.id)}
                className={`p-3 rounded-xl cursor-pointer transition-all border ${
                  selected === project.id
                    ? 'border-blue-500 bg-blue-500/10'
                    : 'border-slate-800 hover:border-slate-700 hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-black border"
                    style={{ borderColor: STATUS_DOT[project.status], color: STATUS_DOT[project.status], background: `${STATUS_DOT[project.status]}15` }}
                  >
                    {project.riskScore}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold truncate">{project.name}</p>
                    <div className="flex items-center gap-1 text-xs text-slate-400 mt-0.5">
                      <MapPin className="w-2.5 h-2.5" /> {project.city}
                    </div>
                    <div className="mt-1.5 h-1 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${project.progressPct}%`, background: STATUS_DOT[project.status] }} />
                    </div>
                  </div>
                </div>

                {selected === project.id && (
                  <div className="mt-3 pt-3 border-t border-slate-700">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className={`px-2 py-0.5 rounded-full border ${getStatusColor(project.status)}`}>{getStatusLabel(project.status)}</span>
                      <span className="text-slate-400">{project.progressPct}% complete</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-400 mb-3">
                      <Brain className="w-3 h-3" /> Delay risk: <span style={{ color: getRiskColor(project.riskScore) }} className="font-semibold ml-0.5">{Math.round(project.delayProbability * 100)}%</span>
                    </div>
                    <Link href={`/dashboard/project/${project.id}`} className="flex items-center justify-center gap-1 text-xs bg-blue-600 hover:bg-blue-500 text-white py-1.5 rounded-lg transition-all font-medium w-full">
                      View Details <ChevronRight className="w-3 h-3" />
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
