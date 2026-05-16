import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useLanguage } from '../components/i18n/LanguageContext';
import { useTranslation } from '../components/i18n/translations';
import PhotoUploader from '../components/report/PhotoUploader';
import CategorySelector from '../components/report/CategorySelector';
import SeverityPicker from '../components/report/SeverityPicker';
import { getCurrentLocation, getDistanceKm } from '../components/shared/LocationHelper';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import MapLocationPicker from '../components/report/MapLocationPicker';
import { MapPin, CheckCircle2, Loader2, Sparkles, Navigation } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const DUPLICATE_RADIUS_KM = 0.05; // 50 meters

export default function ReportIssue() {
  const { lang } = useLanguage();
  const { t } = useTranslation(lang);
  const navigate = useNavigate();

  const [photoFile, setPhotoFile] = useState(null);
  const [photoUrl, setPhotoUrl] = useState('');
  const [category, setCategory] = useState('');
  const [severity, setSeverity] = useState('medium');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [location, setLocation] = useState(null);
  const [locating, setLocating] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [pointsEarned, setPointsEarned] = useState(0);

  // Get location on mount
  useEffect(() => {
    getLocationNow();
  }, []);

  const getLocationNow = async () => {
    setLocating(true);
    try {
      const loc = await getCurrentLocation();
      setLocation(loc);
    } catch (e) {
      // default to Tashkent center
      setLocation({ latitude: 41.2995, longitude: 69.2401 });
    }
    setLocating(false);
  };

  const handlePhotoChange = async (file) => {
    if (!file) {
      setPhotoFile(null);
      setPhotoUrl('');
      setAiAnalysis('');
      return;
    }
    setPhotoFile(file);
    setIsAnalyzing(true);

    // Upload photo
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    setPhotoUrl(file_url);

    // AI Analysis
    const analysis = await base44.integrations.Core.InvokeLLM({
      prompt: `Analyze this road/infrastructure photo. Identify any road damage, potholes, cracks, obstacles, or safety issues. 
      Respond with a JSON object with:
      - detected_issues: array of strings describing issues found
      - suggested_category: one of "pothole", "crack", "illegal_obstacle", "traffic_sign", "streetlight", "flooding", "other"
      - suggested_severity: one of "low", "medium", "high", "critical"
      - confidence: number 0-100
      Be concise but accurate.`,
      file_urls: [file_url],
      response_json_schema: {
        type: "object",
        properties: {
          detected_issues: { type: "array", items: { type: "string" } },
          suggested_category: { type: "string" },
          suggested_severity: { type: "string" },
          confidence: { type: "number" }
        }
      }
    });

    setAiAnalysis(JSON.stringify(analysis));
    if (analysis.suggested_category) setCategory(analysis.suggested_category);
    if (analysis.suggested_severity) setSeverity(analysis.suggested_severity);
    setIsAnalyzing(false);
  };

  const handleSubmit = async () => {
    if (!category || !location) return;
    setSubmitting(true);

    // Check for duplicates within 50m radius
    const allReports = await base44.entities.RoadReport.list('-created_date', 200);
    const nearby = allReports.find(r =>
      r.category === category &&
      r.status !== 'resolved' &&
      getDistanceKm(location.latitude, location.longitude, r.latitude, r.longitude) < DUPLICATE_RADIUS_KM
    );

    let points = 10;
    let user;
    try { user = await base44.auth.me(); } catch {}

    if (nearby) {
      // Merge into existing report
      const mergedIds = [...(nearby.merged_report_ids || []), 'merged'];
      await base44.entities.RoadReport.update(nearby.id, {
        report_count: (nearby.report_count || 1) + 1,
        merged_report_ids: mergedIds,
        severity: severity === 'critical' ? 'critical' : nearby.severity,
      });
      points = 5; // less points for duplicate
    } else {
      // Create new report
      await base44.entities.RoadReport.create({
        title: description?.slice(0, 50) || category,
        description,
        category,
        severity,
        status: 'reported',
        photo_url: photoUrl,
        ai_analysis: aiAnalysis,
        latitude: location.latitude,
        longitude: location.longitude,
        address: address,
        region: 'tashkent',
        report_count: 1,
        merged_report_ids: [],
        reporter_email: user?.email || '',
        points_awarded: points,
      });
    }

    // Award points
    if (user) {
      await base44.auth.updateMe({
        reward_points: (user.reward_points || 0) + points,
        reports_count: (user.reports_count || 0) + 1,
      });
    }

    setPointsEarned(points);
    setSubmitted(true);
    setSubmitting(false);
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-10 h-10 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">{t('reportSubmitted')}</h2>
          <p className="text-lg text-emerald-600 font-semibold mt-2">+{pointsEarned} {t('pointsEarned')}</p>
          <Button
            className="mt-6 bg-slate-900 hover:bg-slate-800 rounded-xl px-8"
            onClick={() => navigate(createPageUrl('Home'))}
          >
            {t('home')}
          </Button>
        </motion.div>
      </div>
    );
  }

  const parsedAi = aiAnalysis ? (() => { try { return JSON.parse(aiAnalysis); } catch { return null; } })() : null;

  return (
    <div className="pb-24 md:pb-8">
      <div className="bg-gradient-to-br from-red-600 to-orange-500 text-white px-4 pt-6 pb-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold">{t('reportIssue')}</h1>
          <p className="text-red-100 text-sm mt-1">{t('reportDesc')}</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 -mt-4 space-y-5">
        {/* Photo */}
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
          <PhotoUploader
            photoUrl={photoUrl}
            onPhotoChange={handlePhotoChange}
            isAnalyzing={isAnalyzing}
            t={t}
          />

          {/* AI Analysis Result */}
          <AnimatePresence>
            {parsedAi && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-4 p-3 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border border-purple-100">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                    <span className="text-sm font-semibold text-purple-700">{t('detected')}</span>
                    <span className="text-xs text-purple-500 ml-auto">{parsedAi.confidence}% confidence</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {parsedAi.detected_issues?.map((issue, i) => (
                      <span key={i} className="px-2.5 py-1 bg-white rounded-lg text-xs text-slate-700 border border-purple-100">
                        {issue}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Category */}
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
          <CategorySelector selected={category} onSelect={setCategory} t={t} />
        </div>

        {/* Severity */}
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
          <SeverityPicker selected={severity} onSelect={setSeverity} t={t} />
        </div>

        {/* Location */}
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold text-slate-700">{t('address')}</label>
            <div className="flex items-center gap-2">
              <MapLocationPicker location={location} onLocationSelect={setLocation} />
              <button
                onClick={getLocationNow}
                className="flex items-center gap-1.5 text-xs text-blue-600 font-medium"
              >
                {locating ? <Loader2 className="w-3 h-3 animate-spin" /> : <Navigation className="w-3 h-3" />}
                {locating ? t('gettingLocation') : 'GPS'}
              </button>
            </div>
          </div>
          {location && (
            <div className="flex items-center gap-2 px-3 py-2 bg-emerald-50 rounded-xl mb-3">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span className="text-xs text-emerald-700 font-medium">
                {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
              </span>
            </div>
          )}
          <Input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder={t('address')}
            className="rounded-xl border-slate-200"
          />
        </div>

        {/* Description */}
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
          <label className="text-sm font-semibold text-slate-700 mb-2 block">{t('description')}</label>
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={t('descPlaceholder')}
            className="rounded-xl border-slate-200 min-h-[80px]"
          />
        </div>

        {/* Submit */}
        <Button
          onClick={handleSubmit}
          disabled={!category || !location || submitting}
          className="w-full h-14 rounded-2xl text-base font-semibold bg-slate-900 hover:bg-slate-800 disabled:opacity-40 shadow-lg"
        >
          {submitting ? (
            <><Loader2 className="w-5 h-5 animate-spin mr-2" />{t('submitting')}</>
          ) : (
            t('submit')
          )}
        </Button>
      </div>
    </div>
  );
}