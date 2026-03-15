# Digital Disaster Twin - Setup Instructions

## If Running in VS Code Locally

### Prerequisites
- Node.js 18+ installed
- pnpm package manager (recommended) or npm

### Installation Steps

1. **Install Dependencies**
   ```bash
   # Using pnpm (recommended)
   pnpm install
   
   # OR using npm
   npm install
   ```

2. **Start Development Server**
   ```bash
   # Using pnpm
   pnpm dev
   
   # OR using npm
   npm run dev
   ```

3. **Build for Production**
   ```bash
   pnpm build
   # or
   npm run build
   ```

### Common Issues & Solutions

#### White Screen / Blank Page

**Issue**: Nothing appears when you run the app

**Solutions**:
1. Check the browser console (F12) for errors
2. Make sure you've installed all dependencies: `pnpm install`
3. Clear browser cache and restart dev server
4. Check that port 5173 (default Vite port) isn't blocked

#### TypeScript Errors in VS Code

**Issue**: Red squiggly lines in the editor

**Solutions**:
1. These are often just warnings and don't prevent the app from running
2. Make sure VS Code is using the workspace TypeScript version
3. Restart VS Code TypeScript server: Cmd/Ctrl + Shift + P → "TypeScript: Restart TS Server"

#### Leaflet Map Not Showing

**Issue**: Map area is blank

**Solutions**:
1. Check that `leaflet` CSS is imported in `/src/styles/index.css`
2. Make sure react-leaflet version is 4.2.1 (not v5)
3. Check browser console for Leaflet errors

#### React Warnings About Keys

**Solutions**:
- These have been fixed in the latest version
- Make sure you have the latest HistoricalChart.tsx and RiskChart.tsx

### Missing Files

If you downloaded from GitHub/export and some files are missing, you need:

1. **index.html** (root):
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Digital Disaster Twin</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

2. **src/main.tsx**:
```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app/App'
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

### Environment Setup

Create a `.env` file in the root (if needed for API keys):
```
# Add any environment variables here
```

### VS Code Extensions (Recommended)

- ESLint
- Prettier
- Tailwind CSS IntelliSense
- TypeScript and JavaScript Language Features

### Port Configuration

Default port is 5173. To change it, modify `vite.config.ts`:
```ts
export default defineConfig({
  server: {
    port: 3000 // Your preferred port
  }
})
```

## Troubleshooting Steps

1. **Delete node_modules and reinstall**:
   ```bash
   rm -rf node_modules package-lock.json
   pnpm install
   ```

2. **Check Node version**:
   ```bash
   node --version  # Should be 18 or higher
   ```

3. **Clear Vite cache**:
   ```bash
   rm -rf node_modules/.vite
   ```

4. **Verify all required packages are installed**:
   - react-leaflet@4.2.1
   - leaflet@1.9.4
   - recharts
   - motion
   - @radix-ui packages
   - lucide-react
   - sonner

## Running the App

Once setup is complete:

1. Navigate to `http://localhost:5173` (or your configured port)
2. You should see the Digital Disaster Twin header
3. Click "Simulation" tab
4. Select a disaster type (Flood, Landslide, etc.)
5. Adjust environmental parameters
6. Click "Run Simulation" to see results

## Features

- ✅ Interactive Leaflet map with risk visualization
- ✅ Real-time parameter controls
- ✅ AI-powered risk predictions
- ✅ Emergency response recommendations
- ✅ Historical trend charts
- ✅ 4 disaster types: Flood, Landslide, Heatwave, Cyclone

## Need Help?

Check the browser console (F12) for specific error messages and search for solutions based on the error text.
