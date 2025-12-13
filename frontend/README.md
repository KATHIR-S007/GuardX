# GuardX Frontend

React web application for APK security analysis with AI-powered insights and real-time progress visualization.

## Features

- **Multi-step Wizard UI**: Smooth flow from upload → permissions → purpose → analysis → results
- **Animated Robot Interface**: Futuristic AI robot with live progress console
- **Real-time Updates**: Server-Sent Events (SSE) for live analysis progress
- **Animated Score Gauge**: SVG-based circular gauge with smooth animations
- **Tailwind CSS Styling**: Modern glassmorphism + neon glow aesthetic
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **React 18** - UI framework
- **React Router v6** - Navigation
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Lottie Web** - Animations (optional)

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm start
```

App runs on `http://localhost:3000`

### 3. Connect to Backend

Ensure the backend is running on `http://localhost:5000`:

```bash
cd ../backend
npm install
npm run dev
```

## Project Structure

```
frontend/
├── src/
│   ├── pages/              # Multi-step wizard pages
│   │   ├── UploadPage.jsx      # Step 1: Upload APK
│   │   ├── PermissionsPage.jsx # Step 2: Review permissions
│   │   ├── PurposePage.jsx     # Step 3: Enter purpose
│   │   ├── AnalysisPage.jsx    # Step 4: Live analysis
│   │   └── ResultPage.jsx      # Step 5: Final results
│   │
│   ├── components/         # Reusable UI components
│   │   ├── ApkUpload.jsx       # File upload + progress
│   │   ├── PermissionList.jsx  # Permission display
│   │   ├── PurposeForm.jsx     # Purpose input form
│   │   ├── RobotInterface.jsx  # Main robot UI container
│   │   ├── RobotAnimation.jsx  # Animated robot avatar
│   │   ├── ScoreGauge.jsx      # Risk score visualization
│   │   ├── PermissionRow.jsx   # Individual permission item
│   │   └── NeonButton.jsx      # Reusable button
│   │
│   ├── api/                # API services
│   │   └── api.js          # Axios instance + endpoints
│   │
│   ├── hooks/              # Custom React hooks
│   │   └── useApi.js       # Generic API hook
│   │
│   ├── utils/              # Utility functions
│   │   ├── permissionMap.js    # Permission metadata
│   │   └── uiHelpers.js        # UI formatting functions
│   │
│   ├── assets/             # Static assets
│   │   ├── lottie/         # Lottie animation JSONs
│   │   └── images/         # Logo and images
│   │
│   ├── App.js              # Main app + routing
│   ├── main.css            # Tailwind + custom styles
│   └── index.js            # React entry point
│
├── public/
│   └── index.html          # HTML template
│
└── package.json
```

## Components Overview

### Pages

- **UploadPage**: File upload with drag-and-drop, processes APK
- **PermissionsPage**: Lists extracted permissions grouped by type
- **PurposePage**: Collects app's purpose via text or preset buttons
- **AnalysisPage**: Shows real-time progress with robot animation
- **ResultPage**: Displays final security score and recommendations

### Components

- **RobotInterface**: Main container showing animated robot + console
- **RobotAnimation**: CSS-based robot avatar (emoji) with status indicators
- **ScoreGauge**: Animated SVG circle showing risk score (0-100)
- **PermissionList**: Groups permissions by danger level
- **ApkUpload**: Drag-drop file upload with progress bar
- **PurposeForm**: Text input + preset buttons for common app types
- **NeonButton**: Reusable button with neon styling

## Styling

### Tailwind Configuration

- **Dark Background**: `#0b0f14`
- **Neon Blue**: `#00d9ff`
- **Neon Purple**: `#d946ef`
- **Glassmorphism**: Backdrop blur + semi-transparent backgrounds
- **Neon Glow**: Text and button shadows

### Custom Classes

```css
.glass-card        /* Glassmorphism card */
.glass-card-dark   /* Darker glass variant */
.neon-button       /* Neon button base */
.neon-button-primary  /* Blue neon button */
.neon-button-secondary /* Purple neon button */
.neon-glow-text    /* Glowing text effect */
.fade-in           /* Fade in animation */
.slide-in-up       /* Slide up animation */
.robot-float       /* Floating animation */
```

## API Integration

### Endpoints Used

```
POST /api/upload
→ Upload APK, get fileId and permissions

POST /api/analyze-start
→ Start analysis, get jobId

GET /api/analyze/progress?jobId=...
→ Server-Sent Events stream of progress

GET /api/analyze/result?jobId=...
→ Get final result (fallback)
```

### SSE Event Handling

```javascript
const eventSource = new EventSource(`/api/analyze/progress?jobId=${jobId}`);

eventSource.addEventListener('progress', (e) => {
  const { percent, message } = JSON.parse(e.data);
  // Update UI with progress
});

eventSource.addEventListener('final', (e) => {
  const { score, analysis, mismatches } = JSON.parse(e.data);
  // Show results
});
```

## State Management

Currently uses React Context via `App.js` to pass state through pages:

```javascript
const appState = {
  fileId,
  setFileId,
  permissions,
  setPermissions,
  purpose,
  setPurpose,
  jobId,
  setJobId,
  analysisResult,
  setAnalysisResult,
};
```

For a larger app, consider Redux or Zustand.

## Development Notes

### Mock Data

- If backend is down, components gracefully handle missing data
- Mock permissions available in `services/apkParser.js`

### Performance

- Components use React.memo for expensive renders (optional)
- CSS animations use GPU-accelerated properties
- SSE reduces polling overhead

### Accessibility

- Semantic HTML
- ARIA labels on interactive elements
- Sufficient color contrast ratios
- Keyboard navigation support

## Troubleshooting

**Error: "Cannot connect to backend"**
- Ensure backend is running on port 5000
- Check CORS is enabled in backend

**Error: "Upload failed"**
- Verify file is a valid APK
- Check file size (backend may have limits)
- Look at browser console for details

**Animations not smooth**
- Check browser GPU acceleration is enabled
- Reduce animation complexity on older devices

## Build & Deploy

### Production Build

```bash
npm run build
```

Creates optimized bundle in `build/` folder.

### Deploy to Vercel (recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Drag 'build' folder to Netlify
```

## Future Enhancements

- [ ] Add real Lottie animations for robot
- [ ] Implement WebSocket for bi-directional communication
- [ ] Add permission filtering/search
- [ ] Dark/light theme toggle
- [ ] Save analysis history
- [ ] Export reports as PDF
- [ ] Multi-language support
- [ ] Offline mode with service workers

## License

MIT
