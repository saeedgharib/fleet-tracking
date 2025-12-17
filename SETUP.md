# Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Create a `.env` file in the root directory:

```bash
VITE_API_URL=http://localhost:8080
```

Replace `http://localhost:8080` with your backend API URL if different.

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Backend Requirements

Ensure your backend is running and exposes the following SSE endpoints:

### `/stream/vehicles`
Returns vehicle position updates in real-time.

**Expected JSON payload:**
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

### `/stream/alerts`
Returns alert notifications in real-time.

**Expected JSON payload:**
```json
{
  "vehicleId": "TRK-11",
  "alertType": "SPEEDING",
  "details": {
    "speedKph": 120,
    "threshold": 80
  },
  "timestamp": "2025-12-10T08:13:06Z",
  "lat": 24.8899,
  "lng": 67.0282
}
```

**Alert Types:**
- `SPEEDING` - Vehicle exceeds speed threshold
- `GEOFENCE_ENTER` - Vehicle enters a geofenced area
- `GEOFENCE_EXIT` - Vehicle exits a geofenced area
- `IDLE` - Vehicle has been idle for configured duration

## Docker Setup

### Build Docker Image

```bash
docker build -t fleet-tracking-ui .
```

### Run Container

```bash
docker run -p 80:80 \
  -e VITE_API_URL=http://your-backend-url:8080 \
  fleet-tracking-ui
```

### Docker Compose (Frontend Only)

```yaml
version: '3.8'

services:
  frontend:
    build: .
    ports:
      - "3000:80"
    environment:
      - VITE_API_URL=http://backend:8080
    depends_on:
      - backend
```

## Production Build

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Troubleshooting

### SSE Connection Issues

1. **Check backend URL**: Ensure `VITE_API_URL` in `.env` matches your backend address
2. **CORS**: Ensure backend allows CORS from frontend origin
3. **Network**: Check browser console for connection errors
4. **Backend Status**: Verify backend SSE endpoints are accessible

### Map Not Loading

1. **Internet Connection**: Leaflet requires internet for tile loading
2. **Browser Console**: Check for JavaScript errors
3. **Leaflet CSS**: Ensure Leaflet CSS is loaded (included in `index.html`)

### No Vehicle Data

1. **SSE Connection**: Check connection status indicator in header
2. **Backend Producer**: Ensure backend is emitting vehicle events
3. **Browser Console**: Check for SSE message errors

## Development Tips

### Hot Module Replacement

Vite provides instant HMR. Changes to components will reflect immediately without full page reload.

### Debugging SSE

Open browser DevTools → Network tab → Filter by "EventStream" to see SSE connections and messages.

### Testing Without Backend

You can mock SSE data by modifying `src/services/sseService.js` or using browser DevTools to simulate SSE events.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Performance

- Vehicle markers update smoothly with position changes
- Alerts are limited to last 100 items to prevent memory issues
- Map tiles are cached by browser
- SSE reconnects automatically on connection loss

