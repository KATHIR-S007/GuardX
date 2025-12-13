# GuardX - Complete File Structure & Documentation

## 📦 Project Structure (All Files Created)

### Root Files
- **README.md** - Main project documentation
- **QUICKSTART.md** - 5-minute quick start guide
- **.gitignore** - Git ignore rules

---

## 🔧 Backend (Node.js + Express)

### Core Files
```
backend/
├── server.js                    # Express server setup, middleware, error handling
├── package.json                 # Dependencies: express, multer, xml2js, adm-zip, axios
├── .env                         # Environment config (GROQ_API_KEY, PORT)
└── README.md                    # Backend API documentation
```

### Routes & Controllers
```
routes/
└── apkRoutes.js                 # API route definitions
    - POST /api/upload
    - POST /api/analyze-start
    - GET /api/analyze/progress (SSE)
    - GET /api/analyze/result

controllers/
└── apkController.js             # Request handlers & job management
    - uploadApk()
    - startAnalysis()
    - streamProgress()
    - getResult()
```

### Services (Business Logic)
```
services/
├── apkParser.js                 # Parse APK and extract permissions
│   - parseApk() - Main parsing function
│   - getMockPermissions() - Test data
│
├── permissionMatcher.js         # Match permissions to purpose
│   - findMismatches() - Detect permission/purpose conflicts
│   - permissionFeatureMap - Metadata
│   - purposeKeywords - Purpose-to-permissions mapping
│
├── riskScorer.js                # Calculate risk score (0-100)
│   - calculateScore() - Weighted scoring algorithm
│   - getRiskLevel() - Risk level classification
│
└── llmService.js                # Groq LLM integration
    - analyzeWithLLM() - Call Groq API
    - buildPrompt() - LLM prompt building
    - getMockAnalysis() - Fallback analysis
```

### Utilities
```
utils/
├── unzipApk.js                  # Extract APK (ZIP) files
│   - extractManifest() - Get AndroidManifest.xml
│   - getMockManifest() - Test data
│
└── manifestReader.js            # Parse XML manifest
    - readPermissions() - Extract permissions
    - classifyPermissionLevel() - Danger classification
    - getPermissionDescription() - Human descriptions
```

### Configuration
```
config/
└── groqConfig.js                # Groq API configuration
    - API key from .env
    - Model selection
    - Base URL setup
```

### Other
```
uploads/                          # Temporary file storage
└── .gitkeep                      # Ensure directory exists
```

---

## ⚛️ Frontend (React + Tailwind)

### Entry Point
```
src/
├── index.js                     # React DOM render
├── App.js                       # Main app, routing, global state
└── main.css                     # Tailwind + custom CSS
```

### Pages (Multi-Step Wizard)
```
pages/
├── UploadPage.jsx               # Step 1: Upload APK
│   - File picker with drag-drop
│   - File preview
│   - Info cards about features
│
├── PermissionsPage.jsx          # Step 2: Review permissions
│   - Permission list component
│   - Permission grouping (dangerous/normal/signature)
│   - Stats cards
│   - Toggle descriptions
│
├── PurposePage.jsx              # Step 3: Enter app purpose
│   - Purpose form component
│   - Free text input
│   - Preset buttons
│   - Tips section
│
├── AnalysisPage.jsx             # Step 4: Live analysis
│   - Robot interface component
│   - SSE connection setup
│   - Progress streaming
│
└── ResultPage.jsx               # Step 5: View results
    - Score gauge component
    - Analysis text
    - Permission breakdown
    - Recommendations
    - Action buttons
```

### Components (Reusable UI)
```
components/
├── ApkUpload.jsx                # File upload with progress
│   - Drag-drop support
│   - File validation
│   - Progress bar
│   - Error handling
│
├── PermissionList.jsx           # Permission display
│   - Grouping by level
│   - List rendering
│   - Toggle descriptions
│
├── PermissionRow.jsx            # Individual permission
│   - Expand/collapse
│   - Risk level styling
│   - Emoji indicators
│
├── PurposeForm.jsx              # Purpose input form
│   - Text textarea
│   - Preset buttons (COMMON_PURPOSES array)
│   - Form submission
│
├── RobotInterface.jsx           # Main robot UI container
│   - Robot animation (left)
│   - Console output (right)
│   - Progress bar
│   - SSE event listener
│
├── RobotAnimation.jsx           # Animated robot avatar
│   - Emoji robot display
│   - Status-based animation
│   - Floating animation
│   - Progress indicator dots
│
├── ScoreGauge.jsx               # Risk score gauge
│   - SVG circular gauge
│   - Animated stroke
│   - Color zones (green/yellow/red)
│   - Glowing effect
│
└── NeonButton.jsx               # Reusable button
    - Primary (blue) variant
    - Secondary (purple) variant
    - Neon styling
    - Active states
```

### API & Hooks
```
api/
└── api.js                       # Axios API client
    - uploadApk() - POST /upload
    - startAnalysis() - POST /analyze-start
    - getAnalysisResult() - GET /analyze/result

hooks/
└── useApi.js                    # Generic API hook
    - loading, error, data states
    - execute() function
```

### Utilities
```
utils/
├── permissionMap.js             # Permission metadata
│   - PERMISSION_MAP object
│   - Risk colors
│
└── uiHelpers.js                 # UI functions
    - formatFileSize()
    - getRiskLevelDescription()
    - truncate()
    - delay()
```

### Assets
```
assets/
├── lottie/                      # Lottie animation JSONs (placeholder)
│   ├── robot-scan.json          # Scan animation
│   └── robot-happy.json         # Happy animation
│
└── images/
    └── logo.svg                 # GuardX logo SVG
```

### Configuration
```
public/
└── index.html                   # HTML template with Tailwind setup

tailwind.config.js               # Tailwind configuration
  - Dark colors (#0b0f14)
  - Neon colors (blue, purple, cyan)
  - Custom utilities (glass-card, neon-button)

postcss.config.js                # PostCSS setup for Tailwind

package.json                     # React dependencies
  - react, react-router-dom
  - tailwindcss
  - axios
  - lottie-web

README.md                        # Frontend documentation
```

---

## 🎨 Design System

### Colors
```
Dark Theme:
- Background: #0b0f14
- Card: #1a1f2e
- Neon Blue: #00d9ff
- Neon Purple: #d946ef
- Neon Cyan: #00ffff
- Green (Low Risk): #10b981
- Yellow (Medium): #f59e0b
- Red (High): #ef4444
- Dark Red (Critical): #7c2d12
```

### Custom CSS Classes
```
.glass-card              - Glassmorphism effect
.glass-card-dark         - Darker glass variant
.neon-button             - Base neon button
.neon-button-primary     - Blue neon button
.neon-button-secondary   - Purple neon button
.neon-glow-text          - Glowing text
.neon-border             - Neon border
.fade-in                 - Fade animation
.slide-in-up             - Slide up animation
.pulse-glow              - Pulsing glow
.robot-float             - Floating robot
```

### Animations
```
fadeIn                   - 0.5s ease-in-out
slideInUp                - 0.6s ease-out
pulseGlow                - 2s infinite
robotFloat               - 3s infinite
scoreGaugeAnimated       - 2s ease-out
```

---

## 📊 Data Flow

### Upload Flow
```
User selects APK
    ↓
[Frontend] ApkUpload.jsx - fileInput
    ↓
[API] POST /api/upload (multipart form-data)
    ↓
[Backend] apkController.uploadApk()
    ↓
[Backend] apkParser.parseApk()
    ↓
[Backend] unzipApk.extractManifest()
    ↓
[Backend] manifestReader.readPermissions()
    ↓
Returns: { fileId, permissions[], permissionSummary }
    ↓
[Frontend] Stores in appState, navigates to PermissionsPage
```

### Analysis Flow
```
User enters purpose + clicks "Analyze"
    ↓
[Frontend] PurposeForm.jsx
    ↓
[API] POST /api/analyze-start { fileId, purpose }
    ↓
[Backend] apkController.startAnalysis()
    ↓
Starts async runAnalysisJob() + returns jobId
    ↓
runAnalysisJob():
  1. permissionMatcher.findMismatches()
  2. riskScorer.calculateScore()
  3. llmService.analyzeWithLLM()
  4. Emits SSE progress events
    ↓
[Frontend] SSE listener in AnalysisPage.jsx
    ↓
RobotInterface updates console + progress
    ↓
When 'final' event arrives:
    ↓
[Frontend] Shows ResultPage with score + analysis
```

### Permission Matching Logic
```
Permissions extracted from APK
    ↓
Each permission mapped to feature (permissionMap)
    ↓
User purpose analyzed for keywords
    ↓
Expected permission categories determined
    ↓
Actual vs. Expected compared
    ↓
Mismatches identified:
  - Dangerous permissions not expected
  - Unusual permission categories
  - Permission combos (SMS+Contacts, etc.)
    ↓
Risk score calculated with weights:
  - Dangerous perms: ×5
  - Signature perms: ×8
  - Suspicious: ×10
  - Unexpected: ×7
  - Combos: +12-18
    ↓
Final score 0-100
```

---

## 🔌 API Specification

### 1. POST /api/upload
**Upload APK and extract permissions**

Request:
```
multipart/form-data
- file: APK file
```

Response:
```json
{
  "fileId": "uuid-string",
  "permissions": [
    {
      "name": "android.permission.CAMERA",
      "level": "dangerous",
      "description": "Use device camera"
    }
  ],
  "permissionSummary": {
    "total": 8,
    "normal": 2,
    "dangerous": 5,
    "signature": 1
  }
}
```

### 2. POST /api/analyze-start
**Start security analysis job**

Request:
```json
{
  "fileId": "uuid-from-upload",
  "purpose": "Photo editor app"
}
```

Response:
```json
{
  "jobId": "uuid-job-id"
}
```

### 3. GET /api/analyze/progress?jobId=uuid
**Server-Sent Events stream**

Events:
```
data: {"type":"progress","percent":10,"message":"Analyzing permissions..."}
data: {"type":"progress","percent":30,"message":"Calculating risk score..."}
...
data: {"type":"final","score":45,"analysis":"...","mismatches":{...}}
```

### 4. GET /api/analyze/result?jobId=uuid
**Get final result (fallback)**

Response:
```json
{
  "score": 45,
  "analysis": "This app's permissions...",
  "mismatches": {
    "suspicious": [],
    "unexpected": [],
    "expectedMissing": []
  },
  "permissions": [...],
  "purpose": "Photo editor"
}
```

### 5. GET /health
**Health check**

Response:
```json
{
  "status": "Backend is running",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

---

## 📋 Dependencies Summary

### Backend
- **express** v4.18.2 - Web framework
- **multer** v1.4.5 - File upload
- **xml2js** v0.6.2 - XML parsing
- **adm-zip** v0.5.10 - ZIP extraction
- **axios** v1.4.0 - HTTP client
- **dotenv** v16.0.3 - Env config
- **cors** v2.8.5 - CORS middleware
- **body-parser** v1.20.2 - JSON parsing

### Frontend
- **react** v18.2.0 - UI framework
- **react-dom** v18.2.0 - DOM rendering
- **react-router-dom** v6.11.0 - Routing
- **tailwindcss** v3.3.1 - Styling
- **axios** v1.4.0 - HTTP client
- **lottie-web** v5.11.0 - Animations
- **clsx** v1.2.1 - Class utilities

---

## 🚀 Getting Started

See **QUICKSTART.md** for immediate setup instructions.

See **backend/README.md** for API details.

See **frontend/README.md** for component details.

---

## ✅ Completeness Checklist

✅ All backend files created with full implementations
✅ All frontend components with working code
✅ Tailwind CSS setup with custom utilities
✅ API client with axios
✅ Multi-step form flow
✅ SSE progress streaming
✅ Risk score calculation algorithm
✅ Permission matching logic
✅ Groq LLM integration (optional)
✅ Mock data for testing
✅ Comprehensive documentation
✅ Error handling throughout
✅ Animations and transitions
✅ Responsive design
✅ Dark theme with neon accents

---

**Project Status: ✅ COMPLETE AND READY TO USE**

All 40+ files created with full boilerplate code, comments, and working implementations.
