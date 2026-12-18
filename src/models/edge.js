// src/models/edge.js
// Direct connection to Microsoft Edge's online TTS service via the Python
// `edge-tts` CLI (https://github.com/rany2/edge-tts). The npm `edge-tts`
// package is abandoned and gets 403s: Microsoft added Sec-MS-GEC DRM that
// only maintained clients implement. No API key, no local server needed.
import { execFile } from 'child_process';
import { promises as fs } from 'fs';
import os from 'os';
import path from 'path';

const EDGE_TTS_BIN = process.env.EDGE_TTS_BIN || 'edge-tts';

export const TTSConfig = {
    /**
     * Generate speech audio directly through Microsoft Edge's online TTS.
     * @param {string} text - text to synthesize
     * @param {string} model - ignored (Edge TTS only needs a voice)
     * @param {string} voice - e.g. "zh-CN-XiaoxiaoNeural", "en-US-JennyNeural"
     * @param {string} url - ignored (direct connection)
     * @returns {Promise<string>} base64-encoded MP3 audio
     */
    sendAudioRequest: async (text, model, voice, url) => {
        const outFile = path.join(os.tmpdir(), `mindcraft_tts_${Date.now()}.mp3`);
        try {
            await new Promise((resolve, reject) => {
                execFile(EDGE_TTS_BIN,
                    ['--voice', voice || 'zh-CN-XiaoxiaoNeural', '--text', text, '--write-media', outFile],
                    { timeout: 30000 },
                    (err, _stdout, stderr) => {
                        if (err) reject(new Error(stderr?.trim() || err.message));
                        else resolve();
                    });
            });
            const buf = await fs.readFile(outFile);
            return buf.toString('base64');
        } catch (error) {
            console.error('Edge TTS error:', error);
            throw new Error(`Edge TTS failed: ${error.message}`);
        } finally {
            await fs.unlink(outFile).catch(() => {});
        }
    },
    baseUrl: null
};