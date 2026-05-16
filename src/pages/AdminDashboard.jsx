import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useLanguage } from '../components/i18n/LanguageContext';
import { useTranslation } from '../components/i18n/translations';
import AdminStatsCards from '../components/admin/AdminStatsCards';
import ReportsChart from '../components/admin/ReportsChart';
import AdminReportRow from '../components/admin/AdminReportRow';
import EmergencyRequestRow from '../components/admin/EmergencyRequestRow';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2, ShieldAlert } from 'lucide-react';

export default function AdminDashboard() {
  const { lang } = useLanguage();
  const { t } = useTranslation(lang);
  const queryClient = useQueryClient();
  const [user, setUser] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('reports');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    base44.auth.me().then(u => {
      setUser(u);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const { data: reports = [], isLoading: reportsLoading } = useQuery({
    queryKey: ['admin-reports'],
    queryFn: () => base44.entities.RoadReport.list('-created_date', 500),
  });

  const { data: emergencies = [], isLoading: emergenciesLoading } = useQuery({
    queryKey: ['admin-emergencies'],
    queryFn: () => base44.entities.EmergencyRequest.list('-created_date', 200),
  });

  const handleUpdate = () => {
    queryClient.invalidateQueries({ queryKey: ['admin-reports'] });
  };

  if (loading || reportsLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (user?.role !== 'admin') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 text-center">
        <ShieldAlert className="w-16 h-16 text-slate-300 mb-4" />
        <h2 className="text-xl font-bold text-slate-700">Admin Access Required</h2>
        <p className="text-slate-500 text-sm mt-1">You need admin privileges to access this dashboard.</p>
      </div>
    );
  }

  const filteredReports = statusFilter === 'all'
    ? reports
    : reports.filter(r => r.status === statusFilter);

  return (
    <div className="pb-24 md:pb-8">
      <div className="bg-slate-900 text-white px-4 pt-6 pb-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold">{t('dashboard')}</h1>
          <p className="text-slate-400 text-sm mt-1">{t('manageReports')}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-4 space-y-5">
        <AdminStatsCards reports={reports} emergencies={emergencies} t={t} />
        <ReportsChart reports={reports} />

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-slate-100 h-10 w-full">
            <TabsTrigger value="reports" className="flex-1 text-sm">{t('manageReports')}</TabsTrigger>
            <TabsTrigger value="emergencies" className="flex-1 text-sm">
              🚨 Emergency Requests
              {emergencies.filter(e => e.status === 'pending').length > 0 && (
                <span className="ml-2 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5">
                  {emergencies.filter(e => e.status === 'pending').length}
                </span>
              )}
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {activeTab === 'reports' && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold text-slate-900">{t('manageReports')}</h2>
              <Tabs value={statusFilter} onValueChange={setStatusFilter}>
                <TabsList className="bg-slate-100 h-9">
                  <TabsTrigger value="all" className="text-xs">{t('all')}</TabsTrigger>
                  <TabsTrigger value="reported" className="text-xs">{t('reported')}</TabsTrigger>
                  <TabsTrigger value="in_progress" className="text-xs">{t('inProgress')}</TabsTrigger>
                  <TabsTrigger value="resolved" className="text-xs">{t('resolved')}</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            <div className="space-y-2">
              {filteredReports.map(report => (
                <AdminReportRow key={report.id} report={report} onUpdate={handleUpdate} t={t} />
              ))}
              {filteredReports.length === 0 && (
                <div className="bg-white rounded-2xl p-8 text-center border border-slate-100">
                  <p className="text-slate-400 text-sm">{t('noReportsYet')}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'emergencies' && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold text-slate-900">Emergency Requests</h2>
              <span className="text-xs text-slate-500">{emergencies.length} total</span>
            </div>
            <div className="space-y-2">
              {emergencies.map(req => (
                <EmergencyRequestRow
                  key={req.id}
                  request={req}
                  onUpdate={() => queryClient.invalidateQueries({ queryKey: ['admin-emergencies'] })}
                />
              ))}
              {emergencies.length === 0 && (
                <div className="bg-white rounded-2xl p-8 text-center border border-slate-100">
                  <p className="text-slate-400 text-sm">No emergency requests yet</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}