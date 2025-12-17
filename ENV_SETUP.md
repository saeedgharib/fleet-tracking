# Environment Variables Setup

## Important Notes

⚠️ **Vite requires a server restart** after changing `.env` files!

## Setting Up Environment Variables

### 1. Create/Edit `.env` file in the root directory

```bash
VITE_API_URL=http://localhost:8080
VITE_USE_MOCK_DATA=false
```

### 2. Available Options

**VITE_USE_MOCK_DATA:**
- `true` or empty/undefined = Use mock data (default)
- `false` = Connect to real SSE endpoints

**VITE_API_URL:**
- Your backend API URL (default: `http://localhost:8080`)

### 3. After Changing .env File

**You MUST restart the Vite dev server:**

1. Stop the current server (Ctrl+C)
2. Start it again: `npm run dev`

### 4. Verify Configuration

After restarting, check the browser console. You should see:
```
🔧 Config: {
  VITE_USE_MOCK_DATA: "false",
  USE_MOCK_DATA: false,
  API_URL: "http://localhost:8080"
}
```

And:
```
🚀 App initialized with: {
  useMockData: false,
  vehiclesCount: 0,
  alertsCount: 0
}
```

## Troubleshooting

### Still showing mock data after setting to false?

1. **Restart the dev server** - This is the most common issue!
2. **Check .env file location** - Must be in project root (same level as `package.json`)
3. **Check .env file format** - No spaces around `=`, no quotes needed
4. **Clear browser cache** - Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
5. **Check console logs** - Look for the debug messages above

### Environment variable not being read?

- Make sure variable name starts with `VITE_`
- No spaces: `VITE_USE_MOCK_DATA=false` ✅ (not `VITE_USE_MOCK_DATA = false` ❌)
- Restart dev server after changes

