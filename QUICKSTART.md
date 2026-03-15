# 🚀 Quick Start Guide - Digital Disaster Twin

## Setup in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
# or if you have pnpm
pnpm install
```

### Step 2: Run Development Server
```bash
npm run dev
# or
pnpm dev
```

### Step 3: Open in Browser
Navigate to: **http://localhost:5173**

---

## ✅ What You Should See

1. **Header**: "Digital Disaster Twin" with purple gradient
2. **Three Tabs**: Dashboard, Simulation, Analytics
3. **Blue gradient background**

## 🎯 How to Use

### Run Your First Simulation

1. Click the **"Simulation"** tab
2. Select a **Disaster Type** from dropdown (Flood, Landslide, Heatwave, or Cyclone)
3. Adjust the **environmental parameters**:
   - Rainfall (mm)
   - Soil Moisture (%)
   - Elevation (m)
   - Slope (°)
4. Click **"Run Simulation"** button
5. Wait 2 seconds for AI processing
6. See results:
   - Interactive map with risk zones
   - AI Risk Prediction percentage
   - Emergency Response Recommendations

### Features to Explore

- **Dashboard Tab**: Overview stats and risk visualization map
- **Analytics Tab**: Historical trends and risk assessment summary
- **Disaster Types**: Each type uses different risk calculation weights
- **Interactive Map**: Click on risk points to see details
- **Color Coding**:
  - 🟢 Green = Low Risk
  - 🟡 Yellow = Medium Risk  
  - 🟠 Orange = High Risk
  - 🟣 Purple = Critical Risk

---

## 🐛 Still Getting White Screen?

### Check Browser Console (F12)

Look for specific errors and try these fixes:

1. **"Cannot find module" error**:
   ```bash
   rm -rf node_modules
   npm install
   ```

2. **Leaflet CSS not loading**:
   - Check `/src/styles/index.css` includes `@import 'leaflet/dist/leaflet.css';`

3. **Port already in use**:
   ```bash
   # Kill process on port 5173
   lsof -ti:5173 | xargs kill
   # Then restart
   npm run dev
   ```

4. **TypeScript errors** (red squiggles in VS Code):
   - These are warnings, not blockers
   - Press Cmd/Ctrl + Shift + P
   - Type "TypeScript: Restart TS Server"
   - Click it

### Nuclear Option (If Nothing Works)

```bash
# Delete everything and start fresh
rm -rf node_modules package-lock.json
npm install
npm run dev
```

---

## 📱 Mobile Responsive

The app is fully responsive! Try resizing your browser or opening on mobile.

---

## 🎓 For Hackathon Judges

**Key Features**:
- ✅ AI-Powered Risk Prediction with real-time calculations
- ✅ 4 Disaster Types with custom algorithms
- ✅ Interactive Leaflet maps with 50+ data points
- ✅ Emergency Response System with actionable recommendations
- ✅ Beautiful UI with glassmorphism and animations
- ✅ Real-time parameter controls
- ✅ Historical trend analysis
- ✅ Evacuation planning with shelter capacity calculations

**Tech Stack**:
- React 18 + TypeScript
- Tailwind CSS v4
- Leaflet (Maps)
- Recharts (Data Visualization)
- Motion/Framer Motion (Animations)
- Radix UI (Components)

---

## 📸 Expected Screenshots

After running simulation, you should see:
1. Map filled with colored circles (risk zones)
2. AI prediction card showing percentage (e.g., "Flood Risk Probability: 68%")
3. Emergency Response panel with action items
4. Charts in Analytics tab

---

## Need Help?

Check the console (F12) for actual error messages and Google them.
Most issues are solved by reinstalling dependencies!
