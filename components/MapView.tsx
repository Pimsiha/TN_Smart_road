
import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { MOCK_ROADS, MOCK_BUSES, MOCK_SIGNALS } from '../constants';

const MapView: React.FC = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainer.current || mapInstance.current) return;

    // Centered on TN (Tamil Nadu)
    mapInstance.current = L.map(mapContainer.current).setView([13.0827, 80.2707], 11);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(mapInstance.current);

    // Add Road markers (custom dots)
    MOCK_ROADS.forEach(road => {
      L.circleMarker([road.lat, road.lng], {
        radius: 8,
        fillColor: "#003cff",
        color: "#fff",
        weight: 2,
        opacity: 1,
        fillOpacity: 0.8
      }).addTo(mapInstance.current!)
        .bindPopup(`<b>${road.name}</b><br/>Type: ${road.type}<br/>Condition: ${road.condition}%`);
    });

    // Add Bus markers
    MOCK_BUSES.forEach(bus => {
      const busIcon = L.divIcon({
        html: `<div class="bg-orange-500 w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white font-bold shadow-lg">🚌</div>`,
        className: '',
        iconSize: [32, 32]
      });
      L.marker([bus.lat, bus.lng], { icon: busIcon }).addTo(mapInstance.current!)
        .bindPopup(`<b>Bus Route ${bus.routeNumber}</b><br/>Next: ${bus.nextStop}`);
    });

    // Add Signal markers
    MOCK_SIGNALS.forEach(signal => {
      const road = MOCK_ROADS.find(r => r.id === signal.roadId);
      if (road) {
        L.circleMarker([road.lat + 0.005, road.lng + 0.005], {
          radius: 12,
          fillColor: signal.currentStatus === 'GREEN' ? '#22c55e' : '#ef4444',
          color: "#fff",
          weight: 4,
          opacity: 1,
          fillOpacity: 1
        }).addTo(mapInstance.current!)
          .bindPopup(`<b>${signal.location}</b><br/>Status: ${signal.currentStatus}`);
      }
    });

    return () => {
      mapInstance.current?.remove();
      mapInstance.current = null;
    };
  }, []);

  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Tamil Nadu Road Map</h2>
          <p className="text-slate-500">Live visualization of infrastructure and moving assets</p>
        </div>
        <div className="flex gap-2">
           <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              <span>Roads</span>
           </div>
           <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-orange-500"></span>
              <span>Buses</span>
           </div>
           <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              <span>Signals</span>
           </div>
        </div>
      </div>
      <div className="flex-1 bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm relative">
        <div ref={mapContainer} className="absolute inset-0 z-0" />
      </div>
    </div>
  );
};

export default MapView;
