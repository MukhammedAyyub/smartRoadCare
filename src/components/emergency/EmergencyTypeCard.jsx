import React from 'react';
import { motion } from 'framer-motion';

export default function EmergencyTypeCard({ icon, label, selected, onClick, color }) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
        selected
          ? `border-${color}-500 bg-${color}-50 shadow-sm`
          : 'border-slate-100 bg-white hover:border-slate-200'
      }`}
    >
      <span className="text-3xl">{icon}</span>
      <span className="text-xs font-semibold text-slate-700">{label}</span>
    </motion.button>
  );
}