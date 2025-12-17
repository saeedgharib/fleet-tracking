import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { CONFIG } from '../config';
import { formatSpeed, formatTimestamp } from '../utils/vehicleStatus';

// Fix for default marker icon in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Modern arrow marker with vehicle icon
const createVehicleIcon = (status, heading = 0, speedKph = 0, isSelected = false, vehicleId = '') => {
  const statusColors = {
    online: { fill: '#f97316', stroke: '#ea580c', glow: '#f97316', shadow: '#9a3412' }, // Orange for online
    idle: { fill: '#fb923c', stroke: '#f97316', glow: '#fb923c', shadow: '#ea580c' }, // Lighter orange for idle
    offline: { fill: '#1f2937', stroke: '#111827', glow: '#374151', shadow: '#000000' } // Dark gray/black for offline
  };
  
  const colors = statusColors[status] || statusColors.offline;
  const rotation = heading || 0;
  const hasSpeed = speedKph > 0;
  
  // Create modern arrow/vehicle marker
  const markerSize = isSelected ? 44 : 36;
  const iconSize = 36;
  
  return L.divIcon({
    className: `vehicle-arrow-marker ${isSelected ? 'selected' : ''}`,
    html: `
      <div style="
        width: ${markerSize}px;
        height: ${markerSize}px;
        position: relative;
        transform: rotate(${rotation}deg);
        transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        filter: drop-shadow(0 3px 6px rgba(0,0,0,0.4)) drop-shadow(0 0 12px ${colors.glow}50);
      ">
        <!-- Arrow/Vehicle Shape -->
        <svg width="${iconSize}" height="${iconSize}" viewBox="0 0 36 36" style="position: absolute; top: 0; left: 0;">
          <!-- Outer glow circle -->
          <circle cx="18" cy="18" r="16" fill="${colors.glow}" opacity="0.15"/>
          
          <!-- Main arrow/vehicle shape - pointing up (will be rotated) -->
          <path d="M18 6 L26 18 L22 18 L22 26 L14 26 L14 18 L10 18 Z" 
                fill="${colors.fill}" 
                stroke="${colors.stroke}" 
                stroke-width="2"
                stroke-linejoin="round"
                stroke-linecap="round"
                opacity="0.95"/>
          
          <!-- Inner highlight for depth -->
          <path d="M18 8 L24 18 L20 18 L20 24 L16 24 L16 18 L12 18 Z" 
                fill="white" 
                opacity="0.3"/>
          
          <!-- Speed indicator (pulsing center dot for moving vehicles) -->
          ${hasSpeed ? `
            <circle cx="18" cy="18" r="4" fill="white" opacity="0.95">
              <animate attributeName="opacity" values="0.95;0.4;0.95" dur="1.2s" repeatCount="indefinite"/>
              <animate attributeName="r" values="4;5;4" dur="1.2s" repeatCount="indefinite"/>
            </circle>
            <circle cx="18" cy="18" r="2" fill="${colors.stroke}">
              <animate attributeName="opacity" values="1;0.6;1" dur="1.2s" repeatCount="indefinite"/>
            </circle>
          ` : `
            <circle cx="18" cy="18" r="3" fill="${colors.stroke}" opacity="0.7"/>
          `}
          
          <!-- Status ring (thicker for selected) -->
          <circle cx="18" cy="18" r="17" 
                  fill="none" 
                  stroke="${colors.stroke}" 
                  stroke-width="${isSelected ? '3' : '2.5'}"
                  opacity="0.9"/>
        </svg>
        
        <!-- Vehicle ID badge -->
        <div style="
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%) rotate(-${rotation}deg);
          background: linear-gradient(135deg, white 0%, #f8f9fa 100%);
          color: ${colors.stroke};
          font-size: 10px;
          font-weight: 700;
          padding: 3px 8px;
          border-radius: 10px;
          border: 2px solid ${colors.stroke};
          white-space: nowrap;
          box-shadow: 0 2px 6px rgba(0,0,0,0.25);
          pointer-events: none;
          letter-spacing: 0.3px;
        ">${vehicleId}</div>
      </div>
    `,
    iconSize: [markerSize, markerSize + 12], // Extra height for badge
    iconAnchor: [markerSize / 2, markerSize / 2],
    popupAnchor: [0, -(markerSize / 2 + 5)]
  });
};

// Component to handle map updates
function MapUpdater({ vehicles, selectedVehicleId, onVehicleClick }) {
  const map = useMap();
  const markersRef = useRef({});

  useEffect(() => {
    if (selectedVehicleId && vehicles[selectedVehicleId]) {
      const vehicle = vehicles[selectedVehicleId];
      map.setView([vehicle.lat, vehicle.lng], map.getZoom(), {
        animate: true,
        duration: 0.5
      });
    }
  }, [selectedVehicleId, vehicles, map]);

  useEffect(() => {
    // Update marker positions smoothly
    // Note: Icons will update automatically via React re-render when vehicles prop changes
    Object.entries(vehicles).forEach(([vehicleId, vehicle]) => {
      if (markersRef.current[vehicleId]) {
        const marker = markersRef.current[vehicleId];
        marker.setLatLng([vehicle.lat, vehicle.lng]);
      }
    });
  }, [vehicles]);

  return null;
}

export default function Map({ vehicles, selectedVehicleId, onVehicleClick }) {
  const markersRef = useRef({});

  const handleMarkerClick = (vehicleId) => {
    if (onVehicleClick) {
      onVehicleClick(vehicleId);
    }
  };

  return (
    <div className="h-full w-full relative">
      <MapContainer
        center={CONFIG.MAP_DEFAULT_CENTER}
        zoom={CONFIG.MAP_DEFAULT_ZOOM}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
      >
        {/* Modern map tile layer */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors | &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          subdomains="abcd"
          maxZoom={19}
        />
        
        <MapUpdater 
          vehicles={vehicles} 
          selectedVehicleId={selectedVehicleId}
          onVehicleClick={onVehicleClick}
        />

        {Object.entries(vehicles).map(([vehicleId, vehicle]) => {
          const status = vehicle.status || 'offline';
          const isSelected = selectedVehicleId === vehicleId;
          const heading = vehicle.heading !== null && vehicle.heading !== undefined ? vehicle.heading : 0;
          const speedKph = vehicle.speedKph || 0;
          
          return (
            <Marker
              key={vehicleId}
              position={[vehicle.lat, vehicle.lng]}
              icon={createVehicleIcon(status, heading, speedKph, isSelected, vehicleId)}
              eventHandlers={{
                click: () => handleMarkerClick(vehicleId),
                mouseover: (e) => {
                  e.target.openPopup();
                }
              }}
              ref={(ref) => {
                if (ref) markersRef.current[vehicleId] = ref;
              }}
            >
              <Popup className="vehicle-popup" closeButton={true} autoClose={false}>
                <div className="p-3 min-w-[220px]">
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
                    <h3 className="font-bold text-lg text-gray-800">{vehicleId}</h3>
                    <div className={`w-3 h-3 rounded-full ${
                      status === 'online' ? 'bg-orange-500' :
                      status === 'idle' ? 'bg-orange-400' : 'bg-gray-500'
                    } animate-pulse`} style={status === 'online' ? { boxShadow: '0 0 10px rgba(249, 115, 22, 0.6)' } : {}}></div>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 flex items-center gap-1 font-medium">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Status:
                      </span>
                      <span className={`font-bold px-3 py-1 rounded-lg border-2 ${
                        status === 'online' ? 'bg-orange-100 text-orange-700 border-orange-400' :
                        status === 'idle' ? 'bg-orange-50 text-orange-600 border-orange-300' : 'bg-gray-100 text-gray-800 border-gray-400'
                      }`} style={status === 'online' ? { boxShadow: '0 0 10px rgba(249, 115, 22, 0.3)' } : {}}>
                        {status.toUpperCase()}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        Speed:
                      </span>
                      <span className="font-semibold text-gray-800">{formatSpeed(vehicle.speedKph)}</span>
                    </div>
                    
                    {vehicle.heading !== null && vehicle.heading !== undefined && (
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                          </svg>
                          Heading:
                        </span>
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center relative" 
                               style={{ transform: `rotate(${heading}deg)` }}>
                            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-0 h-0 border-l-2 border-r-2 border-b-4 border-transparent border-b-gray-600"></div>
                          </div>
                          <span className="font-semibold text-gray-800 w-12 text-right">{heading.toFixed(0)}°</span>
                        </div>
                      </div>
                    )}
                    
                    <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                      <span className="text-gray-600 flex items-center gap-1 text-xs">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Last Seen:
                      </span>
                      <span className="font-medium text-gray-700 text-xs">{formatTimestamp(vehicle.timestamp)}</span>
                    </div>
                    
                    <div className="text-xs text-gray-400 mt-2 pt-2 border-t border-gray-100 text-center">
                      {new Date(vehicle.timestamp).toLocaleString()}
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}

