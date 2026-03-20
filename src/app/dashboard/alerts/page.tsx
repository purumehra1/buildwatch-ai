"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, AlertTriangle, CheckCircle, Info, Filter, Search, ExternalLink, Clock } from "lucide-react";
import { ALERTS, AlertSeverity } from "@/lib/data";
import { getSeverityColor, timeAgo } from "@/lib/utils";

const SEVERITY_FILTERS: { label: string; value: AlertSeverity | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Critical', value: 'critical' },
  { label: 'Warning', value: 'warning' },
  { label: 'Info', value: 'info' },
];

export default function AlertsPage() {
  const [filter, setFilter] = useState<AlertSeverity | 'all'>('all');
  const [search, setSearch] = useState('');
  const [readState, setReadState] = useState<Record<string, boolean>>({});

  const filtered = ALERTS.filter(a => {
    if (filter !== 'all' && a.severity !== filter) return false;
    if (search && !a.title.toLowerCase().includes(search.toLowerCase()) && !a.projectName.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const unreadCount = ALERTS.filter(a => !a.isRead && !readState[a.id]).length;

  const markRead = (id: string) => setReadState(prev => ({ ...prev, [id]: true }));
  const markAllRead = () => {
    const state: Record<string, boolean> = {};
    ALERTS.forEach(a => { state[a.id] = true; });
    setReadState(state);
  };

  const SeverityIcon = ({ s }: { s: AlertSeverity }) => {
    if (s === 'critical') return <AlertTriangle className="w-4 h-4" />;
    if (s === 'warning') return <AlertTriangle className="w-4 h-4" />;
    return <Info className="w-4 h-4" />;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-3">
            Alerts
            {unreadCount > 0 && (
              <span className="text-sm bg-red-500 text-white px-2.5 py-0.5 rounded-full font-medium">{unreadCount} new</span>
            )}
          </h1>
          <p className="text-slate-400 text-sm mt-1">Real-time alerts from satellite monitoring and AI analysis</p>
        </div>
        <button onClick={markAllRead} className="text-sm text-slate-400 hover:text-slate-300 border border-slate-700 hover:border-slate-600 px-4 py-2 rounded-xl transition-all flex items-center gap-2">
          <CheckCircle className="w-4 h-4" /> Mark all read
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Critical', count: ALERTS.filter(a => a.severity === 'critical').length, color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/20' },
          { label: 'Warning', count: ALERTS.filter(a => a.severity === 'warning').length, color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/20' },
          { label: 'Info', count: ALERTS.filter(a => a.severity === 'info').length, color: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-400/20' },
        ].map(s => (
          <div key={s.label} className={`${s.bg} border ${s.border} rounded-2xl p-4 text-center`}>
            <div className={`text-2xl font-black ${s.color}`}>{s.count}</div>
            <div className="text-sm text-slate-400">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters + Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search alerts or projects..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-xl text-sm text-slate-300 placeholder-slate-500 outline-none transition-colors"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          {SEVERITY_FILTERS.map(f => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`text-sm px-3 py-2 rounded-xl transition-all ${
                filter === f.value
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-900 border border-slate-700 text-slate-400 hover:text-slate-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Alert List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-slate-500">
            <Bell className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p>No alerts match your filters</p>
          </div>
        ) : (
          filtered.map(alert => {
            const isRead = alert.isRead || readState[alert.id];
            return (
              <div
                key={alert.id}
                className={`bg-slate-900 border rounded-2xl p-5 transition-all ${
                  !isRead ? 'border-slate-600' : 'border-slate-800 opacity-70'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-2.5 rounded-xl border flex-shrink-0 ${getSeverityColor(alert.severity)}`}>
                    <SeverityIcon s={alert.severity} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-sm">{alert.title}</h3>
                          {!isRead && <div className="w-2 h-2 bg-blue-400 rounded-full flex-shrink-0" />}
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">
                          <Link href={`/dashboard/project/${alert.projectId}`} className="hover:text-blue-400 transition-colors">
                            {alert.projectName}
                          </Link>
                        </p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className={`text-xs px-2.5 py-1 rounded-full border font-medium capitalize ${getSeverityColor(alert.severity)}`}>
                          {alert.severity}
                        </span>
                        <div className="flex items-center gap-1 text-xs text-slate-500">
                          <Clock className="w-3 h-3" />
                          {timeAgo(alert.createdAt)}
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed mb-3">{alert.message}</p>

                    <div className="flex items-center gap-3">
                      <Link
                        href={`/dashboard/project/${alert.projectId}`}
                        className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" /> View Project
                      </Link>
                      {!isRead && (
                        <button
                          onClick={() => markRead(alert.id)}
                          className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-300 transition-colors"
                        >
                          <CheckCircle className="w-3 h-3" /> Mark as read
                        </button>
                      )}
                      {alert.severity === 'critical' && (
                        <button className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300 transition-colors ml-auto">
                          Download Legal Evidence
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
