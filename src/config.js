export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export const SSE_ENDPOINTS = {
  VEHICLES: `${API_URL}/stream/vehicles`,
  ALERTS: `${API_URL}/stream/alerts`
};

// Set to true to use mock/static data instead of SSE connections
// Defaults to true if env var is not set (for demo purposes)
// Vite env vars are always strings, so we check for explicit 'false'
const envMockData = import.meta.env.VITE_USE_MOCK_DATA;

// Explicit check: only disable mock data if explicitly set to string 'false'
// All other cases (undefined, 'true', '', etc.) will use mock data
export const USE_MOCK_DATA = !(envMockData === 'false' || envMockData === false);
// Debug log (remove in production)
if (import.meta.env.DEV) {
  console.log('🔧 Environment Configuration:', {
    'VITE_USE_MOCK_DATA (raw)': envMockData,
    'VITE_USE_MOCK_DATA (type)': typeof envMockData,
    'USE_MOCK_DATA (computed)': USE_MOCK_DATA,
    'VITE_API_URL': import.meta.env.VITE_API_URL || 'http://localhost:8080',
    'Note': envMockData === 'false' ? '✅ Mock data DISABLED - will connect to SSE' : '⚠️ Mock data ENABLED - using static data'
  });
}

export const CONFIG = {
  IDLE_THRESHOLD_MINUTES: 10,
  OFFLINE_THRESHOLD_SECONDS: 30,
  ALERT_HISTORY_LIMIT: 100,
  MAP_DEFAULT_CENTER: [24.8899, 67.0282], // Karachi, Pakistan
  MAP_DEFAULT_ZOOM: 12
};

