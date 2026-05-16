import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useLanguage } from '../components/i18n/LanguageContext';
import { useTranslation } from '../components/i18n/translations';
import RegionalContacts from '../components/emergency/RegionalContacts';
import { getCurrentLocation } from '../components/shared/LocationHelper';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { UZBEKISTAN_REGIONS } from '../components/shared/LocationHelper';
import { Phone, Loader2, MapPin, Navigation } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import RequestStatusTracker from '../components/emergency/RequestStatusTracker';

const emergencyTypes = [
  { key: 'tire_repair', icon: '🛞', label: 'tireRepair' },
  { key: 'towing', icon: '🚛', label: 'towing' },
  { key: 'locked_car', icon: '🔑', label: 'lockedCar' },
  { key: 'fuel_delivery', icon: '⛽', label: 'fuelDelivery' },
  { key: 'accident', icon: '🚨', label: 'accident' },
  { key: 'other', icon: '❓', label: 'other' },
];

export default function Emergency() {
  const { lang } = useLanguage();
  const { t } = useTranslation(lang);

  const [selectedType, setSelectedType] = useState('');
  const [description, setDescription] = useState('');
  const [phone, setPhone] = useState('');
  const [region, setRegion] = useState('tashkent');
  const [location, setLocation] = useState(null);
  const [locating, setLocating] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(() => !!localStorage.getItem('emergency_request_id'));
  const [submittedRequestId, setSubmittedRequestId] = useState(() => localStorage.getItem('emergency_request_id'));

  useEffect(() => {
    getLocation();
  }, []);

  const getLocation = async () => {
    setLocating(true);
    try {
      const loc = await getCurrentLocation();
      setLocation(loc);
    } catch {
      setLocation({ latitude: 41.2995, longitude: 69.2401 });
    }
    setLocating(false);
  };

  const handleSubmit = async () => {
    if (!selectedType || !location) return;
    setSubmitting(true);

    let user;
    try { user = await base44.auth.me(); } catch {}

    const created = await base44.entities.EmergencyRequest.create({
      type: selectedType,
      description,
      latitude: location.latitude,
      longitude: location.longitude,
      region,
      status: 'pending',
      requester_email: user?.email || '',
      requester_phone: phone,
    });

    localStorage.setItem('emergency_request_id', created.id);
    setSubmittedRequestId(created.id);
    setSubmitted(true);
    setSubmitting(false);
  };

  if (submitted && submittedRequestId) {
    return (
      <div className="pb-24 md:pb-8">
        <div className="bg-gradient-to-br from-blue-600 to-cyan-500 text-white px-4 pt-6 pb-8">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold">{t('emergencyAssist')}</h1>
            <p className="text-blue-100 text-sm mt-1">Tracking your request</p>
          </div>
        </div>
        <div className="max-w-2xl mx-auto px-4 -mt-4">
          <RequestStatusTracker
            requestId={submittedRequestId}
            onNewRequest={() => { localStorage.removeItem('emergency_request_id'); setSubmitted(false); setSubmittedRequestId(null); setSelectedType(''); setDescription(''); setPhone(''); }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24 md:pb-8">
      <div className="bg-gradient-to-br from-blue-600 to-cyan-500 text-white px-4 pt-6 pb-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold">{t('emergencyAssist')}</h1>
          <p className="text-blue-100 text-sm mt-1">{t('requestHelp')}</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 -mt-4 space-y-5">
        {/* Emergency Types */}
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
          <label className="text-sm font-semibold text-slate-700 mb-3 block">{t('selectCategory')}</label>
          <div className="grid grid-cols-3 gap-2">
            {emergencyTypes.map((et) => (
              <motion.button
                key={et.key}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedType(et.key)}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                  selectedType === et.key
                    ? 'border-blue-500 bg-blue-50 shadow-sm'
                    : 'border-slate-100 bg-white hover:border-slate-200'
                }`}
              >
                <span className="text-3xl">{et.icon}</span>
                <span className="text-[11px] font-semibold text-slate-700 leading-tight text-center">{t(et.label)}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Location & Contact */}
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-slate-700">{t('address')}</label>
            <button onClick={getLocation} className="flex items-center gap-1.5 text-xs text-blue-600 font-medium">
              {locating ? <Loader2 className="w-3 h-3 animate-spin" /> : <Navigation className="w-3 h-3" />}
              GPS
            </button>
          </div>
          {location && (
            <div className="flex items-center gap-2 px-3 py-2 bg-emerald-50 rounded-xl">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span className="text-xs text-emerald-700 font-medium">
                {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
              </span>
            </div>
          )}
          <Select value={region} onValueChange={setRegion}>
            <SelectTrigger className="rounded-xl">
              <SelectValue placeholder={t('region')} />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(UZBEKISTAN_REGIONS).map(([key, val]) => (
                <SelectItem key={key} value={key}>{val.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t('phone')}
            className="rounded-xl"
          />
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={t('descPlaceholder')}
            className="rounded-xl min-h-[60px]"
          />
        </div>

        {/* Submit */}
        <Button
          onClick={handleSubmit}
          disabled={!selectedType || !location || submitting}
          className="w-full h-14 rounded-2xl text-base font-semibold bg-blue-600 hover:bg-blue-700 disabled:opacity-40 shadow-lg"
        >
          {submitting ? (
            <><Loader2 className="w-5 h-5 animate-spin mr-2" />{t('requesting')}</>
          ) : (
            <><Phone className="w-5 h-5 mr-2" />{t('requestHelp')}</>
          )}
        </Button>

        {/* Regional Contacts */}
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
          <RegionalContacts region={region} t={t} />
        </div>
      </div>
    </div>
  );
}