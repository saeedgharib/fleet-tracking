import { useState } from 'react';
import { Search, Truck } from 'lucide-react';
import { getVehicleStatus, getStatusColor, formatSpeed, formatTimestamp } from '../utils/vehicleStatus';

export default function VehicleList({ vehicles, selectedVehicleId, onVehicleSelect, onVehicleClick }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredVehicles = Object.entries(vehicles)
    .filter(([vehicleId, vehicle]) => {
      const matchesSearch = vehicleId.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || vehicle.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort(([, a], [, b]) => {
      // Sort by status: online first, then idle, then offline
      const statusOrder = { online: 0, idle: 1, offline: 2 };
      return (statusOrder[a.status] || 3) - (statusOrder[b.status] || 3);
    });

  const handleVehicleClick = (vehicleId) => {
    if (onVehicleSelect) {
      onVehicleSelect(vehicleId);
    }
    if (onVehicleClick) {
      onVehicleClick(vehicleId);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white rounded-lg shadow-lg border-2 border-gray-300" style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)' }}>
      <div className="px-4 py-3 border-b-2 border-gray-300 bg-gradient-to-r from-black via-gray-900 to-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-transparent to-orange-500/10"></div>
        <div className="relative">
          <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-3">
            <Truck className="w-5 h-5 text-orange-400" style={{ filter: 'drop-shadow(0 0 8px rgba(249, 115, 22, 0.6))' }} />
            Vehicles ({Object.keys(vehicles).length})
          </h2>
          
          {/* Search */}
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search vehicles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm transition-all"
              style={{ boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)' }}
            />
          </div>

          {/* Status Filter */}
          <div className="flex gap-2">
            {['all', 'online', 'idle', 'offline'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1 text-xs rounded-full transition-all font-medium ${
                  statusFilter === status
                    ? 'bg-orange-500 text-white border-2 border-orange-400'
                    : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-orange-300'
                }`}
                style={statusFilter === status ? { boxShadow: '0 0 15px rgba(249, 115, 22, 0.4)' } : {}}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        {filteredVehicles.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <Truck className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No vehicles found</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filteredVehicles.map(([vehicleId, vehicle]) => {
              const status = vehicle.status || getVehicleStatus(vehicle.timestamp);
              const isSelected = selectedVehicleId === vehicleId;
              
              return (
                <div
                  key={vehicleId}
                  onClick={() => handleVehicleClick(vehicleId)}
                  className={`p-3 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                    isSelected
                      ? 'border-orange-500 bg-orange-50/50 shadow-lg'
                      : 'border-gray-300 hover:border-orange-300 hover:shadow-md bg-white'
                  }`}
                  style={isSelected ? { boxShadow: '0 4px 16px rgba(249, 115, 22, 0.3)' } : { boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)' }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(status)}`} />
                      <span className="font-semibold text-sm">{vehicleId}</span>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-bold border ${
                      status === 'online' ? 'bg-orange-100 text-orange-700 border-orange-400' :
                      status === 'idle' ? 'bg-orange-50 text-orange-600 border-orange-300' :
                      'bg-gray-100 text-gray-800 border-gray-400'
                    }`} style={status === 'online' ? { boxShadow: '0 0 8px rgba(249, 115, 22, 0.2)' } : {}}>
                      {status.toUpperCase()}
                    </span>
                  </div>
                  
                  <div className="space-y-1 text-xs text-gray-600">
                    <div className="flex justify-between">
                      <span>Speed:</span>
                      <span className="font-medium">{formatSpeed(vehicle.speedKph)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Last Seen:</span>
                      <span className="font-medium">{formatTimestamp(vehicle.timestamp)}</span>
                    </div>
                    {vehicle.lat && vehicle.lng && (
                      <div className="text-xs text-gray-500 mt-1 pt-1 border-t">
                        📍 {vehicle.lat.toFixed(4)}, {vehicle.lng.toFixed(4)}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

