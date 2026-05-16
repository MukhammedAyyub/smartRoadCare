import React from 'react';
import { motion } from 'framer-motion';

const categories = [
  { key: 'pothole', emoji: '🕳️' },
  { key: 'crack', emoji: '⚡' },
  { key: 'illegal_obstacle', emoji: '🚧' },
  { key: 'traffic_sign', emoji: '🪧' },
  { key: 'streetlight', emoji: '💡' },
  { key: 'flooding', emoji: '🌊' },
  { key: 'other', emoji: '📋' },
];

const categoryTranslationKeys = {
  pothole: 'pothole',
  crack: 'crack',
  illegal_obstacle: 'illegalObstacle',
  traffic_sign: 'trafficSign',
  streetlight: 'streetlight',
  flooding: 'flooding',
  other: 'other',
};

export default function CategorySelector({ selected, onSelect, t }) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-700 mb-2 block">{t('selectCategory')}</label>
      <div className="grid grid-cols-4 gap-2">
        {categories.map((cat) => (
          <motion.button
            key={cat.key}
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(cat.key)}
            className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all text-center ${
              selected === cat.key
                ? 'border-blue-500 bg-blue-50 shadow-sm'
                : 'border-slate-100 bg-white hover:border-slate-200'
            }`}
          >
            <span className="text-xl">{cat.emoji}</span>
            <span className="text-[10px] font-medium text-slate-600 leading-tight">
              {t(categoryTranslationKeys[cat.key])}
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}