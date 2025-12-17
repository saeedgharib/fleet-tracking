/**
 * Mock data for development and testing
 */

// Mock vehicle data
export const mockVehicles = {
  'TRK-001': {
    vehicleId: 'TRK-001',
    lat: 24.8899,
    lng: 67.0282,
    speedKph: 65.5,
    heading: 120,
    timestamp: new Date().toISOString(),
    status: 'online'
  },
  'TRK-002': {
    vehicleId: 'TRK-002',
    lat: 24.8950,
    lng: 67.0350,
    speedKph: 0,
    heading: 0,
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(), // 5 minutes ago
    status: 'idle'
  },
  'TRK-003': {
    vehicleId: 'TRK-003',
    lat: 24.8800,
    lng: 67.0200,
    speedKph: 85.2,
    heading: 45,
    timestamp: new Date().toISOString(),
    status: 'online'
  },
  'TRK-004': {
    vehicleId: 'TRK-004',
    lat: 24.9000,
    lng: 67.0400,
    speedKph: 120.5,
    heading: 180,
    timestamp: new Date().toISOString(),
    status: 'online'
  },
  'TRK-005': {
    vehicleId: 'TRK-005',
    lat: 24.8700,
    lng: 67.0100,
    speedKph: 0,
    heading: 0,
    timestamp: new Date(Date.now() - 35 * 60 * 1000).toISOString(), // 35 minutes ago
    status: 'offline'
  },
  'TRK-006': {
    vehicleId: 'TRK-006',
    lat: 24.9100,
    lng: 67.0500,
    speedKph: 55.8,
    heading: 270,
    timestamp: new Date().toISOString(),
    status: 'online'
  },
  'TRK-007': {
    vehicleId: 'TRK-007',
    lat: 24.8850,
    lng: 67.0250,
    speedKph: 0,
    heading: 0,
    timestamp: new Date(Date.now() - 8 * 60 * 1000).toISOString(), // 8 minutes ago
    status: 'idle'
  },
  'TRK-008': {
    vehicleId: 'TRK-008',
    lat: 24.8750,
    lng: 67.0150,
    speedKph: 72.3,
    heading: 90,
    timestamp: new Date().toISOString(),
    status: 'online'
  }
};

// Mock alerts data
export const mockAlerts = [
  {
    vehicleId: 'TRK-004',
    alertType: 'SPEEDING',
    details: {
      speedKph: 120.5,
      threshold: 80
    },
    timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(), // 2 minutes ago
    lat: 24.9000,
    lng: 67.0400
  },
  {
    vehicleId: 'TRK-001',
    alertType: 'GEOFENCE_ENTER',
    details: {
      geofenceName: 'Warehouse A'
    },
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(), // 5 minutes ago
    lat: 24.8899,
    lng: 67.0282
  },
  {
    vehicleId: 'TRK-002',
    alertType: 'IDLE',
    details: {
      idleMinutes: 5
    },
    timestamp: new Date(Date.now() - 6 * 60 * 1000).toISOString(), // 6 minutes ago
    lat: 24.8950,
    lng: 67.0350
  },
  {
    vehicleId: 'TRK-003',
    alertType: 'GEOFENCE_EXIT',
    details: {
      geofenceName: 'Delivery Zone B'
    },
    timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(), // 10 minutes ago
    lat: 24.8800,
    lng: 67.0200
  },
  {
    vehicleId: 'TRK-007',
    alertType: 'IDLE',
    details: {
      idleMinutes: 8
    },
    timestamp: new Date(Date.now() - 9 * 60 * 1000).toISOString(), // 9 minutes ago
    lat: 24.8850,
    lng: 67.0250
  }
];

/**
 * Simulate vehicle movement (for demo purposes)
 */
export function simulateVehicleMovement(vehicles, callback) {
  const interval = setInterval(() => {
    const vehicleIds = Object.keys(vehicles);
    const randomVehicleId = vehicleIds[Math.floor(Math.random() * vehicleIds.length)];
    const vehicle = vehicles[randomVehicleId];
    
    if (vehicle && vehicle.status === 'online') {
      // Move vehicle slightly
      const updatedVehicle = {
        ...vehicle,
        lat: vehicle.lat + (Math.random() - 0.5) * 0.001,
        lng: vehicle.lng + (Math.random() - 0.5) * 0.001,
        speedKph: Math.max(0, vehicle.speedKph + (Math.random() - 0.5) * 10),
        heading: (vehicle.heading + (Math.random() - 0.5) * 20) % 360,
        timestamp: new Date().toISOString()
      };
      
      callback(updatedVehicle);
    }
  }, 3000); // Update every 3 seconds
  
  return interval;
}

/**
 * Simulate new alerts (for demo purposes)
 */
export function simulateAlerts(callback) {
  const alertTypes = ['SPEEDING', 'GEOFENCE_ENTER', 'GEOFENCE_EXIT', 'IDLE'];
  const vehicleIds = Object.keys(mockVehicles);
  
  const interval = setInterval(() => {
    if (Math.random() > 0.7) { // 30% chance every interval
      const randomVehicleId = vehicleIds[Math.floor(Math.random() * vehicleIds.length)];
      const randomAlertType = alertTypes[Math.floor(Math.random() * alertTypes.length)];
      const vehicle = mockVehicles[randomVehicleId];
      
      const alert = {
        vehicleId: randomVehicleId,
        alertType: randomAlertType,
        details: randomAlertType === 'SPEEDING' 
          ? { speedKph: 95 + Math.random() * 30, threshold: 80 }
          : randomAlertType === 'IDLE'
          ? { idleMinutes: 5 + Math.floor(Math.random() * 10) }
          : { geofenceName: `Zone ${String.fromCharCode(65 + Math.floor(Math.random() * 5))}` },
        timestamp: new Date().toISOString(),
        lat: vehicle.lat,
        lng: vehicle.lng
      };
      
      callback(alert);
    }
  }, 8000); // Check every 8 seconds
  
  return interval;
}

