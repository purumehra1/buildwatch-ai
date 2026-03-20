import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { ProjectStatus, AlertSeverity } from "./data";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getStatusColor(status: ProjectStatus) {
  switch (status) {
    case 'on_track': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30';
    case 'delayed': return 'text-amber-400 bg-amber-400/10 border-amber-400/30';
    case 'critical': return 'text-orange-400 bg-orange-400/10 border-orange-400/30';
    case 'stalled': return 'text-red-400 bg-red-400/10 border-red-400/30';
  }
}

export function getStatusLabel(status: ProjectStatus) {
  switch (status) {
    case 'on_track': return 'On Track';
    case 'delayed': return 'Delayed';
    case 'critical': return 'Critical';
    case 'stalled': return 'Stalled';
  }
}

export function getSeverityColor(severity: AlertSeverity) {
  switch (severity) {
    case 'info': return 'text-blue-400 bg-blue-400/10 border-blue-400/30';
    case 'warning': return 'text-amber-400 bg-amber-400/10 border-amber-400/30';
    case 'critical': return 'text-red-400 bg-red-400/10 border-red-400/30';
  }
}

export function getRiskColor(score: number) {
  if (score >= 80) return '#EF4444';
  if (score >= 60) return '#F97316';
  if (score >= 40) return '#EAB308';
  return '#10B981';
}

export function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor(diff / 3600000);
  const minutes = Math.floor(diff / 60000);
  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  return `${minutes}m ago`;
}
