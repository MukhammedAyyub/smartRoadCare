import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Camera, Phone, Map, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export default function QuickActions({ t }) {
  const actions = [
    { label: t('reportDamage'), icon: Camera, page: 'ReportIssue', gradient: 'from-red-500 to-orange-500' },
    { label: t('getHelp'), icon: Phone, page: 'Emergency', gradient: 'from-blue-500 to-cyan-500' },
    { label: t('viewMap'), icon: Map, page: 'LiveMap', gradient: 'from-emerald-500 to-teal-500' },
    { label: t('rewardPoints'), icon: Award, page: 'Profile', gradient: 'from-purple-500 to-pink-500' },
  ];

  return (
    <div>
      <h2 className="text-lg font-bold text-slate-900 mb-3">{t('quickActions')}</h2>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((a, i) => {
          const Icon = a.icon;
          return (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={createPageUrl(a.page)}
                className="block group"
              >
                <div className={`bg-gradient-to-br ${a.gradient} rounded-2xl p-5 text-white transition-all group-hover:scale-[1.02] group-active:scale-[0.98] shadow-lg`}>
                  <Icon className="w-7 h-7 mb-3 opacity-90" />
                  <p className="font-semibold text-sm">{a.label}</p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}