import React from 'react';
import { EMERGENCY_CONTACTS, UZBEKISTAN_REGIONS } from '../shared/LocationHelper';
import { Phone, Shield, Ambulance, Flame, Wrench, AlertTriangle } from 'lucide-react';

const contactIcons = {
  police: Shield,
  ambulance: Ambulance,
  fire: Flame,
  roadService: Wrench,
  gasEmergency: AlertTriangle,
};

const contactColors = {
  police: 'bg-blue-50 text-blue-700 border-blue-100',
  ambulance: 'bg-red-50 text-red-700 border-red-100',
  fire: 'bg-orange-50 text-orange-700 border-orange-100',
  roadService: 'bg-purple-50 text-purple-700 border-purple-100',
  gasEmergency: 'bg-yellow-50 text-yellow-700 border-yellow-100',
};

export default function RegionalContacts({ region, t }) {
  const contacts = EMERGENCY_CONTACTS[region] || EMERGENCY_CONTACTS.tashkent;
  const regionName = UZBEKISTAN_REGIONS[region]?.name || 'Tashkent';

  return (
    <div>
      <h3 className="text-sm font-semibold text-slate-700 mb-3">
        {t('emergencyContacts')} — {regionName}
      </h3>
      <div className="space-y-2">
        {Object.entries(contacts).map(([key, number]) => {
          const Icon = contactIcons[key] || Phone;
          const color = contactColors[key] || 'bg-slate-50 text-slate-700 border-slate-100';
          return (
            <a
              key={key}
              href={`tel:${number}`}
              className={`flex items-center gap-3 p-3 rounded-xl border ${color} transition-all hover:shadow-sm active:scale-[0.98]`}
            >
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold">{t(key)}</p>
                <p className="text-xs opacity-80">{number}</p>
              </div>
              <Phone className="w-4 h-4 opacity-50" />
            </a>
          );
        })}
      </div>
    </div>
  );
}