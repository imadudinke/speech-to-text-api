import express from 'express';
import { AssemblyAI } from 'assemblyai';

// Create an instance of the Express application
const app = express();
const port = 3000;

// Use middleware to parse JSON request bodies
app.use(express.json());

// Initialize the AssemblyAI client with your API key from secrets
const apiKey = process.env.ASSEMBLYAI_API_KEY;
if (!apiKey) {
  console.error("ASSEMBLYAI_API_KEY not found in environment variables.");
  process.exit(1);
}
const client = new AssemblyAI({ apiKey });

// Create a POST endpoint for transcription
app.post('/transcribe', async (req, res) => {
  try {
    const { audio_url } = req.body;

    if (!audio_url) {
      return res.status(400).json({ error: "audio_url is required in the request body." });
    }

    // Submit the audio file for transcription
    const result = await client.transcripts.transcribe({ audio: audio_url });

    // Return the transcription result
    res.json({
      transcription_id: result.id,
      text: result.text,
      status: result.status,
    });
  } catch (error) {
    console.error("Transcription failed:", error);
    res.status(500).json({ error: "Failed to process transcription." });
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
  console.log(`API endpoint available at /transcribe`);
});
