import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { useLanguage } from '../components/i18n/LanguageContext';
import { useTranslation } from '../components/i18n/translations';
import StatsBar from '../components/home/StatsBar';
import QuickActions from '../components/home/QuickActions';
import RecentReportsList from '../components/home/RecentReportsList';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const { lang } = useLanguage();
  const { t } = useTranslation(lang);
  const [user, setUser] = useState(null);

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const { data: reports = [], isLoading } = useQuery({
    queryKey: ['reports'],
    queryFn: () => base44.entities.RoadReport.list('-created_date', 50),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="pb-24 md:pb-8">
      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white px-4 pt-6 pb-8">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-slate-400 text-sm font-medium">{t('welcome')}{user?.full_name ? `, ${user.full_name}` : ''}</p>
            <h1 className="text-2xl md:text-3xl font-bold mt-1 tracking-tight">{t('roadSafety')}</h1>
          </motion.div>
          <div className="mt-6">
            <StatsBar reports={reports} t={t} />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 -mt-2 space-y-6">
        <QuickActions t={t} />
        <RecentReportsList reports={reports} t={t} />
      </div>
    </div>
  );
}