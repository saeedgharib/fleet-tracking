import { useEffect, useRef } from 'react';
import { AlertCircle, Zap, MapPin, Clock } from 'lucide-react';
import { formatTimestamp } from '../utils/vehicleStatus';

const alertIcons = {
  SPEEDING: Zap,
  GEOFENCE_ENTER: MapPin,
  GEOFENCE_EXIT: MapPin,
  IDLE: Clock
};

const alertColors = {
  SPEEDING: {
    bg: 'bg-white',
    border: 'border-red-500/40',
    text: 'text-red-700',
    glow: 'rgba(239, 68, 68, 0.2)'
  },
  GEOFENCE_ENTER: {
    bg: 'bg-white',
    border: 'border-orange-500/40',
    text: 'text-orange-700',
    glow: 'rgba(249, 115, 22, 0.2)'
  },
  GEOFENCE_EXIT: {
    bg: 'bg-white',
    border: 'border-orange-600/40',
    text: 'text-orange-800',
    glow: 'rgba(234, 88, 12, 0.2)'
  },
  IDLE: {
    bg: 'bg-white',
    border: 'border-orange-400/40',
    text: 'text-orange-600',
    glow: 'rgba(251, 146, 60, 0.2)'
  }
};

export default function AlertsPanel({ alerts, onAlertClick }) {
  const alertsEndRef = useRef(null);

  useEffect(() => {
    // Auto-scroll to top when new alert arrives
    if (alertsEndRef.current) {
      alertsEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [alerts.length]);

  const getAlertIcon = (alertType) => {
    const Icon = alertIcons[alertType] || AlertCircle;
    return Icon;
  };

  const getAlertMessage = (alert) => {
    switch (alert.alertType) {
      case 'SPEEDING':
        return `Speeding: ${alert.details?.speedKph || 'N/A'} km/h (threshold: ${alert.details?.threshold || 'N/A'} km/h)`;
      case 'GEOFENCE_ENTER':
        return `Entered geofence: ${alert.details?.geofenceName || 'Unknown'}`;
      case 'GEOFENCE_EXIT':
        return `Exited geofence: ${alert.details?.geofenceName || 'Unknown'}`;
      case 'IDLE':
        return `Vehicle idle for ${alert.details?.idleMinutes || 'N/A'} minutes`;
      default:
        return alert.alertType;
    }
  };

  return (
    <div className="h-full flex flex-col bg-white rounded-lg shadow-lg border-2 border-gray-300" style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)' }}>
      <div className="px-4 py-3 border-b-2 border-gray-300 bg-gradient-to-r from-black via-gray-900 to-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-transparent to-orange-500/10"></div>
        <div className="relative flex items-center justify-between">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-orange-400" style={{ filter: 'drop-shadow(0 0 8px rgba(249, 115, 22, 0.6))' }} />
            Real-time Alerts
          </h2>
          <span className="text-sm font-bold text-white bg-orange-500 px-3 py-1 rounded-full border border-orange-400/50" style={{ boxShadow: '0 0 15px rgba(249, 115, 22, 0.4)' }}>
            {alerts.length}
          </span>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {alerts.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <AlertCircle className="w-12 h-12 mx-auto mb-2 opacity-30" />
            <p className="font-medium">No alerts yet</p>
            <p className="text-sm mt-1 text-gray-400">Alerts will appear here in real-time</p>
          </div>
        ) : (
          <>
            {alerts.map((alert, index) => {
              const Icon = getAlertIcon(alert.alertType);
              const colors = alertColors[alert.alertType] || { bg: 'bg-white', border: 'border-gray-300', text: 'text-gray-800', glow: 'rgba(0, 0, 0, 0.1)' };
              
              return (
                <div
                  key={`${alert.vehicleId}-${alert.timestamp}-${index}`}
                  className={`border-2 ${colors.border} ${colors.bg} ${colors.text} rounded-lg p-3 cursor-pointer transition-all duration-300 hover:scale-[1.02]`}
                  style={{ boxShadow: `0 2px 8px ${colors.glow}` }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = `0 4px 16px ${colors.glow}, 0 0 20px ${colors.glow}`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = `0 2px 8px ${colors.glow}`;
                  }}
                  onClick={() => onAlertClick && onAlertClick(alert)}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-sm">{alert.vehicleId}</span>
                        <span className="text-xs opacity-75">{formatTimestamp(alert.timestamp)}</span>
                      </div>
                      <p className="text-sm mb-1">{getAlertMessage(alert)}</p>
                      {alert.lat && alert.lng && (
                        <p className="text-xs opacity-75">
                          📍 {alert.lat.toFixed(4)}, {alert.lng.toFixed(4)}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
            <div ref={alertsEndRef} />
          </>
        )}
      </div>
    </div>
  );
}

