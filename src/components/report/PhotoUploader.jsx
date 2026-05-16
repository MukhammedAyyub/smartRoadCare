import React, { useRef } from 'react';
import { Camera, Upload, X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PhotoUploader({ photoUrl, onPhotoChange, isAnalyzing, t }) {
  const fileRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (file) onPhotoChange(file);
  };

  return (
    <div>
      {!photoUrl ? (
        <div
          onClick={() => fileRef.current?.click()}
          className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50/50 transition-all"
        >
          <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-3">
            <Camera className="w-8 h-8 text-slate-400" />
          </div>
          <p className="text-sm font-semibold text-slate-700">{t('takePhoto')}</p>
          <p className="text-xs text-slate-400 mt-1">{t('uploadPhoto')}</p>
        </div>
      ) : (
        <div className="relative rounded-2xl overflow-hidden">
          <img src={photoUrl} alt="Report" className="w-full h-48 object-cover rounded-2xl" />
          {isAnalyzing && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-sm rounded-2xl">
              <div className="text-center text-white">
                <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2" />
                <p className="text-sm font-medium">{t('analyzing')}</p>
              </div>
            </div>
          )}
          {!isAnalyzing && (
            <button
              onClick={() => onPhotoChange(null)}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFile}
      />
    </div>
  );
}