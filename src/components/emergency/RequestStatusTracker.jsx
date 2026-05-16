import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { CheckCircle2, Clock, Truck, Navigation, XCircle, Phone, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

const STATUS_STEPS = [
  { key: 'pending',    icon: Clock,        label: 'Pending',     color: 'text-amber-500',  bg: 'bg-amber-100' },
  { key: 'dispatched', icon: Phone,        label: 'Dispatched',  color: 'text-blue-500',   bg: 'bg-blue-100' },
  { key: 'en_route',   icon: Truck,        label: 'En Route',    color: 'text-indigo-500', bg: 'bg-indigo-100' },
  { key: 'resolved',   icon: CheckCircle2, label: 'Resolved',    color: 'text-emerald-500',bg: 'bg-emerald-100' },
];

const typeLabels = {
  tire_repair: '🛞 Tire Repair',
  towing: '🚛 Towing',
  locked_car: '🔑 Locked Car',
  fuel_delivery: '⛽ Fuel Delivery',
  accident: '🚨 Accident',
  other: '❓ Other',
};

export default function RequestStatusTracker({ requestId, onNewRequest }) {
  const [request, setRequest] = useState(null);

  useEffect(() => {
    // Initial load — list all and find by id
    base44.entities.EmergencyRequest.list('-created_date', 100).then(results => {
      const found = results?.find(r => r.id === requestId);
      if (found) setRequest(found);
    });

    // Real-time subscription
    const unsubscribe = base44.entities.EmergencyRequest.subscribe((event) => {
      if (event.id === requestId && event.type === 'update') {
        setRequest(event.data);
      }
    });
    return unsubscribe;
  }, [requestId]);

  if (!request) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <RefreshCw className="w-6 h-6 animate-spin text-blue-500" />
      </div>
    );
  }

  const currentStepIndex = STATUS_STEPS.findIndex(s => s.key === request.status);
  const isCancelled = request.status === 'cancelled';

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-md"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
            isCancelled ? 'bg-red-100' : 'bg-blue-100'
          }`}>
            {isCancelled
              ? <XCircle className="w-10 h-10 text-red-500" />
              : <CheckCircle2 className="w-10 h-10 text-blue-600" />
            }
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Help is on the way!</h2>
          <p className="text-slate-500 text-sm mt-1">{typeLabels[request.type]}</p>
        </div>

        {/* Status Steps */}
        {!isCancelled && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 mb-4">
            <h3 className="text-sm font-semibold text-slate-700 mb-4">Request Status</h3>
            <div className="space-y-3">
              {STATUS_STEPS.map((step, idx) => {
                const Icon = step.icon;
                const isDone = idx <= currentStepIndex;
                const isActive = idx === currentStepIndex;
                return (
                  <div key={step.key} className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                      isDone ? step.bg : 'bg-slate-100'
                    }`}>
                      <Icon className={`w-4 h-4 ${isDone ? step.color : 'text-slate-300'}`} />
                    </div>
                    <div className="flex-1">
                      <span className={`text-sm font-medium ${isDone ? 'text-slate-900' : 'text-slate-400'}`}>
                        {step.label}
                      </span>
                      {isActive && (
                        <span className="ml-2 text-xs font-semibold text-blue-600 animate-pulse">● Now</span>
                      )}
                    </div>
                    {isDone && !isActive && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Assigned Provider */}
        {request.assigned_provider && (
          <div className="bg-blue-50 rounded-2xl p-4 mb-4 border border-blue-100">
            <p className="text-xs text-blue-600 font-semibold uppercase tracking-wide mb-1">Assigned Provider</p>
            <p className="text-slate-800 font-medium">{request.assigned_provider}</p>
          </div>
        )}

        {/* Region */}
        {request.region && (
          <div className="flex items-center gap-2 px-4 py-3 bg-slate-50 rounded-xl border border-slate-100 mb-4">
            <Navigation className="w-4 h-4 text-slate-400" />
            <span className="text-sm text-slate-600 capitalize">{request.region}</span>
          </div>
        )}

        {/* New Request button */}
        {(request.status === 'resolved' || request.status === 'cancelled') && (
          <button
            onClick={onNewRequest}
            className="w-full h-12 rounded-2xl bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 transition-colors"
          >
            New Request
          </button>
        )}
      </motion.div>
    </div>
  );
}