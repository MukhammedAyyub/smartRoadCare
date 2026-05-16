import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { ChevronDown, ChevronUp, Phone, MapPin, User, Clock } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const typeLabels = {
  tire_repair: '🛞 Tire Repair',
  towing: '🚛 Towing',
  locked_car: '🔑 Locked Car',
  fuel_delivery: '⛽ Fuel Delivery',
  accident: '🚨 Accident',
  other: '❓ Other',
};

const statusColors = {
  pending:    'bg-amber-100 text-amber-700',
  dispatched: 'bg-blue-100 text-blue-700',
  en_route:   'bg-indigo-100 text-indigo-700',
  resolved:   'bg-emerald-100 text-emerald-700',
  cancelled:  'bg-red-100 text-red-700',
};

export default function EmergencyRequestRow({ request, onUpdate }) {
  const [expanded, setExpanded] = useState(false);
  const [status, setStatus] = useState(request.status);
  const [provider, setProvider] = useState(request.assigned_provider || '');
  const [saving, setSaving] = useState(false);

  const statusMessages = {
    dispatched: { title: '🚀 Help Dispatched!', message: `A provider has been dispatched for your ${typeLabels[request.type]?.slice(2)} request.${provider ? ` Provider: ${provider}.` : ''}` },
    en_route:   { title: '🚗 Provider En Route!', message: `Your provider${provider ? ` (${provider})` : ''} is on the way to your location.` },
    resolved:   { title: '✅ Request Resolved', message: `Your ${typeLabels[request.type]?.slice(2)} request has been resolved. Stay safe!` },
    cancelled:  { title: '❌ Request Cancelled', message: `Your emergency request has been cancelled. Please contact us if you still need help.` },
  };

  const handleSave = async () => {
    setSaving(true);
    const previousStatus = request.status;
    await base44.entities.EmergencyRequest.update(request.id, {
      status,
      assigned_provider: provider,
    });

    // Send in-app notification if status changed and user email is known
    if (status !== previousStatus && request.requester_email && statusMessages[status]) {
      const msg = statusMessages[status];
      await base44.entities.Notification.create({
        user_email: request.requester_email,
        request_id: request.id,
        title: msg.title,
        message: msg.message,
        type: status,
        is_read: false,
      });
    }

    setSaving(false);
    onUpdate();
  };

  const timeAgo = (dateStr) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      <button
        className="w-full flex items-center justify-between p-4 text-left"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{typeLabels[request.type]?.split(' ')[0]}</span>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-slate-900">{typeLabels[request.type]?.slice(2)}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[request.status]}`}>
                {request.status}
              </span>
            </div>
            <div className="flex items-center gap-3 mt-0.5">
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3" />{timeAgo(request.created_date)}
              </span>
              {request.region && (
                <span className="text-xs text-slate-400 capitalize flex items-center gap-1">
                  <MapPin className="w-3 h-3" />{request.region}
                </span>
              )}
              {request.requester_email && (
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <User className="w-3 h-3" />{request.requester_email}
                </span>
              )}
            </div>
          </div>
        </div>
        {expanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
      </button>

      {expanded && (
        <div className="border-t border-slate-100 p-4 space-y-3 bg-slate-50">
          {request.description && (
            <p className="text-sm text-slate-600 bg-white rounded-xl p-3 border border-slate-100">{request.description}</p>
          )}

          {request.requester_phone && (
            <a
              href={`tel:${request.requester_phone}`}
              className="flex items-center gap-2 text-sm text-blue-600 font-medium"
            >
              <Phone className="w-4 h-4" />{request.requester_phone}
            </a>
          )}

          {request.latitude && (
            <a
              href={`https://maps.google.com/?q=${request.latitude},${request.longitude}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm text-blue-600 font-medium"
            >
              <MapPin className="w-4 h-4" />{request.latitude.toFixed(4)}, {request.longitude.toFixed(4)}
            </a>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-500 mb-1 block">Status</label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger className="rounded-xl bg-white h-9 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {['pending','dispatched','en_route','resolved','cancelled'].map(s => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500 mb-1 block">Assign Provider</label>
              <Input
                value={provider}
                onChange={e => setProvider(e.target.value)}
                placeholder="Provider name..."
                className="rounded-xl bg-white h-9 text-sm"
              />
            </div>
          </div>

          <Button
            onClick={handleSave}
            disabled={saving}
            className="w-full h-9 rounded-xl bg-slate-900 hover:bg-slate-800 text-sm"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      )}
    </div>
  );
}