# GuardX - Quick Start Guide

## 🎯 5-Minute Setup

### Prerequisites
- Node.js v16+ installed
- npm installed
- A text editor (VSCode recommended)

### Step 1: Backend Setup (Terminal 1)

```bash
cd backend
npm install
npm run dev
```

✅ Backend runs on http://localhost:5000

### Step 2: Frontend Setup (Terminal 2)

```bash
cd frontend
npm install
npm start
```

✅ Frontend opens at http://localhost:3000

### Step 3: Test the App

1. Upload a test APK file
2. Enter app purpose (e.g., "Photo editor")
3. Watch the animated analysis
4. View the security report

## 📱 Sample APK Files

Get test APK files from:
- **APKMirror**: https://www.apkmirror.com
- **APKPure**: https://apkpure.com
- **F-Droid**: https://f-droid.org

Pick any app to test (try popular ones like Instagram, WhatsApp, etc.)

## 🔑 Optional: Enable Groq LLM Analysis

1. Sign up: https://console.groq.com
2. Create API key
3. Add to `backend/.env`:
   ```
   GROQ_API_KEY=gsk_...your_key_here...
   ```
4. Restart backend

Without API key, system uses mock AI analysis (still works perfectly for testing).

## 🐛 Troubleshooting

### Frontend won't load
```bash
# Clear npm cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
npm start
```

### Backend errors
```bash
# Check port 5000 is free
# Kill process on port 5000 (Windows):
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac:
lsof -i :5000
kill -9 <PID>
```

### CORS errors
- Ensure backend is running
- Check both services are on correct ports

## 📖 Documentation

- **Backend**: See `backend/README.md` for API details
- **Frontend**: See `frontend/README.md` for component info
- **Root**: See `README.md` for full project overview

## ✨ Key Features to Try

1. **Upload Page**: Drag-drop APK file
2. **Permissions**: Click permissions to expand details
3. **Purpose**: Select preset app types or enter custom
4. **Analysis**: Watch real-time progress with robot animation
5. **Results**: Check risk score and AI recommendations

## 🔧 Development

### Edit Backend
- Modify files in `backend/services/`
- Changes auto-reload with nodemon

### Edit Frontend
- Modify files in `frontend/src/`
- Changes auto-refresh in browser

### Add New Permission
1. Edit `backend/services/permissionMatcher.js`
2. Update `frontend/src/utils/permissionMap.js`

## 📊 Architecture

```
User Upload APK
    ↓
[Backend] Parse & Extract Permissions
    ↓
[Backend] Calculate Risk Score
    ↓
[Backend] Call Groq LLM API
    ↓
[Frontend] Display Results with Score Gauge
```

## 🎨 Customization

### Change Colors
Edit `frontend/tailwind.config.js`:
```js
colors: {
  'neon-blue': '#00d9ff',    // Change to your color
  'neon-purple': '#d946ef',
  // ...
}
```

### Change Theme
Edit `frontend/src/main.css` and Tailwind config

### Add New Permission Level
Edit `backend/utils/manifestReader.js` in `classifyPermissionLevel()`

## 🚀 Next Steps

After setup works:
1. Read full documentation in `README.md`
2. Explore component code
3. Try with different APK files
4. Customize colors and branding
5. Deploy to production

## 📞 Need Help?

1. Check the error message
2. Look in backend/README.md or frontend/README.md
3. Review browser console (F12)
4. Check backend terminal for errors

---

**Ready to analyze APKs? Your app is now running!** 🎉
