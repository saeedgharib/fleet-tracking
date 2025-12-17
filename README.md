# Fleet Tracking Dashboard

A modern, real-time fleet tracking and geo-event alert system frontend built with React and Vite.

## Features

- 🗺️ **Live Map View** - Real-time vehicle positions on an interactive map
- 🚨 **Real-time Alerts** - Instant notifications for speeding, geofence events, and idle vehicles
- 📊 **Vehicle Management** - Searchable vehicle list with status indicators
- 📈 **Statistics Dashboard** - Live metrics including online vehicles, alerts, and average speed
- 🔄 **Server-Sent Events (SSE)** - Real-time updates without polling
- 🎨 **Modern UI/UX** - Sleek, responsive design with smooth animations

## Prerequisites

- Node.js 18+ and npm/yarn
- Backend API running on `http://localhost:8080` (or configure via `.env`)

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd fleet-tracking-ui
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` and set your backend API URL:
```
VITE_API_URL=http://localhost:8080
VITE_USE_MOCK_DATA=true  # Set to false to use real SSE connections
```

**Note:** By default, the app uses mock/static data so you can see the UI immediately without a backend. Set `VITE_USE_MOCK_DATA=false` to connect to your backend SSE endpoints.

## Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Building for Production

Build the production bundle:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Backend Integration

This frontend expects the following backend endpoints:

### SSE Endpoints

- **Vehicles Stream**: `GET /stream/vehicles`
  - Returns vehicle position updates in real-time
  - Expected payload:
    ```json
    {
      "vehicleId": "TRK-11",
      "lat": 24.889900,
      "lng": 67.028200,
      "speedKph": 55.4,
      "heading": 120,
      "timestamp": "2025-12-10T08:13:00Z"
    }
    ```

- **Alerts Stream**: `GET /stream/alerts`
  - Returns alert notifications in real-time
  - Expected payload:
    ```json
    {
      "vehicleId": "TRK-11",
      "alertType": "SPEEDING",
      "details": {"speedKph": 120, "threshold": 80},
      "timestamp": "2025-12-10T08:13:06Z",
      "lat": 24.8899,
      "lng": 67.0282
    }
    ```

## Project Structure

```
src/
├── components/          # React components
│   ├── Map.jsx         # Leaflet map with vehicle markers
│   ├── AlertsPanel.jsx # Real-time alerts display
│   ├── VehicleList.jsx # Vehicle list with filters
│   └── StatsBar.jsx    # Statistics dashboard
├── services/           # Service layer
│   └── sseService.js   # SSE connection management
├── utils/              # Utility functions
│   └── vehicleStatus.js # Vehicle status calculations
├── config.js           # Configuration constants
├── App.jsx             # Main application component
└── main.jsx            # Application entry point
```

## Features Overview

### Live Map
- Interactive map showing all vehicles in real-time
- Color-coded markers (green: online, orange: idle, red: offline)
- Click markers to view vehicle details
- Auto-centers on selected vehicle/alert

### Alerts Panel
- Real-time alert feed
- Alert types: SPEEDING, GEOFENCE_ENTER, GEOFENCE_EXIT, IDLE
- Click alerts to center map on vehicle
- Color-coded by alert type

### Vehicle List
- Searchable list of all vehicles
- Status filters (all, online, idle, offline)
- Real-time status updates
- Click to select and center on map

### Statistics
- Vehicles online count
- Alerts in last hour
- Average fleet speed
- Total alerts count

## Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Leaflet** - Map library
- **React-Leaflet** - React bindings for Leaflet
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **date-fns** - Date formatting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

