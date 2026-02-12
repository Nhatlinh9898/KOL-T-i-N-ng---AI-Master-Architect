import React, { useState, useRef, useEffect } from 'react';
import { generateSpeech } from '../services/geminiService';
import { TTSVoice } from '../types';

interface VoiceStudioProps {
    textToRead: string;
    label: string;
}

const VoiceStudio: React.FC<VoiceStudioProps> = ({ textToRead, label }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedVoice, setSelectedVoice] = useState<TTSVoice>(TTSVoice.FEMALE);
    const audioContextRef = useRef<AudioContext | null>(null);
    const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);

    useEffect(() => {
        return () => {
            if (sourceNodeRef.current) {
                sourceNodeRef.current.stop();
            }
            if (audioContextRef.current) {
                audioContextRef.current.close();
            }
        };
    }, []);

    const handlePlay = async () => {
        if (isPlaying) {
            if (sourceNodeRef.current) {
                sourceNodeRef.current.stop();
                setIsPlaying(false);
            }
            return;
        }

        setIsLoading(true);
        try {
            // Get Base64 Audio
            const base64Audio = await generateSpeech({
                text: textToRead.slice(0, 500), // Limit length for demo performance
                voice: selectedVoice
            });

            // Decode Logic
            const binaryString = atob(base64Audio);
            const len = binaryString.length;
            const bytes = new Uint8Array(len);
            for (let i = 0; i < len; i++) {
                bytes[i] = binaryString.charCodeAt(i);
            }

            if (!audioContextRef.current) {
                audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
            }
            const ctx = audioContextRef.current;
            
            // Resume context if suspended (browser autoplay policy)
            if (ctx.state === 'suspended') {
                await ctx.resume();
            }

            const audioBuffer = await ctx.decodeAudioData(bytes.buffer.slice(0)); // copy buffer to avoid detachment issues

            const source = ctx.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(ctx.destination);
            source.onended = () => setIsPlaying(false);
            source.start();
            
            sourceNodeRef.current = source;
            setIsPlaying(true);

        } catch (error) {
            console.error("Playback failed", error);
            alert("Không thể phát âm thanh. Vui lòng thử lại.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="mt-4 p-4 bg-slate-900/50 rounded-xl border border-slate-700 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
                 <div className="p-2 bg-indigo-500/20 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                    </svg>
                 </div>
                 <div>
                    <h4 className="text-white font-medium text-sm">Voice Studio Pro</h4>
                    <p className="text-slate-400 text-xs">AI TTS Engine • {label}</p>
                 </div>
            </div>

            <div className="flex items-center gap-3">
                 <select 
                    className="bg-slate-800 border border-slate-600 text-white text-xs rounded-lg px-2 py-2 focus:outline-none"
                    value={selectedVoice}
                    onChange={(e) => setSelectedVoice(e.target.value as TTSVoice)}
                 >
                    <option value={TTSVoice.FEMALE}>Giọng Nữ (Truyền Cảm)</option>
                    <option value={TTSVoice.MALE}>Giọng Nam (Trầm Ấm)</option>
                 </select>

                 <button
                    onClick={handlePlay}
                    disabled={isLoading}
                    className={`px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all ${
                        isPlaying 
                        ? 'bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/30' 
                        : 'bg-brand-600 hover:bg-brand-500 text-white shadow-lg shadow-brand-500/20'
                    }`}
                 >
                    {isLoading ? (
                         <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                    ) : isPlaying ? (
                        <>Stop</>
                    ) : (
                        <>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                            </svg>
                            Phát Mẫu
                        </>
                    )}
                 </button>
            </div>
        </div>
    );
};

export default VoiceStudio;