// src/models/edge.js
import edge from 'edge-tts';  // default import

export const TTSConfig = {
    /**
     * Generate speech audio using Edge TTS.
     * @param {string} text - The text to speak.
     * @param {string} model - Ignored (Edge TTS only needs voice).
     * @param {string} voice - The voice name, e.g., "en-US-JennyNeural".
     * @param {string} url - Optional custom endpoint (not used).
     * @returns {Promise<string>} Base64-encoded audio data (MP3 format).
     */
    sendAudioRequest: async (text, model, voice, url) => {
        try {
            // Create a TTS instance with the given voice
            const tts = new edge.tts(text, voice);
            
            // Get audio as a Buffer (default format is MP3)
            const audioBuffer = await tts.toBuffer();
            
            // Convert to base64 string
            return audioBuffer.toString('base64');
        } catch (error) {
            console.error('Edge TTS error:', error);
            throw new Error(`Edge TTS failed: ${error.message}`);
        }
    },
    // Optional base URL (not needed for edge-tts)
    baseUrl: null
};
