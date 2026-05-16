import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Users, ChevronDown, ChevronUp, Wrench, Save } from 'lucide-react';
import moment from 'moment';

const statusColors = {
  reported: "bg-amber-100 text-amber-700",
  verified: "bg-blue-100 text-blue-700",
  assigned: "bg-purple-100 text-purple-700",
  in_progress: "bg-cyan-100 text-cyan-700",
  resolved: "bg-emerald-100 text-emerald-700",
};

const categoryEmojis = {
  pothole: "🕳️", crack: "⚡", illegal_obstacle: "🚧",
  traffic_sign: "🪧", streetlight: "💡", flooding: "🌊", other: "📋",
};

export default function AdminReportRow({ report, onUpdate, t }) {
  const [expanded, setExpanded] = useState(false);
  const [status, setStatus] = useState(report.status);
  const [team, setTeam] = useState(report.assigned_team || '');
  const [notes, setNotes] = useState(report.repair_notes || '');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await base44.entities.RoadReport.update(report.id, {
      status,
      assigned_team: team,
      repair_notes: notes,
    });
    onUpdate();
    setSaving(false);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-3 p-4 text-left hover:bg-slate-50 transition-colors"
      >
        <span className="text-xl">{categoryEmojis[report.category]}</span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-slate-900 truncate">{report.title || report.category}</p>
          <div className="flex items-center gap-3 mt-0.5">
            <span className="text-[10px] text-slate-400 flex items-center gap-1">
              <MapPin className="w-2.5 h-2.5" />{report.address || `${report.latitude?.toFixed(3)}, ${report.longitude?.toFixed(3)}`}
            </span>
            <span className="text-[10px] text-slate-400">{moment(report.created_date).fromNow()}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {report.report_count > 1 && (
            <Badge className="bg-orange-100 text-orange-700 text-[10px]">
              <Users className="w-2.5 h-2.5 mr-1" />{report.report_count}
            </Badge>
          )}
          <Badge className={`${statusColors[report.status]} text-[10px]`}>{t(report.status)}</Badge>
          {expanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 border-t border-slate-50 pt-3 space-y-3">
          {report.photo_url && (
            <img src={report.photo_url} alt="" className="w-full h-40 object-cover rounded-xl" />
          )}
          {report.description && <p className="text-sm text-slate-600">{report.description}</p>}
          {report.ai_analysis && (() => {
            try {
              const ai = JSON.parse(report.ai_analysis);
              return (
                <div className="p-2 bg-purple-50 rounded-lg">
                  <p className="text-xs font-medium text-purple-700">AI: {ai.detected_issues?.join(', ')}</p>
                </div>
              );
            } catch { return null; }
          })()}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-500 mb-1 block">{t('updateStatus')}</label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger className="rounded-lg text-xs h-9">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {['reported', 'verified', 'assigned', 'in_progress', 'resolved'].map(s => (
                    <SelectItem key={s} value={s}>{t(s)}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-xs text-slate-500 mb-1 block">{t('assignTeam')}</label>
              <Input value={team} onChange={(e) => setTeam(e.target.value)} className="rounded-lg text-xs h-9" placeholder="Team name..." />
            </div>
          </div>
          <div>
            <label className="text-xs text-slate-500 mb-1 block">{t('repairNotes')}</label>
            <Input value={notes} onChange={(e) => setNotes(e.target.value)} className="rounded-lg text-xs h-9" placeholder="Notes..." />
          </div>
          <Button onClick={handleSave} disabled={saving} size="sm" className="bg-slate-900 hover:bg-slate-800 rounded-lg">
            <Save className="w-3.5 h-3.5 mr-1.5" />
            {t('save')}
          </Button>
        </div>
      )}
    </div>
  );
}