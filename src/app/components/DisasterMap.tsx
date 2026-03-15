import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import { useEffect } from 'react';
import L from 'leaflet';

// Fix Leaflet default marker icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

interface RiskPoint {
  lat: number;
  lng: number;
  riskLevel: number;
  riskCategory: 'low' | 'medium' | 'high' | 'critical';
}

interface DisasterMapProps {
  riskPoints: RiskPoint[];
  center: [number, number];
  zoom: number;
}

function MapUpdater({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  
  return null;
}

const getRiskColor = (category: string) => {
  switch (category) {
    case 'low':
      return '#22c55e';
    case 'medium':
      return '#fbbf24';
    case 'high':
      return '#ef4444';
    case 'critical':
      return '#9333ea';
    default:
      return '#3b82f6';
  }
};

const getRiskRadius = (level: number) => {
  return 5 + (level * 15);
};

export function DisasterMap({ riskPoints, center, zoom }: DisasterMapProps) {
  return (
    <MapContainer
      center={center}
      zoom={zoom}
      style={{ height: '100%', width: '100%', borderRadius: '16px' }}
      className="z-0"
      scrollWheelZoom={true}
      attributionControl={true}
    >
      <MapUpdater center={center} zoom={zoom} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      {riskPoints.map((point, index) => (
        <CircleMarker
          key={`risk-point-${index}`}
          center={[point.lat, point.lng]}
          radius={getRiskRadius(point.riskLevel)}
          fillColor={getRiskColor(point.riskCategory)}
          fillOpacity={0.6}
          color="#fff"
          weight={2}
        >
          <Popup>
            <div className="p-2">
              <div className="font-semibold mb-1">Risk Level: {Math.round(point.riskLevel * 100)}%</div>
              <div className="text-sm text-gray-600 capitalize">Category: {point.riskCategory}</div>
              <div className="text-xs text-gray-500 mt-1">
                Lat: {point.lat.toFixed(4)}, Lng: {point.lng.toFixed(4)}
              </div>
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
