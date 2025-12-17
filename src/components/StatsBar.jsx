import { Activity, AlertTriangle, Gauge, Clock } from 'lucide-react';

export default function StatsBar({ vehicles, alerts }) {
  const vehicleArray = Object.values(vehicles);
  
  const onlineVehicles = vehicleArray.filter(v => v.status === 'online').length;
  const totalVehicles = vehicleArray.length;
  
  const alertsLastHour = alerts.filter(alert => {
    const alertTime = new Date(alert.timestamp);
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    return alertTime > oneHourAgo;
  }).length;
  
  const avgSpeed = vehicleArray.length > 0
    ? vehicleArray.reduce((sum, v) => sum + (v.speedKph || 0), 0) / vehicleArray.length
    : 0;

  const stats = [
    {
      label: 'Vehicles Online',
      value: `${onlineVehicles} / ${totalVehicles}`,
      icon: Activity,
      color: 'text-orange-500',
      bgColor: 'bg-white',
      borderColor: 'border-orange-500/30',
      glowColor: 'rgba(249, 115, 22, 0.2)'
    },
    {
      label: 'Alerts (Last Hour)',
      value: alertsLastHour.toString(),
      icon: AlertTriangle,
      color: 'text-red-500',
      bgColor: 'bg-white',
      borderColor: 'border-red-500/30',
      glowColor: 'rgba(239, 68, 68, 0.2)'
    },
    {
      label: 'Avg Speed',
      value: `${avgSpeed.toFixed(1)} km/h`,
      icon: Gauge,
      color: 'text-black',
      bgColor: 'bg-white',
      borderColor: 'border-gray-800/30',
      glowColor: 'rgba(0, 0, 0, 0.1)'
    },
    {
      label: 'Total Alerts',
      value: alerts.length.toString(),
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-white',
      borderColor: 'border-orange-600/30',
      glowColor: 'rgba(234, 88, 12, 0.2)'
    }
  ];

  return (
    <div className="border-b border-gray-300 shadow-sm" style={{ backgroundColor: '#f5f5f5' }}>
      <div className="px-6 py-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className={`${stat.bgColor} rounded-lg p-4 border-2 ${stat.borderColor} hover:shadow-lg transition-all duration-300`}
                style={{ 
                  boxShadow: `0 4px 12px ${stat.glowColor}`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = `0 8px 24px ${stat.glowColor}, 0 0 20px ${stat.glowColor}`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = `0 4px 12px ${stat.glowColor}`;
                }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-700 mb-1 font-medium">{stat.label}</p>
                    <p className={`text-2xl font-bold ${stat.color}`} style={{ textShadow: stat.color.includes('orange') ? '0 0 10px rgba(249, 115, 22, 0.3)' : 'none' }}>{stat.value}</p>
                  </div>
                  <div className={`${stat.color} opacity-30`} style={{ filter: stat.color.includes('orange') ? 'drop-shadow(0 0 8px rgba(249, 115, 22, 0.5))' : 'none' }}>
                    <Icon className="w-8 h-8" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

