import React from 'react';
import { AlertTriangle, CheckCircle2, Clock, Wrench, TrendingUp, Users } from 'lucide-react';

export default function AdminStatsCards({ reports, emergencies, t }) {
  const total = reports.length;
  const resolved = reports.filter(r => r.status === 'resolved').length;
  const pending = reports.filter(r => r.status === 'reported' || r.status === 'verified').length;
  const inProg = reports.filter(r => r.status === 'in_progress' || r.status === 'assigned').length;
  const pendingEmergencies = emergencies.filter(e => e.status === 'pending').length;
  const totalDuplicates = reports.reduce((sum, r) => sum + ((r.report_count || 1) - 1), 0);

  const stats = [
    { label: t('totalReports'), value: total, icon: AlertTriangle, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: t('resolved'), value: resolved, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: t('pending'), value: pending, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: t('inProgress'), value: inProg, icon: Wrench, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: t('emergency'), value: pendingEmergencies, icon: TrendingUp, color: 'text-red-600', bg: 'bg-red-50' },
    { label: 'Duplicates', value: totalDuplicates, icon: Users, color: 'text-cyan-600', bg: 'bg-cyan-50' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      {stats.map((s) => {
        const Icon = s.icon;
        return (
          <div key={s.label} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
            <div className={`w-9 h-9 rounded-xl ${s.bg} flex items-center justify-center mb-2`}>
              <Icon className={`w-4.5 h-4.5 ${s.color}`} />
            </div>
            <p className="text-2xl font-bold text-slate-900">{s.value}</p>
            <p className="text-xs text-slate-500 font-medium mt-0.5">{s.label}</p>
          </div>
        );
      })}
    </div>
  );
}