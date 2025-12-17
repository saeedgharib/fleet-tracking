import { CONFIG } from '../config';

/**
 * Determine vehicle status based on last seen timestamp
 */
export function getVehicleStatus(lastSeen) {
  if (!lastSeen) return 'offline';
  
  const now = new Date();
  const lastSeenDate = new Date(lastSeen);
  const secondsSinceLastSeen = (now - lastSeenDate) / 1000;
  
  if (secondsSinceLastSeen <= CONFIG.OFFLINE_THRESHOLD_SECONDS) {
    return 'online';
  }
  
  const minutesSinceLastSeen = secondsSinceLastSeen / 60;
  if (minutesSinceLastSeen <= CONFIG.IDLE_THRESHOLD_MINUTES) {
    return 'idle';
  }
  
  return 'offline';
}

/**
 * Get status badge color
 */
export function getStatusColor(status) {
  switch (status) {
    case 'online':
      return 'bg-green-500';
    case 'idle':
      return 'bg-orange-500';
    case 'offline':
      return 'bg-red-500';
    default:
      return 'bg-gray-500';
  }
}

/**
 * Format speed display
 */
export function formatSpeed(speedKph) {
  if (speedKph === null || speedKph === undefined) return 'N/A';
  return `${speedKph.toFixed(1)} km/h`;
}

/**
 * Format timestamp for display
 */
export function formatTimestamp(timestamp) {
  if (!timestamp) return 'Never';
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now - date;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  
  if (diffSec < 60) {
    return `${diffSec}s ago`;
  } else if (diffMin < 60) {
    return `${diffMin}m ago`;
  } else {
    return date.toLocaleTimeString();
  }
}

