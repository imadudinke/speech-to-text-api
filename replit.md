# Speech-to-Text API Project

## Overview
A Node.js Express API that converts audio files to text using AssemblyAI's speech recognition service.

## Project Status
- ✅ **Working**: API fully functional and tested
- ✅ **Deployed**: Running on port 3000
- ✅ **Secure**: API key properly configured via environment variables

## Recent Changes (Sept 26, 2025)
- Fixed port configuration for cloud environment
- Added CORS support for browser compatibility
- Enhanced error handling with specific error codes
- Added URL validation and input sanitization
- Implemented health check endpoint
- Added comprehensive logging
- Successfully tested with real audio files

## API Endpoints
- **GET /** - Health check and API information
- **POST /transcribe** - Convert audio URL to text

## Architecture
- **Backend**: Node.js with Express framework
- **Speech Service**: AssemblyAI API integration
- **Security**: Environment variable-based API key management
- **Validation**: URL format checking and input validation
- **Error Handling**: Comprehensive error responses with status codes

## Dependencies
- express: ^4.19.2
- assemblyai: ^4.0.0

## Testing Status
- Health endpoint: ✅ Working
- Transcription endpoint: ✅ Working  
- Error handling: ✅ Working
- API key integration: ✅ Working
- Server logs: ✅ Working

## Usage Example
```json
POST /transcribe
{
  "audio_url": "https://example.com/audio.mp3"
}
```

Response:
```json
{
  "success": true,
  "transcription_id": "unique-id",
  "text": "transcribed text",
  "status": "completed",
  "confidence": 0.95,
  "audio_duration": 120,
  "words": 25
}
```