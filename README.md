# GuardX - APK Security Analysis Platform

Complete AI-powered Android app security analysis system with an attractive web UI and real-time progress visualization.

## 🎯 Project Overview

GuardX is a two-part application:
- **Backend (Node.js + Express)**: APK parsing, permission analysis, risk scoring, and LLM integration
- **Frontend (React + Tailwind)**: Futuristic wizard UI with animated robot interface and live progress

Users upload APK files, the system extracts permissions, matches them against the app's stated purpose, calculates risk scores, and provides AI-powered security insights.

## 📁 Project Structure

```
GuardX/
├── backend/                      # Node.js Express server
│   ├── server.js                 # Main Express app
│   ├── routes/apkRoutes.js       # API route definitions
│   ├── controllers/apkController.js # Request handlers
│   ├── services/                 # Business logic
│   │   ├── apkParser.js          # APK parsing
│   │   ├── permissionMatcher.js  # Permission analysis
│   │   ├── riskScorer.js         # Risk calculation
│   │   └── llmService.js         # Groq LLM integration
│   ├── utils/                    # Utility functions
│   │   ├── unzipApk.js
│   │   └── manifestReader.js
│   ├── config/groqConfig.js      # LLM configuration
│   ├── uploads/                  # Temp file storage
│   ├── package.json
│   ├── .env                      # Environment variables
│   └── README.md                 # Backend documentation
│
└── frontend/                     # React web application
    ├── src/
    │   ├── pages/                # Multi-step wizard pages
    │   ├── components/           # Reusable UI components
    │   ├── api/                  # API service calls
    │   ├── hooks/                # Custom React hooks
    │   ├── utils/                # Utility functions
    │   ├── assets/               # Images and animations
    │   ├── App.js                # Main app component
    │   ├── main.css              # Tailwind + custom styles
    │   └── index.js              # React entry point
    ├── public/
    │   └── index.html
    ├── package.json
    ├── tailwind.config.js
    ├── postcss.config.js
    └── README.md                 # Frontend documentation
```

## 🚀 Quick Start

### Backend Setup

```bash
cd backend
npm install
# Create .env with GROQ_API_KEY (optional)
npm run dev  # Starts on port 5000
```

### Frontend Setup

```bash
cd frontend
npm install
npm start    # Starts on port 3000
```

Open http://localhost:3000 in your browser.

## ⚙️ Technology Stack

### Backend
- **Express.js** - Web framework
- **Multer** - File upload handling
- **xml2js** - XML parsing
- **adm-zip** - ZIP extraction
- **Axios** - HTTP client
- **Groq API** - LLM for security analysis

### Frontend
- **React 18** - UI framework
- **React Router v6** - Navigation
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Lottie Web** - Animations

## 📊 API Endpoints

### POST /api/upload
Extract permissions from APK file
```bash
curl -F "file=@app.apk" http://localhost:5000/api/upload
```

### POST /api/analyze-start
Start security analysis job
```bash
curl -X POST http://localhost:5000/api/analyze-start \
  -H "Content-Type: application/json" \
  -d '{"fileId":"...", "purpose":"photo editor"}'
```

### GET /api/analyze/progress?jobId=...
Stream analysis progress via Server-Sent Events

### GET /api/analyze/result?jobId=...
Retrieve final analysis result

## 🎨 UI Features

### Design
- **Dark Theme**: `#0b0f14` background with neon accents
- **Glassmorphism**: Frosted glass cards with backdrop blur
- **Neon Glow**: Cyan, purple, and blue accent colors
- **Micro-interactions**: Hover glows, button scales, animations

### Pages
1. **Upload Page**: APK file selection with preview
2. **Permissions Page**: Grouped permission list with descriptions
3. **Purpose Page**: Free text or preset buttons for app purpose
4. **Analysis Page**: Real-time robot animation + progress console
5. **Result Page**: Risk gauge, analysis text, and recommendations

### Components
- **RobotInterface**: Main animated robot UI container
- **ScoreGauge**: SVG circular gauge (0-100)
- **PermissionList**: Organized permission display
- **ApkUpload**: Drag-drop file uploader
- **PurposeForm**: Purpose input with suggestions

## 🤖 Robot Animation

The animated robot:
- Floats while analyzing (CSS animation)
- Shows progress indicators (glowing dots)
- Transitions to happy face on completion
- Displays error state when failed
- Updates live console with messages

Currently uses emoji + CSS (no Lottie JSON yet). Can be upgraded with Lottie animations.

## 📈 Risk Scoring

Score calculation (0-100):
- **0-20**: Low risk (green) - safe to install
- **21-40**: Moderate risk (yellow) - review permissions
- **41-60**: High risk (red) - be cautious
- **61-100**: Critical risk (dark red) - not recommended

**Scoring factors:**
- Dangerous permission count (×5)
- Signature permission count (×8)
- Suspicious mismatches (×10)
- Unexpected categories (×7)
- Permission combos (SMS+Contacts, Location+Contacts, Camera+Mic)

## 🔐 Permission Analysis

### Permission Matching
- Maps permissions to human-readable features
- Compares against user's stated purpose
- Detects mismatches and suspicious combinations
- Keyword-based purpose matching (extensible)

### Dangerous Permissions
Camera, Location (GPS), Microphone, Contacts, Calendar, SMS, Call Logs, etc.

## 🤖 LLM Integration (Groq API)

Backend calls Groq API with:
- List of requested permissions
- User's stated purpose
- Mismatch report
- Risk score

Returns AI-generated security analysis with explanations and recommendations.

**Setup:**
1. Get free API key: https://console.groq.com
2. Add to `.env`: `GROQ_API_KEY=your_key_here`
3. Backend uses mock analysis if key is not set

## 📝 Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
GROQ_API_KEY=your_groq_api_key_here
```

### Frontend
No env file needed (connects to `http://localhost:5000`)

## 🧪 Testing

### Manual Testing Flow
1. Upload a sample APK file
2. Review extracted permissions
3. Enter app's purpose
4. Watch live analysis progress
5. Review final security report

### Mock Data
- Backend provides mock permissions if parsing fails
- Mock LLM analysis if Groq API unavailable
- UI works completely offline (no backend needed)

## 📦 Dependencies

### Backend
```
express@^4.18.2
multer@^1.4.5
xml2js@^0.6.2
adm-zip@^0.5.10
axios@^1.4.0
dotenv@^16.0.3
cors@^2.8.5
```

### Frontend
```
react@^18.2.0
react-router-dom@^6.11.0
tailwindcss@^3.3.1
axios@^1.4.0
lottie-web@^5.11.0
```

## 🐛 Troubleshooting

**Error: "Cannot find file AndroidManifest.xml"**
- APK file may be corrupted or not a valid APK
- Try with a different APK

**Error: "Groq API Error"**
- Check API key in `.env`
- Verify internet connectivity
- Check Groq service status

**Error: "CORS error"**
- Ensure backend has CORS enabled
- Check frontend is connecting to correct URL

**Animations stuttering**
- Enable GPU acceleration in browser
- Close other tabs
- Check device performance

## 🚀 Deployment

### Backend (Heroku/Railway)
```bash
# Add Procfile
web: node server.js

# Deploy
git push heroku main
```

### Frontend (Vercel/Netlify)
```bash
npm run build
# Upload 'build' folder to Vercel/Netlify
```

### Environment Variables
Set in deployment platform dashboard:
- Backend: `GROQ_API_KEY`
- Frontend: `REACT_APP_API_URL=https://guardx-backend.com`

## 📋 Features Checklist

✅ APK file upload
✅ Permission extraction from manifest
✅ Permission categorization (dangerous/normal/signature)
✅ Purpose-based permission matching
✅ Risk score calculation (0-100)
✅ Multi-step wizard UI
✅ Animated robot interface
✅ Real-time SSE progress streaming
✅ Animated score gauge
✅ Glassmorphism design
✅ Dark theme with neon accents
✅ LLM integration (Groq API)
✅ AI-powered security analysis
✅ Responsive mobile design
✅ Comprehensive documentation

## 🔮 Future Enhancements

- [ ] Historical analysis tracking
- [ ] Export reports as PDF
- [ ] Permission comparison database
- [ ] Known malicious app detection
- [ ] WebSocket for bi-directional updates
- [ ] Real Lottie animations
- [ ] Machine learning risk model
- [ ] Multi-language support
- [ ] Dark/light theme toggle
- [ ] Offline mode with service workers
- [ ] Browser extension
- [ ] Mobile app (React Native)

## 📄 License

MIT License - Feel free to use and modify for your projects

## 🤝 Contributing

Contributions welcome! Areas to help:
- Lottie animation files
- UI/UX improvements
- Performance optimization
- More LLM models
- Test coverage
- Documentation

## 📧 Support

For issues or questions:
1. Check documentation in backend/README.md and frontend/README.md
2. Review GitHub issues
3. Check browser console for errors
4. Verify backend is running

---

