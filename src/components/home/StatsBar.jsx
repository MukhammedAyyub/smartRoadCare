import React from 'react';
import { AlertTriangle, CheckCircle2, Clock, Wrench } from 'lucide-react';

export default function StatsBar({ reports, t }) {
  const total = reports.length;
  const resolved = reports.filter(r => r.status === 'resolved').length;
  const pending = reports.filter(r => r.status === 'reported' || r.status === 'verified').length;
  const inProg = reports.filter(r => r.status === 'in_progress' || r.status === 'assigned').length;

  const stats = [
    { label: t('totalReports'), value: total, icon: AlertTriangle, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: t('resolved'), value: resolved, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: t('pending'), value: pending, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: t('inProgress'), value: inProg, icon: Wrench, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((s) => {
        const Icon = s.icon;
        return (
          <div key={s.label} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{s.value}</p>
                <p className="text-xs text-slate-500 font-medium">{s.label}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}