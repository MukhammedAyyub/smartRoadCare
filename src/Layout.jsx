import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { Home, AlertTriangle, Map, Phone, BarChart3, User, Globe, Menu, X } from 'lucide-react';
import { LanguageProvider, useLanguage } from './components/i18n/LanguageContext';
import { useTranslation } from './components/i18n/translations';
import NotificationBell from './components/notifications/NotificationBell';
import NotificationToast from './components/notifications/NotificationToast';

function LayoutInner({ children, currentPageName }) {
  const { lang, setLang } = useLanguage();
  const { t } = useTranslation(lang);
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const isAdmin = user?.role === 'admin';

  const navItems = [
    { name: t('home'), page: 'Home', icon: Home },
    { name: t('report'), page: 'ReportIssue', icon: AlertTriangle },
    { name: t('map'), page: 'LiveMap', icon: Map },
    { name: t('emergency'), page: 'Emergency', icon: Phone },
    ...(isAdmin ? [{ name: t('admin'), page: 'AdminDashboard', icon: BarChart3 }] : []),
    { name: t('profile'), page: 'Profile', icon: User },
  ];

  const languages = [
    { code: 'en', label: 'EN' },
    { code: 'uz', label: 'UZ' },
    { code: 'ru', label: 'RU' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <style>{`
        :root {
          --brand-primary: #0f172a;
          --brand-accent: #3b82f6;
          --brand-success: #10b981;
          --brand-danger: #ef4444;
          --brand-warning: #f59e0b;
        }
      `}</style>

      {/* Top Header */}
      <header className="bg-slate-900 text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to={createPageUrl('Home')} className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center">
              <Map className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight hidden sm:block">{t('appName')}</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPageName === item.page;
              return (
                <Link
                  key={item.page}
                  to={createPageUrl(item.page)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-white/15 text-white'
                      : 'text-slate-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {/* Notification Bell */}
            <NotificationBell userEmail={user?.email} />

            {/* Language Switcher */}
            <div className="flex items-center bg-white/10 rounded-lg p-0.5">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                    lang === l.code ? 'bg-white text-slate-900' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            {/* Mobile menu button */}
            <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-white/10 bg-slate-900 pb-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPageName === item.page;
              return (
                <Link
                  key={item.page}
                  to={createPageUrl(item.page)}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-3 px-5 py-3 text-sm font-medium ${
                    isActive ? 'bg-white/10 text-white' : 'text-slate-400'
                  }`}
                >
                  <Icon className="w-4.5 h-4.5" />
                  {item.name}
                </Link>
              );
            })}
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1">
        {children}
      </main>

      {/* In-app notification toasts */}
      <NotificationToast />

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 safe-area-pb">
        <div className="flex justify-around items-center h-16">
          {navItems.slice(0, 5).map((item) => {
            const Icon = item.icon;
            const isActive = currentPageName === item.page;
            return (
              <Link
                key={item.page}
                to={createPageUrl(item.page)}
                className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all ${
                  isActive ? 'text-blue-600' : 'text-slate-400'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : ''}`} />
                <span className="text-[10px] font-medium">{item.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default function Layout({ children, currentPageName }) {
  return (
    <LanguageProvider>
      <LayoutInner currentPageName={currentPageName}>{children}</LayoutInner>
    </LanguageProvider>
  );
}