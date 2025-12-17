# Troubleshooting: Mock Data Still Showing

## Quick Fix Checklist

1. ✅ **Stop the dev server completely** (Ctrl+C)
2. ✅ **Delete `node_modules/.vite` folder** (Vite cache)
3. ✅ **Restart dev server**: `npm run dev`
4. ✅ **Hard refresh browser**: Ctrl+Shift+R (or Cmd+Shift+R on Mac)
5. ✅ **Check browser console** for debug messages

## Step-by-Step Solution

### Step 1: Clear Vite Cache
```bash
# Delete Vite's cache directory
rm -rf node_modules/.vite
# Or on Windows PowerShell:
Remove-Item -Recurse -Force node_modules\.vite -ErrorAction SilentlyContinue
```

### Step 2: Verify .env File
Make sure `.env` file in project root contains:
```
VITE_API_URL=http://localhost:8080
VITE_USE_MOCK_DATA=false
```

**Important:**
- No spaces around `=`
- No quotes around values
- Must be in root directory (same level as `package.json`)

### Step 3: Restart Dev Server
```bash
# Stop current server (Ctrl+C)
npm run dev
```

### Step 4: Check Browser Console
Open DevTools (F12) → Console tab

You should see:
```
🔧 Environment Configuration: {
  VITE_USE_MOCK_DATA (raw): "false",
  USE_MOCK_DATA (computed): false,
  Note: "✅ Mock data DISABLED - will connect to SSE"
}

🚀 App initialized with: {
  useMockData: false,
  envVar_raw: "false",
  willUseMockData: false
}

✅ Using REAL SSE connections - Mock data is disabled
```

### Step 5: If Still Not Working

**Check for multiple .env files:**
```bash
# List all .env files
ls -la .env*
# Or Windows:
Get-ChildItem .env*
```

If you have `.env.local` or `.env.production`, they might override `.env`.

**Solution:** Delete or update those files too.

## Alternative: Force Disable in Code

If environment variable still doesn't work, you can temporarily hardcode it:

In `src/config.js`, change:
```javascript
export const USE_MOCK_DATA = false; // Force disable mock data
```

**Remember to change it back later!**

## Still Having Issues?

1. Check if Vite is reading the variable:
   - Look at the console log for `VITE_USE_MOCK_DATA (raw)`
   - If it shows `undefined`, the .env file isn't being read

2. Verify .env file location:
   - Must be in project root
   - Same directory as `package.json` and `vite.config.js`

3. Check for typos:
   - Variable name must be exactly: `VITE_USE_MOCK_DATA`
   - Value must be exactly: `false` (lowercase, no quotes)

4. Try rebuilding:
   ```bash
   npm run build
   npm run preview
   ```

