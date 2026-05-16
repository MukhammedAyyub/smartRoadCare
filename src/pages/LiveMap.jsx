import React, { useState, useMemo } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { useLanguage } from '../components/i18n/LanguageContext';
import { useTranslation } from '../components/i18n/translations';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import { Badge } from '@/components/ui/badge';
import { MapPin, Users, Loader2 } from 'lucide-react';
import moment from 'moment';
import 'leaflet/dist/leaflet.css';

const categoryEmojis = {
  pothole: "🕳️", crack: "⚡", illegal_obstacle: "🚧",
  traffic_sign: "🪧", streetlight: "💡", flooding: "🌊", other: "📋",
};

function getMarkerColor(report) {
  if (report.status === 'resolved') return '#10b981';
  if (report.status === 'in_progress' || report.status === 'assigned') return '#3b82f6';
  if (report.report_count >= 3 && (report.status === 'reported' || report.status === 'verified')) return '#ef4444';
  if (report.status === 'reported' || report.status === 'verified') return '#f59e0b';
  return '#6b7280';
}

function getMarkerRadius(report) {
  const base = 8;
  const extra = Math.min((report.report_count || 1) - 1, 5) * 2;
  return base + extra;
}

function MapLegend({ t }) {
  return (
    <div className="absolute bottom-4 left-4 z-[1000] bg-white/95 backdrop-blur-sm rounded-xl p-3 shadow-lg border border-slate-100">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-emerald-500" />
          <span className="text-xs text-slate-600">{t('resolved')}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500" />
          <span className="text-xs text-slate-600">{t('underRepair')}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-amber-500" />
          <span className="text-xs text-slate-600">{t('reported')}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <span className="text-xs text-slate-600">{t('criticalZone')}</span>
        </div>
      </div>
    </div>
  );
}

export default function LiveMap() {
  const { lang } = useLanguage();
  const { t } = useTranslation(lang);
  const [selected, setSelected] = useState(null);

  const { data: reports = [], isLoading } = useQuery({
    queryKey: ['reports-map'],
    queryFn: () => base44.entities.RoadReport.list('-created_date', 500),
  });

  const validReports = useMemo(() =>
    reports.filter(r => r.latitude && r.longitude),
    [reports]
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="pb-24 md:pb-8">
      <div className="bg-slate-900 text-white px-4 pt-6 pb-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold">{t('liveMap')}</h1>
          <p className="text-slate-400 text-sm mt-1">{validReports.length} {t('reports')}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-2">
        <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200" style={{ height: 'calc(100vh - 220px)', minHeight: '400px' }}>
          <MapContainer
            center={[41.2995, 69.2401]}
            zoom={12}
            className="h-full w-full"
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; OpenStreetMap'
            />
            {validReports.map((report) => (
              <CircleMarker
                key={report.id}
                center={[report.latitude, report.longitude]}
                radius={getMarkerRadius(report)}
                pathOptions={{
                  fillColor: getMarkerColor(report),
                  color: getMarkerColor(report),
                  weight: 2,
                  opacity: 0.8,
                  fillOpacity: 0.5,
                }}
                eventHandlers={{ click: () => setSelected(report) }}
              >
                <Popup>
                  <div className="min-w-[200px]">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">{categoryEmojis[report.category]}</span>
                      <span className="font-semibold text-sm">{report.title || report.category}</span>
                    </div>
                    {report.photo_url && (
                      <img src={report.photo_url} alt="" className="w-full h-24 object-cover rounded-lg mb-2" />
                    )}
                    <div className="space-y-1 text-xs text-slate-600">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {report.address || `${report.latitude?.toFixed(4)}, ${report.longitude?.toFixed(4)}`}
                      </div>
                      {report.report_count > 1 && (
                        <div className="flex items-center gap-1 text-orange-600 font-medium">
                          <Users className="w-3 h-3" />
                          {report.report_count} {t('reports')}
                        </div>
                      )}
                      <div className="text-slate-400">{moment(report.created_date).fromNow()}</div>
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
          <MapLegend t={t} />
        </div>
      </div>
    </div>
  );
}