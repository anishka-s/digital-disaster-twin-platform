# 🔧 Fix White Screen Issue - Digital Disaster Twin

## Problem: White/Blank Screen in Browser

This guide will help you fix the white screen issue when running the app in VS Code.

---

## ✅ Solution Steps (Do in Order)

### 1. Install All Dependencies

```bash
# Navigate to project folder
cd digital-disaster-twin

# Remove old installations
rm -rf node_modules package-lock.json pnpm-lock.yaml

# Install fresh
npm install

# Wait for installation to complete (may take 2-5 minutes)
```

### 2. Verify Installation

Check that these key packages are installed:

```bash
# Check if packages exist
ls node_modules/react
ls node_modules/react-leaflet
ls node_modules/leaflet
ls node_modules/recharts
```

If any are missing, install them specifically:

```bash
npm install react react-dom leaflet react-leaflet@4.2.1
```

### 3. Start Dev Server

```bash
npm run dev
```

You should see output like:
```
VITE v6.3.5  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### 4. Open in Browser

- Open: `http://localhost:5173`
- Press F12 to open Developer Tools
- Go to **Console** tab
- Look for errors (red text)

---

## 🔍 Common Errors & Fixes

### Error: "Cannot find module 'react'"

**Fix**:
```bash
npm install react@18.3.1 react-dom@18.3.1
```

### Error: "Uncaught SyntaxError: Unexpected token"

**Fix**: Clear browser cache
- Chrome: Cmd/Ctrl + Shift + Delete
- Select "Cached images and files"
- Click Clear Data
- Refresh page (Cmd/Ctrl + R)

### Error: Related to Leaflet CSS

**Fix**: Make sure `/src/styles/index.css` contains:
```css
@import './fonts.css';
@import './tailwind.css';
@import './theme.css';
@import 'leaflet/dist/leaflet.css';
@import './leaflet.css';
```

### Error: "process is not defined"

**Fix**: Update vite.config.ts:
```typescript
export default defineConfig({
  define: {
    'process.env': {}
  },
  // ... rest of config
})
```

### Error: Module not found: Can't resolve 'X'

**Fix**: Install the missing module:
```bash
npm install X
```

---

## 🧪 Test with Simple Component

If still blank, test if React is working at all:

1. Edit `/src/app/App.tsx` temporarily:

```tsx
function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Test - If you see this, React works!</h1>
    </div>
  );
}

export default App;
```

2. Save and refresh browser
3. If you see "Test - If you see this, React works!":
   - React is working
   - Issue is in the main code
   - Undo the change and look for JavaScript errors in console

4. If still blank:
   - React itself is not loading
   - Check `/src/main.tsx` exists
   - Check `/index.html` exists and has correct script tag

---

## 🔴 Red Squiggly Lines in VS Code

**These are TypeScript warnings, NOT errors!**

The app can run fine even with these. They don't cause white screen.

To reduce them:
1. Press `Cmd/Ctrl + Shift + P`
2. Type: "TypeScript: Restart TS Server"
3. Press Enter

---

## 🚨 Still Not Working?

### Check These Files Exist:

- ✅ `/index.html`
- ✅ `/src/main.tsx`
- ✅ `/src/app/App.tsx`
- ✅ `/src/styles/index.css`
- ✅ `/package.json`
- ✅ `/vite.config.ts`

### Check Browser Compatibility:

Use latest version of:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Check Port Not Blocked:

```bash
# Check if port 5173 is available
lsof -i :5173

# If something is using it, kill it
lsof -ti:5173 | xargs kill

# Try different port
npm run dev -- --port 3000
```

---

## 💡 Nuclear Option (Last Resort)

If NOTHING works:

```bash
# 1. Delete everything
rm -rf node_modules package-lock.json .vite

# 2. Clear npm cache
npm cache clean --force

# 3. Reinstall Node.js (download from nodejs.org)

# 4. After reinstalling Node, in project folder:
npm install
npm run dev
```

---

## 📋 Checklist Before Asking for Help

Before posting in Discord/Slack:

- [ ] Deleted node_modules and reinstalled
- [ ] Checked browser console (F12) for errors
- [ ] Verified `/index.html` and `/src/main.tsx` exist
- [ ] Tried different browser
- [ ] Tried different port
- [ ] Node version is 18+ (`node --version`)
- [ ] Tried the simple test component

**When asking for help, provide**:
1. Screenshot of browser console (F12)
2. Screenshot of terminal where you ran `npm run dev`
3. Your Node version (`node --version`)
4. Your OS (Windows/Mac/Linux)

---

## ✨ Success! What You Should See

Once working, you'll see:

1. **Purple gradient header** with "Digital Disaster Twin"
2. **Three tabs**: Dashboard | Simulation | Analytics
3. **Light blue background** with subtle gradient
4. **About button** in top right

**To verify it's fully working**:
- Click "Simulation" tab
- Select "Flood" from dropdown
- Click "Run Simulation"
- After 2 seconds, map should fill with colored circles

---

## 🎯 Pro Tips

1. **Always check console first** (F12 → Console tab)
2. **Hard refresh**: Cmd/Ctrl + Shift + R (clears cache)
3. **Incognito mode**: Test in private/incognito window
4. **Extensions**: Disable browser extensions that might interfere

---

Good luck! 🚀 The app should work once dependencies are properly installed.
