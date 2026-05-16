import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { useLanguage } from '../components/i18n/LanguageContext';
import { useTranslation } from '../components/i18n/translations';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { UZBEKISTAN_REGIONS } from '../components/shared/LocationHelper';
import { Award, FileText, Star, Globe, MapPin, LogOut, Loader2, Trophy, Target, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const REWARD_TIERS = [
  { min: 0, name: 'Beginner', icon: '🌱', color: 'from-slate-400 to-slate-500' },
  { min: 50, name: 'Active Reporter', icon: '⭐', color: 'from-blue-400 to-blue-600' },
  { min: 150, name: 'Road Guardian', icon: '🛡️', color: 'from-purple-400 to-purple-600' },
  { min: 300, name: 'City Champion', icon: '🏆', color: 'from-amber-400 to-amber-600' },
  { min: 500, name: 'Legend', icon: '👑', color: 'from-red-400 to-pink-600' },
];

export default function Profile() {
  const { lang, setLang } = useLanguage();
  const { t } = useTranslation(lang);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [region, setRegion] = useState('');

  useEffect(() => {
    base44.auth.me().then(u => {
      setUser(u);
      setRegion(u.region || '');
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const { data: myReports = [] } = useQuery({
    queryKey: ['my-reports', user?.email],
    queryFn: () => user?.email ? base44.entities.RoadReport.filter({ reporter_email: user.email }) : [],
    enabled: !!user?.email,
  });

  const points = user?.reward_points || 0;
  const currentTier = [...REWARD_TIERS].reverse().find(tier => points >= tier.min) || REWARD_TIERS[0];
  const nextTier = REWARD_TIERS[REWARD_TIERS.indexOf(currentTier) + 1];
  const progress = nextTier ? ((points - currentTier.min) / (nextTier.min - currentTier.min)) * 100 : 100;

  const handleRegionChange = async (val) => {
    setRegion(val);
    await base44.auth.updateMe({ region: val });
  };

  const handleLangChange = (val) => {
    setLang(val);
    base44.auth.updateMe({ language: val });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-6">
        <p className="text-slate-500 mb-4">Please log in to view your profile</p>
        <Button onClick={() => base44.auth.redirectToLogin()} className="bg-slate-900 rounded-xl">
          Log In
        </Button>
      </div>
    );
  }

  return (
    <div className="pb-24 md:pb-8">
      {/* Profile Header */}
      <div className={`bg-gradient-to-br ${currentTier.color} text-white px-4 pt-6 pb-10`}>
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-3 text-4xl">
            {currentTier.icon}
          </div>
          <h1 className="text-xl font-bold">{user.full_name || 'User'}</h1>
          <p className="text-white/70 text-sm">{user.email}</p>
          <p className="text-white/90 text-sm font-semibold mt-2">{currentTier.name}</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 -mt-6 space-y-4">
        {/* Points Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white rounded-2xl p-5 border border-slate-100 shadow-md"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              <span className="text-sm font-semibold text-slate-700">{t('rewardPoints')}</span>
            </div>
            <span className="text-2xl font-bold text-slate-900">{points}</span>
          </div>
          {nextTier && (
            <>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${currentTier.color} transition-all duration-500`}
                  style={{ width: `${Math.min(progress, 100)}%` }}
                />
              </div>
              <div className="flex justify-between mt-1.5">
                <span className="text-[10px] text-slate-400">{currentTier.name}</span>
                <span className="text-[10px] text-slate-400">{nextTier.name} ({nextTier.min} pts)</span>
              </div>
            </>
          )}
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl p-4 text-center border border-slate-100 shadow-sm">
            <FileText className="w-5 h-5 text-blue-500 mx-auto mb-1" />
            <p className="text-xl font-bold text-slate-900">{myReports.length}</p>
            <p className="text-[10px] text-slate-500">{t('myReports')}</p>
          </div>
          <div className="bg-white rounded-2xl p-4 text-center border border-slate-100 shadow-sm">
            <Target className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
            <p className="text-xl font-bold text-slate-900">{myReports.filter(r => r.status === 'resolved').length}</p>
            <p className="text-[10px] text-slate-500">{t('resolved')}</p>
          </div>
          <div className="bg-white rounded-2xl p-4 text-center border border-slate-100 shadow-sm">
            <Zap className="w-5 h-5 text-amber-500 mx-auto mb-1" />
            <p className="text-xl font-bold text-slate-900">{user.reports_count || 0}</p>
            <p className="text-[10px] text-slate-500">{t('totalReports')}</p>
          </div>
        </div>

        {/* Settings */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-4">
          <h3 className="text-sm font-semibold text-slate-700">{t('settings')}</h3>

          <div>
            <label className="text-xs text-slate-500 mb-1.5 block flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" />{t('language')}
            </label>
            <Select value={lang} onValueChange={handleLangChange}>
              <SelectTrigger className="rounded-xl"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="uz">O'zbek</SelectItem>
                <SelectItem value="ru">Русский</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-xs text-slate-500 mb-1.5 block flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />{t('region')}
            </label>
            <Select value={region} onValueChange={handleRegionChange}>
              <SelectTrigger className="rounded-xl"><SelectValue placeholder={t('region')} /></SelectTrigger>
              <SelectContent>
                {Object.entries(UZBEKISTAN_REGIONS).map(([key, val]) => (
                  <SelectItem key={key} value={key}>{val.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Logout */}
        <Button
          variant="outline"
          className="w-full rounded-xl text-red-600 border-red-200 hover:bg-red-50"
          onClick={() => base44.auth.logout()}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );
}