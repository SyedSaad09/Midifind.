import { Map as MapIcon, Navigation } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { HospitalWithBeds } from '../lib/supabase';

// Fix typical Leaflet icon issue with React
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl,
  iconRetinaUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

type MapSectionProps = {
  hospitals: HospitalWithBeds[];
  onMarkerClick?: (hospital: HospitalWithBeds) => void;
};

export default function MapSection({ hospitals, onMarkerClick }: MapSectionProps) {
  // Center on average coords or default to Nanded center
  const centerLat = hospitals.length > 0 
    ? hospitals.reduce((sum, h) => sum + h.latitude, 0) / hospitals.length 
    : 19.1691;
  const centerLng = hospitals.length > 0 
    ? hospitals.reduce((sum, h) => sum + h.longitude, 0) / hospitals.length 
    : 77.3060;

  return (
    <div className="bg-slate-900/40 backdrop-blur-md rounded-xl p-4 md:p-6 border border-slate-800/50 shadow-lg relative z-10 max-h-[360px] flex flex-col">
      <div className="flex items-center justify-between mb-4 flex-none">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600/20 p-2 rounded-lg text-blue-400">
            <MapIcon className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Live Hospital Map</h3>
            <p className="text-xs text-slate-400 font-medium">GPS navigation to nearest bed</p>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/60 backdrop-blur-sm rounded-lg h-[200px] md:h-[220px] mb-4 overflow-hidden border border-slate-700/50">
        <MapContainer 
          center={[centerLat, centerLng]} 
          zoom={13} 
          scrollWheelZoom={true} 
          className="w-full h-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />
          {hospitals.map((hospital) => (
            <Marker 
              key={hospital.id} 
              position={[hospital.latitude, hospital.longitude]}
              eventHandlers={{
                click: () => onMarkerClick && onMarkerClick(hospital),
              }}
            >
              <Popup>
                <div className="font-sans font-medium text-slate-800">
                  <h4 className="font-bold text-sm mb-1">{hospital.name}</h4>
                  <p className="text-xs">{hospital.location}</p>
                  <p className="text-xs text-slate-500 mt-1">{hospital.distance_km} km away</p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <a 
        href={`https://www.google.com/maps/search/hospitals+in+nanded`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-none bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors mt-auto shadow-sm"
      >
        <Navigation className="w-4 h-4" />
        Open Full Map
      </a>
    </div>
  );
}
