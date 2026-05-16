import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { MapPin, ChevronRight, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import moment from 'moment';

const categoryIcons = {
  pothole: "🕳️",
  crack: "⚡",
  illegal_obstacle: "🚧",
  traffic_sign: "🪧",
  streetlight: "💡",
  flooding: "🌊",
  other: "📋",
};

const statusColors = {
  reported: "bg-amber-100 text-amber-700 border-amber-200",
  verified: "bg-blue-100 text-blue-700 border-blue-200",
  assigned: "bg-purple-100 text-purple-700 border-purple-200",
  in_progress: "bg-cyan-100 text-cyan-700 border-cyan-200",
  resolved: "bg-emerald-100 text-emerald-700 border-emerald-200",
};

export default function RecentReportsList({ reports, t }) {
  const recentReports = reports.slice(0, 5);

  if (recentReports.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-8 text-center border border-slate-100">
        <p className="text-slate-400 text-sm">{t('noReportsYet')}</p>
        <p className="text-slate-300 text-xs mt-1">{t('startReporting')}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-bold text-slate-900">{t('recentReports')}</h2>
        <Link to={createPageUrl('LiveMap')} className="text-blue-600 text-sm font-medium flex items-center gap-1">
          {t('viewAll')} <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
      <div className="space-y-2.5">
        {recentReports.map((report) => (
          <div key={report.id} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="text-2xl mt-0.5">{categoryIcons[report.category] || "📋"}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-sm text-slate-900 truncate">
                      {report.title || t(report.category) || report.category}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span className="text-xs text-slate-500 truncate">{report.address || `${report.latitude?.toFixed(4)}, ${report.longitude?.toFixed(4)}`}</span>
                    </div>
                  </div>
                  <Badge className={`text-[10px] font-semibold border ${statusColors[report.status]} shrink-0`}>
                    {t(report.status)}
                  </Badge>
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-[10px] text-slate-400">{moment(report.created_date).fromNow()}</span>
                  {report.report_count > 1 && (
                    <span className="flex items-center gap-1 text-[10px] text-orange-600 font-medium">
                      <Users className="w-3 h-3" />
                      {report.report_count} {t('reports')}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}