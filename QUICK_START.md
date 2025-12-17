# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure (Optional)
Create `.env` file (optional - app works with mock data by default):
```bash
VITE_API_URL=http://localhost:8080
VITE_USE_MOCK_DATA=true  # Set to false to use real backend
```

**Note:** The app uses **mock/static data by default**, so you can see it working immediately! Set `VITE_USE_MOCK_DATA=false` to connect to your backend.

### Step 3: Start Development Server
```bash
npm run dev
```

Open `http://localhost:3000` in your browser!

## 📋 What You'll See

### Header
- Fleet Tracking Dashboard title
- Connection status indicator (green = connected, red = disconnected)

### Stats Bar
- Vehicles Online count
- Alerts in last hour
- Average fleet speed
- Total alerts

### Left Panel - Vehicle List
- Search bar to find vehicles
- Status filter buttons (All, Online, Idle, Offline)
- List of all vehicles with:
  - Status badge (color-coded)
  - Current speed
  - Last seen time
  - GPS coordinates

### Center - Interactive Map
- Real-time vehicle markers
- Color-coded by status:
  - 🟢 Green = Online
  - 🟠 Orange = Idle
  - 🔴 Red = Offline
- Click markers for vehicle details
- Click vehicles/alerts to center map

### Right Panel - Alerts Feed
- Real-time alert stream
- Color-coded by alert type:
  - 🔴 Red = Speeding
  - 🔵 Blue = Geofence Enter
  - 🟣 Purple = Geofence Exit
  - 🟠 Orange = Idle
- Click alerts to center map on vehicle

## 🔌 Backend Connection

The frontend expects your backend to expose:

1. **SSE Endpoint**: `GET /stream/vehicles`
   - Streams vehicle position updates
   
2. **SSE Endpoint**: `GET /stream/alerts`
   - Streams alert notifications

## 🐛 Troubleshooting

### No vehicles showing?
- Check backend is running
- Verify `VITE_API_URL` in `.env` matches backend
- Check browser console for errors
- Look for connection status indicator (should be green)

### Map not loading?
- Check internet connection (needed for map tiles)
- Check browser console for errors
- Try refreshing the page

### SSE not connecting?
- Verify backend CORS settings allow frontend origin
- Check backend logs for SSE endpoint errors
- Ensure backend is emitting events to SSE streams

## 📦 Production Build

```bash
npm run build
```

Built files will be in `dist/` directory.

## 🐳 Docker

```bash
docker build -t fleet-ui .
docker run -p 80:80 fleet-ui
```

## ✨ Features

✅ Real-time vehicle tracking  
✅ Live alerts feed  
✅ Interactive map  
✅ Vehicle search & filter  
✅ Statistics dashboard  
✅ Auto-reconnect on connection loss  
✅ Modern, responsive UI  

Enjoy your fleet tracking dashboard! 🚛📍

