"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Satellite, LayoutDashboard, Bell, FileText, Map, Settings,
  LogOut, ChevronRight, Building2, TrendingUp
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Projects', href: '/dashboard/projects', icon: Building2 },
  { label: 'Alerts', href: '/dashboard/alerts', icon: Bell },
  { label: 'Reports', href: '/dashboard/reports', icon: FileText },
  { label: 'Map View', href: '/dashboard/map', icon: Map },
  { label: 'Analytics', href: '/dashboard/analytics', icon: TrendingUp },
];

export default function Sidebar() {
  const path = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-slate-900 border-r border-slate-800 flex flex-col z-40">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-slate-800">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <Satellite className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">BuildWatch<span className="text-blue-400"> AI</span></span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV.map(item => {
          const active = path === item.href || (item.href !== '/dashboard' && path.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group',
                active
                  ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
              )}
            >
              <item.icon className={cn('w-4 h-4 flex-shrink-0', active ? 'text-blue-400' : 'group-hover:text-slate-300')} />
              {item.label}
              {active && <ChevronRight className="w-3 h-3 ml-auto text-blue-400" />}
            </Link>
          );
        })}
      </nav>

      {/* Alerts badge */}
      <div className="px-3 py-2">
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3">
          <div className="flex items-center gap-2 mb-1">
            <Bell className="w-4 h-4 text-red-400" />
            <span className="text-xs font-semibold text-red-300">3 Critical Alerts</span>
          </div>
          <p className="text-xs text-slate-400">Projects need immediate attention</p>
        </div>
      </div>

      {/* User */}
      <div className="border-t border-slate-800 p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-sm font-bold">
            R
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium truncate">Rahul Sharma</div>
            <div className="text-xs text-slate-400 truncate">Premium Plan</div>
          </div>
        </div>
        <div className="flex gap-2">
          <Link href="/settings" className="flex-1 flex items-center justify-center gap-1 text-xs text-slate-400 hover:text-slate-300 py-1.5 rounded-lg hover:bg-slate-800 transition-colors">
            <Settings className="w-3 h-3" /> Settings
          </Link>
          <Link href="/" className="flex-1 flex items-center justify-center gap-1 text-xs text-slate-400 hover:text-slate-300 py-1.5 rounded-lg hover:bg-slate-800 transition-colors">
            <LogOut className="w-3 h-3" /> Sign Out
          </Link>
        </div>
      </div>
    </aside>
  );
}
