# GuardX Backend

Node.js Express server for APK security analysis with AI-powered insights.

## Features

- **APK Upload & Parsing**: Extract permissions from Android APK files
- **Permission Analysis**: Automatic detection of permission mismatches with app purpose
- **Risk Scoring**: Calculate security risk score (0-100)
- **AI Analysis**: Get detailed security insights from Groq LLM API
- **Real-time Progress**: Stream analysis progress via Server-Sent Events (SSE)

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Create/edit `.env` file with:

```env
PORT=5000
NODE_ENV=development
GROQ_API_KEY=your_groq_api_key_here
```

**Get a free Groq API key:**
1. Visit [https://console.groq.com](https://console.groq.com)
2. Sign up and create an API key
3. Add it to `.env`

### 3. Run Server

**Development (with auto-reload):**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

Server runs on `http://localhost:5000`

## API Endpoints

### POST /api/upload
Upload APK file and extract permissions

**Request:**
```bash
curl -X POST -F "file=@app.apk" http://localhost:5000/api/upload
```

**Response:**
```json
{
  "fileId": "uuid",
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

### POST /api/analyze-start
Start security analysis job

**Request:**
```json
{
  "fileId": "uuid-from-upload",
  "purpose": "Photo editor app"
}
```

**Response:**
```json
{
  "jobId": "uuid"
}
```

### GET /api/analyze/progress?jobId=uuid
Server-Sent Events stream for real-time progress

**Response (streaming):**
```
data: {"type":"progress","percent":10,"message":"Analyzing permissions..."}
data: {"type":"progress","percent":30,"message":"Calculating risk score..."}
...
data: {"type":"final","score":45,"analysis":"...","mismatches":{...}}
```

### GET /api/analyze/result?jobId=uuid
Get final analysis result

**Response:**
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

### GET /health
Health check endpoint

## File Structure

```
backend/
├── server.js              # Main Express app
├── routes/
│   └── apkRoutes.js       # API route definitions
├── controllers/
│   └── apkController.js   # Request handlers
├── services/
│   ├── apkParser.js       # APK parsing logic
│   ├── permissionMatcher.js # Permission analysis
│   ├── riskScorer.js      # Risk score calculation
│   └── llmService.js      # Groq LLM integration
├── utils/
│   ├── unzipApk.js        # ZIP extraction utility
│   └── manifestReader.js  # XML parsing utility
├── config/
│   └── groqConfig.js      # Groq API config
├── uploads/               # Temporary uploaded files
└── package.json
```

## Development Notes

- **Mock Data**: If Groq API key is not set, the backend returns mock analysis
- **File Storage**: Uploaded APKs are stored in `uploads/` directory (temp)
- **Job Storage**: In-memory job storage (use database in production)
- **CORS**: Enabled for frontend development

## Dependencies

- `express` - Web framework
- `multer` - File upload handling
- `xml2js` - XML parsing
- `adm-zip` - ZIP extraction
- `axios` - HTTP client for LLM API
- `dotenv` - Environment variables
- `cors` - Cross-origin requests
- `body-parser` - JSON parsing

## Troubleshooting

**Error: "No file uploaded"**
- Ensure file is being sent as multipart form-data with field name "file"

**Error: "Job not found"**
- Job IDs expire after the analysis completes
- Retrieve results within the session

**Groq API Error:**
- Check API key validity in `.env`
- Verify network connectivity
- Check Groq service status

## Production Deployment

For production, consider:
1. Use a database for persistent job storage (MongoDB, PostgreSQL)
2. Add authentication and rate limiting
3. Use a proper file storage solution (AWS S3, Google Cloud Storage)
4. Add request validation and sanitization
5. Implement proper error logging
6. Use environment-specific configurations
7. Add HTTPS
8. Consider containerization (Docker)
