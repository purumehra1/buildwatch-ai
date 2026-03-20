"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FileText, Download, Shield, Calendar, Building2,
  Plus, CheckCircle2, Clock, AlertTriangle, Loader2
} from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { getStatusColor, getStatusLabel, formatDate } from "@/lib/utils";

interface Report {
  id: string;
  projectId: string;
  projectName: string;
  type: string;
  status: 'ready' | 'generating' | 'pending';
  createdAt: string;
  size: string;
  pages: number;
}

const SAMPLE_REPORTS: Report[] = [
  {
    id: 'r1',
    projectId: 'p3',
    projectName: 'Supertech Eco Village 2',
    type: 'Legal Package',
    status: 'ready',
    createdAt: '2024-12-20T09:15:00Z',
    size: '4.2 MB',
    pages: 47,
  },
  {
    id: 'r2',
    projectId: 'p1',
    projectName: 'Mahagun Mywoods Phase 3',
    type: 'Monthly Progress',
    status: 'ready',
    createdAt: '2024-12-19T14:30:00Z',
    size: '1.8 MB',
    pages: 12,
  },
  {
    id: 'r3',
    projectId: 'p7',
    projectName: 'Jaypee Wish Town',
    type: 'Legal Package',
    status: 'ready',
    createdAt: '2024-12-18T11:00:00Z',
    size: '6.1 MB',
    pages: 68,
  },
  {
    id: 'r4',
    projectId: 'p5',
    projectName: 'Lodha Palava Phase 2',
    type: 'Quarterly Review',
    status: 'generating',
    createdAt: '2024-12-17T08:45:00Z',
    size: '—',
    pages: 0,
  },
];

const REPORT_TYPES = [
  {
    name: 'Monthly Progress Report',
    desc: 'Satellite progress photos, stage analysis, velocity metrics.',
    price: 'Included in Premium',
    icon: '📊',
  },
  {
    name: 'Legal Package',
    desc: 'Court-admissible report with blockchain-verified evidence, timeline analysis, developer risk.',
    price: '₹2,999',
    icon: '⚖️',
    premium: true,
  },
  {
    name: 'Quarterly Review',
    desc: 'Deep quarterly analysis with NLP developer financial assessment and RERA compliance check.',
    price: 'Included in Premium',
    icon: '📋',
  },
];

export default function ReportsPage() {
  const [generating, setGenerating] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [reports, setReports] = useState(SAMPLE_REPORTS);

  const handleGenerate = () => {
    if (!selectedProject || !selectedType) return;
    const project = PROJECTS.find(p => p.id === selectedProject);
    if (!project) return;

    const newReport: Report = {
      id: `r${Date.now()}`,
      projectId: selectedProject,
      projectName: project.name,
      type: selectedType,
      status: 'generating',
      createdAt: new Date().toISOString(),
      size: '—',
      pages: 0,
    };

    setReports(prev => [newReport, ...prev]);
    setGenerating(newReport.id);

    setTimeout(() => {
      setReports(prev => prev.map(r =>
        r.id === newReport.id
          ? { ...r, status: 'ready', size: '2.4 MB', pages: selectedType === 'Legal Package' ? 52 : 14 }
          : r
      ));
      setGenerating(null);
    }, 4000);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Reports</h1>
        <p className="text-slate-400 text-sm mt-1">AI-generated satellite analysis reports and legal documentation</p>
      </div>

      {/* Generate New Report */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <Plus className="w-4 h-4 text-blue-400" />
          Generate New Report
        </h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">Select Project</label>
            <select
              value={selectedProject}
              onChange={e => setSelectedProject(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 focus:border-blue-500 rounded-xl px-3 py-2.5 text-sm text-slate-300 outline-none transition-colors"
            >
              <option value="">Choose project...</option>
              {PROJECTS.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">Report Type</label>
            <select
              value={selectedType}
              onChange={e => setSelectedType(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 focus:border-blue-500 rounded-xl px-3 py-2.5 text-sm text-slate-300 outline-none transition-colors"
            >
              <option value="">Choose type...</option>
              {REPORT_TYPES.map(t => (
                <option key={t.name} value={t.name}>{t.name}</option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={handleGenerate}
              disabled={!selectedProject || !selectedType || !!generating}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition-all"
            >
              {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              {generating ? 'Generating...' : 'Generate Report'}
            </button>
          </div>
        </div>

        {selectedType === 'Legal Package' && (
          <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            Legal Package costs ₹2,999 (one-time). Includes blockchain-verified satellite imagery, full timeline analysis, and RERA-compliant documentation.
          </div>
        )}
      </div>

      {/* Report Types Info */}
      <div className="grid md:grid-cols-3 gap-4">
        {REPORT_TYPES.map(type => (
          <div key={type.name} className={`border rounded-2xl p-5 ${type.premium ? 'border-blue-500/30 bg-blue-500/5' : 'border-slate-800 bg-slate-900'}`}>
            <div className="text-2xl mb-3">{type.icon}</div>
            <h3 className="font-semibold text-sm mb-1">{type.name}</h3>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">{type.desc}</p>
            <div className={`text-xs font-semibold ${type.premium ? 'text-blue-400' : 'text-emerald-400'}`}>
              {type.price}
            </div>
          </div>
        ))}
      </div>

      {/* Report History */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <h2 className="font-semibold mb-4">Report History</h2>
        <div className="space-y-3">
          {reports.map(report => (
            <div key={report.id} className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                report.type === 'Legal Package' ? 'bg-blue-500/10' : 'bg-slate-700'
              }`}>
                {report.status === 'generating' ? (
                  <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />
                ) : report.type === 'Legal Package' ? (
                  <Shield className="w-5 h-5 text-blue-400" />
                ) : (
                  <FileText className="w-5 h-5 text-slate-400" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-semibold text-sm truncate">{report.type}</span>
                  {report.type === 'Legal Package' && (
                    <Shield className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                  )}
                </div>
                <Link href={`/dashboard/project/${report.projectId}`} className="text-xs text-slate-400 hover:text-blue-400 transition-colors truncate block">
                  {report.projectName}
                </Link>
                <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{formatDate(report.createdAt)}</span>
                  {report.status === 'ready' && (
                    <>
                      <span>{report.size}</span>
                      <span>{report.pages} pages</span>
                    </>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3">
                {report.status === 'ready' ? (
                  <>
                    <span className="flex items-center gap-1 text-xs text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Ready
                    </span>
                    <button className="flex items-center gap-1.5 text-sm bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg transition-all font-medium">
                      <Download className="w-3.5 h-3.5" /> Download
                    </button>
                  </>
                ) : (
                  <span className="flex items-center gap-1.5 text-xs text-blue-400">
                    <Clock className="w-3.5 h-3.5 animate-pulse" /> Generating...
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Blockchain verification notice */}
      <div className="flex items-start gap-3 p-4 bg-slate-900 border border-slate-800 rounded-2xl">
        <Shield className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-blue-300 mb-1">Blockchain-Verified Evidence</p>
          <p className="text-xs text-slate-400 leading-relaxed">
            All Legal Package reports include cryptographic hashes of satellite imagery anchored on our private ledger. 
            Each report contains a verification QR code admissible in RERA tribunals and civil courts. 
            <span className="text-blue-400 cursor-pointer hover:underline ml-1">Learn more about our verification system →</span>
          </p>
        </div>
      </div>
    </div>
  );
}
