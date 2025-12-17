import { useState, useEffect, useCallback } from 'react';
import { SSEService } from './services/sseService';
import { SSE_ENDPOINTS, CONFIG, USE_MOCK_DATA } from './config';
import { getVehicleStatus } from './utils/vehicleStatus';
import { mockVehicles, mockAlerts, simulateVehicleMovement, simulateAlerts } from './services/mockData';
import Map from './components/Map';
import AlertsPanel from './components/AlertsPanel';
import VehicleList from './components/VehicleList';
import StatsBar from './components/StatsBar';
import { Wifi, WifiOff } from 'lucide-react';

function App() {
  // Use the config value directly (don't store in state as it won't change)
  const useMockData = USE_MOCK_DATA;
  
  const [vehicles, setVehicles] = useState(useMockData ? mockVehicles : {});
  const [alerts, setAlerts] = useState(useMockData ? mockAlerts : []);
  const [selectedVehicleId, setSelectedVehicleId] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState('disconnected');
  
  // Debug log - show what's happening
  useEffect(() => {
    const envVar = import.meta.env.VITE_USE_MOCK_DATA;
    const envVar2 = import.meta.env.VITE_API_URL;
    
    console.log('🚀 App initialized with:', {
      useMockData,
      USE_MOCK_DATA_from_config: USE_MOCK_DATA,
      envVar_raw: envVar,
      envVar_type: typeof envVar,
      envVar2_API_URL: envVar2,
      vehiclesCount: Object.keys(vehicles).length,
      alertsCount: alerts.length,
      willUseMockData: useMockData
    });
    
    if (useMockData) {
      console.warn('⚠️ Using MOCK DATA - Set VITE_USE_MOCK_DATA=false in .env and restart server to use real SSE');
    } else {
      console.info('✅ Using REAL SSE connections - Mock data is disabled');
    }
  }, [useMockData, vehicles, alerts]);

  // Initialize mock data simulation
  useEffect(() => {
    if (useMockData) {
      // Simulate vehicle movement
      const movementInterval = simulateVehicleMovement(mockVehicles, (updatedVehicle) => {
        setVehicles(prev => {
          const updated = { ...prev };
          updated[updatedVehicle.vehicleId] = {
            ...updatedVehicle,
            status: getVehicleStatus(updatedVehicle.timestamp)
          };
          return updated;
        });
      });

      // Simulate new alerts
      const alertInterval = simulateAlerts((newAlert) => {
        setAlerts(prev => {
          const newAlerts = [newAlert, ...prev];
          return newAlerts.slice(0, CONFIG.ALERT_HISTORY_LIMIT);
        });
      });

      return () => {
        clearInterval(movementInterval);
        clearInterval(alertInterval);
      };
    }
  }, [useMockData]);

  // Initialize SSE connections (only if not using mock data)
  useEffect(() => {
    if (useMockData) {
      setIsConnected(false);
      return;
    }

    const vehicleSSE = new SSEService(SSE_ENDPOINTS.VEHICLES, {
      maxReconnectAttempts: Infinity,
      reconnectDelay: 3000
    });

    const alertSSE = new SSEService(SSE_ENDPOINTS.ALERTS, {
      maxReconnectAttempts: Infinity,
      reconnectDelay: 3000
    });

    // Vehicle updates
    vehicleSSE.on('open', () => {
      setIsConnected(true);
      setConnectionStatus('connected');
      console.log('Vehicle SSE connected');
    });

    vehicleSSE.on('message', (data) => {
      if (data && data.vehicleId) {
        setVehicles(prev => {
          const updated = { ...prev };
          updated[data.vehicleId] = {
            ...data,
            status: getVehicleStatus(data.timestamp)
          };
          return updated;
        });
      }
    });

    vehicleSSE.on('error', (error) => {
      console.error('Vehicle SSE error:', error);
      setIsConnected(false);
      setConnectionStatus('error');
    });

    // Alert updates
    alertSSE.on('open', () => {
      console.log('Alert SSE connected');
    });

    alertSSE.on('message', (data) => {
      if (data && data.vehicleId && data.alertType) {
        setAlerts(prev => {
          const newAlerts = [data, ...prev];
          // Keep only the last N alerts
          return newAlerts.slice(0, CONFIG.ALERT_HISTORY_LIMIT);
        });
      }
    });

    alertSSE.on('error', (error) => {
      console.error('Alert SSE error:', error);
    });

    // Connect
    vehicleSSE.connect();
    alertSSE.connect();

    // Cleanup
    return () => {
      vehicleSSE.disconnect();
      alertSSE.disconnect();
    };
  }, [useMockData]);

  // Update vehicle status periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setVehicles(prev => {
        const updated = { ...prev };
        Object.keys(updated).forEach(vehicleId => {
          updated[vehicleId] = {
            ...updated[vehicleId],
            status: getVehicleStatus(updated[vehicleId].timestamp)
          };
        });
        return updated;
      });
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const handleAlertClick = useCallback((alert) => {
    if (alert.vehicleId) {
      setSelectedVehicleId(alert.vehicleId);
    }
  }, []);

  const handleVehicleSelect = useCallback((vehicleId) => {
    setSelectedVehicleId(vehicleId);
  }, []);

  return (
    <div className="h-screen flex flex-col" style={{ backgroundColor: '#f5f5f5' }}>
      {/* Header */}
      <header className="relative bg-gradient-to-r from-black via-gray-900 to-black text-white shadow-2xl overflow-hidden">
        {/* Orange glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-orange-400/5 to-orange-500/10"></div>
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-60"></div>
        
        <div className="relative px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center border border-orange-500/30 backdrop-blur-sm" style={{ boxShadow: '0 0 20px rgba(249, 115, 22, 0.3)' }}>
              <svg className="w-6 h-6 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Fleet Tracking Dashboard</h1>
              <p className="text-sm text-gray-300">Real-time vehicle monitoring & geo-event alerts</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {useMockData && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-orange-500/20 border border-orange-500/30 backdrop-blur-sm" style={{ boxShadow: '0 0 15px rgba(249, 115, 22, 0.2)' }}>
                <span className="text-sm font-medium text-orange-200">Demo Mode (Mock Data)</span>
              </div>
            )}
            <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border backdrop-blur-sm ${
              isConnected 
                ? 'bg-green-500/20 border-green-500/30' 
                : 'bg-red-500/20 border-red-500/30'
            }`} style={{ boxShadow: isConnected ? '0 0 15px rgba(34, 197, 94, 0.2)' : '0 0 15px rgba(239, 68, 68, 0.2)' }}>
              {isConnected ? (
                <>
                  <Wifi className="w-4 h-4 text-green-400" />
                  <span className="text-sm font-medium text-green-200">Connected</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-4 h-4 text-red-400" />
                  <span className="text-sm font-medium text-red-200">{useMockData ? 'Using Mock Data' : 'Disconnected'}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Stats Bar */}
      <StatsBar vehicles={vehicles} alerts={alerts} />

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden" style={{ backgroundColor: '#f5f5f5' }}>
        {/* Left Sidebar - Vehicle List */}
        <div className="w-80 border-r border-gray-300 p-4 overflow-hidden" style={{ backgroundColor: '#f5f5f5' }}>
          <VehicleList
            vehicles={vehicles}
            selectedVehicleId={selectedVehicleId}
            onVehicleSelect={handleVehicleSelect}
            onVehicleClick={handleVehicleSelect}
          />
        </div>

        {/* Center - Map */}
        <div className="flex-1 relative">
          <Map
            vehicles={vehicles}
            selectedVehicleId={selectedVehicleId}
            onVehicleClick={handleVehicleSelect}
          />
        </div>

        {/* Right Sidebar - Alerts */}
        <div className="w-96 border-l border-gray-300 p-4 overflow-hidden" style={{ backgroundColor: '#f5f5f5' }}>
          <AlertsPanel
            alerts={alerts}
            onAlertClick={handleAlertClick}
          />
        </div>
      </div>

      {/* Connection Status Toast */}
      {!isConnected && !useMockData && (
        <div className="fixed bottom-4 right-4 bg-black border border-red-500/50 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-pulse backdrop-blur-sm" style={{ boxShadow: '0 0 20px rgba(239, 68, 68, 0.4)' }}>
          <WifiOff className="w-5 h-5 text-red-400" />
          <span>Reconnecting to server...</span>
        </div>
      )}
      {useMockData && (
        <div className="fixed bottom-4 right-4 bg-black border border-orange-500/50 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 backdrop-blur-sm" style={{ boxShadow: '0 0 20px rgba(249, 115, 22, 0.4)' }}>
          <Wifi className="w-5 h-5 text-orange-400" />
          <span>Running with static mock data</span>
        </div>
      )}
    </div>
  );
}

export default App;

