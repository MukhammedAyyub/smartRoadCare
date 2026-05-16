import React, { useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, useMapEvents } from 'react-leaflet';
import { Map } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

function ClickHandler({ onLocationSelect }) {
  useMapEvents({
    click(e) {
      onLocationSelect({ latitude: e.latlng.lat, longitude: e.latlng.lng });
    }
  });
  return null;
}

export default function MapLocationPicker({ location, onLocationSelect }) {
  const [isOpen, setIsOpen] = useState(false);
  const center = location
    ? [location.latitude, location.longitude]
    : [41.2995, 69.2401];

  return (
    <div>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all ${
          isOpen ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
        }`}
      >
        <Map className="w-3.5 h-3.5" />
        Pick on Map
      </button>

      {isOpen && (
        <div className="mt-3 rounded-xl overflow-hidden border border-slate-200 shadow-sm">
          <div style={{ height: 260 }}>
            <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }}>
              <TileLayer
                url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                attribution="&copy; OpenStreetMap"
              />
              <ClickHandler onLocationSelect={onLocationSelect} />
              {location && (
                <CircleMarker
                  center={[location.latitude, location.longitude]}
                  radius={10}
                  pathOptions={{
                    fillColor: '#3b82f6',
                    color: '#1d4ed8',
                    weight: 2,
                    fillOpacity: 0.85,
                  }}
                />
              )}
            </MapContainer>
          </div>
          <p className="text-xs text-slate-500 text-center py-2 bg-slate-50 border-t border-slate-100">
            👆 Tap anywhere on the map to set your location
          </p>
        </div>
      )}
    </div>
  );
}