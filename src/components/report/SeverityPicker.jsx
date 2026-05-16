import React from 'react';

const severities = [
  { key: 'low', color: 'bg-green-500', labelKey: 'low' },
  { key: 'medium', color: 'bg-yellow-500', labelKey: 'medium' },
  { key: 'high', color: 'bg-orange-500', labelKey: 'high' },
  { key: 'critical', color: 'bg-red-500', labelKey: 'critical' },
];

export default function SeverityPicker({ selected, onSelect, t }) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-700 mb-2 block">{t('severity')}</label>
      <div className="flex gap-2">
        {severities.map((s) => (
          <button
            key={s.key}
            type="button"
            onClick={() => onSelect(s.key)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border-2 text-sm font-medium transition-all ${
              selected === s.key
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-100 bg-white text-slate-600 hover:border-slate-200'
            }`}
          >
            <div className={`w-2.5 h-2.5 rounded-full ${s.color}`} />
            {t(s.labelKey)}
          </button>
        ))}
      </div>
    </div>
  );
}