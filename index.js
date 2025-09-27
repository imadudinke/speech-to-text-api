import express from "express";
import { AssemblyAI } from "assemblyai";

// Create an instance of the Express application
const app = express();
const port = process.env.PORT || 10000;

// Use middleware to parse JSON request bodies
app.use(express.json());

// Add CORS headers for browser compatibility
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization"
  );

  if (req.method === "OPTIONS") {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Initialize the AssemblyAI client with your API key from secrets
const apiKey = "4334e43cfabc4a638197c3c932b55115";
if (!apiKey) {
  console.error("ASSEMBLYAI_API_KEY not found in environment variables.");
  process.exit(1);
}
const client = new AssemblyAI({ apiKey });

// Create a GET endpoint for health check
app.get("/", (req, res) => {
  res.json({
    message: "Speech-to-Text API is running",
    version: "1.0.0",
    endpoints: {
      transcribe: "POST /transcribe - Convert audio to text",
    },
  });
});

// Helper function to validate URL format
function isValidUrl(string) {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
}

// Create a POST endpoint for transcription
app.post("/transcribe", async (req, res) => {
  try {
    const { audio_url } = req.body;

    // Validate input
    if (!audio_url) {
      return res.status(400).json({
        error: "audio_url is required in the request body.",
        example: { audio_url: "https://example.com/audio.mp3" },
      });
    }

    if (!isValidUrl(audio_url)) {
      return res.status(400).json({
        error: "audio_url must be a valid URL.",
      });
    }

    console.log(`Starting transcription for: ${audio_url}`);

    // Submit the audio file for transcription
    const result = await client.transcripts.transcribe({
      audio: audio_url,
      auto_chapters: false, // Disable chapters for faster processing
    });

    console.log(
      `Transcription completed. ID: ${result.id}, Status: ${result.status}`
    );

    // Return the transcription result with additional metadata
    res.json({
      success: true,
      transcription_id: result.id,
      text: result.text,
      status: result.status,
      confidence: result.confidence,
      audio_duration: result.audio_duration,
      words: result.words?.length || 0,
    });
  } catch (error) {
    console.error("Transcription failed:", error);

    // Provide more specific error messages
    if (error.message.includes("401")) {
      return res.status(401).json({ error: "Invalid AssemblyAI API key." });
    } else if (error.message.includes("400")) {
      return res.status(400).json({ error: "Invalid audio URL or format." });
    } else if (error.message.includes("429")) {
      return res
        .status(429)
        .json({ error: "Rate limit exceeded. Please try again later." });
    }

    res.status(500).json({
      error: "Failed to process transcription.",
      details: error.message,
    });
  }
});

// Start the server
app.listen(port, "0.0.0.0", () => {
  console.log(`Server is listening on port ${port}`);
  console.log(`API endpoint available at /transcribe`);
});
