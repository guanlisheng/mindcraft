// src/models/edge.js
import axios from 'axios';

export const TTSConfig = {
    sendAudioRequest: async (text, model, voice, url) => {
        try {
            const res = await axios.get('http://127.0.0.1:5000/tts', {
                params: {
                    text,
                    voice
                },
                responseType: 'arraybuffer'
            });

            return Buffer.from(res.data).toString('base64');
        } catch (error) {
            console.error('Edge TTS error:', error);
            throw new Error(`Edge TTS failed: ${error.message}`);
        }
    },
    baseUrl: null
};
