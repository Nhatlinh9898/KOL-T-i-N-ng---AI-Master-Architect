import React, { useState } from 'react';
import { KOLStrategy } from '../types';
import VoiceStudio from './VoiceStudio';
import { generateKOLImage, generateKOLVideo } from '../services/geminiService';

interface StrategyDisplayProps {
  strategy: KOLStrategy | null;
}

const StrategyDisplay: React.FC<StrategyDisplayProps> = ({ strategy }) => {
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [scriptVideos, setScriptVideos] = useState<Record<number, string>>({});
  const [loadingScripts, setLoadingScripts] = useState<Record<number, boolean>>({});
  const [isGeneratingVisuals, setIsGeneratingVisuals] = useState(false);
  const [visualError, setVisualError] = useState<string | null>(null);

  if (!strategy) return null;

  const handleGenerateScriptVideo = async (idx: number, script: any) => {
    if (!strategy) return;
    setLoadingScripts(prev => ({ ...prev, [idx]: true }));
    try {
        // Check for API Key selection for Veo
        if ((window as any).aistudio) {
            const hasKey = await (window as any).aistudio.hasSelectedApiKey();
            if (!hasKey) {
                await (window as any).aistudio.openSelectKey();
            }
        }

        const prompt = `A high-quality 9:16 vertical video for TikTok/Reels. 
        Character: Vietnamese KOL ${strategy.name}, ${strategy.voiceAndStyle}.
        Scene: ${script.content}.
        Hook action: ${script.hook}.
        Environment: Professional ${strategy.industry} setting.
        Cinematic lighting, 4k, viral aesthetic.`;

        const videoUrl = await generateKOLVideo(strategy, prompt);
        setScriptVideos(prev => ({ ...prev, [idx]: videoUrl }));
    } catch (error) {
        console.error("Script Video Gen Error", error);
        alert("Không thể tạo video cho kịch bản này. Vui lòng thử lại.");
    } finally {
        setLoadingScripts(prev => ({ ...prev, [idx]: false }));
    }
  };

  const handleGenerateVisuals = async () => {
    if (!strategy) return;
    setIsGeneratingVisuals(true);
    setVisualError(null);

    try {
        // Check for API Key selection for Veo
        if ((window as any).aistudio) {
            const hasKey = await (window as any).aistudio.hasSelectedApiKey();
            if (!hasKey) {
                await (window as any).aistudio.openSelectKey();
                // Check again to be safe, though we proceed optimistically
            }
        }

        // Parallel generation for speed
        const imgPromise = generateKOLImage(strategy);
        const videoPromise = generateKOLVideo(strategy);

        const [imgBase64, videoUrl] = await Promise.allSettled([imgPromise, videoPromise]);

        if (imgBase64.status === 'fulfilled') {
            setGeneratedImage(imgBase64.value);
        } else {
            console.error("Image gen failed", imgBase64.reason);
        }

        if (videoUrl.status === 'fulfilled') {
            setGeneratedVideo(videoUrl.value);
        } else {
            console.error("Video gen failed", videoUrl.reason);
        }

        if (imgBase64.status === 'rejected' && videoUrl.status === 'rejected') {
            setVisualError("Không thể tạo hình ảnh và video. Vui lòng kiểm tra lại kết nối hoặc hạn mức API.");
        }

    } catch (error) {
        console.error("Visual Gen Error", error);
        setVisualError("Đã xảy ra lỗi trong quá trình tạo Visual.");
    } finally {
        setIsGeneratingVisuals(false);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8 animate-fade-in pb-20">
      
      {/* Identity Card */}
      <div className="bg-slate-800/80 backdrop-blur-xl border border-brand-500/30 rounded-2xl p-8 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
           <span className="text-9xl font-display font-bold text-white">01</span>
        </div>
        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
            <div className="shrink-0 flex flex-col items-center gap-4">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-brand-400 to-indigo-600 flex items-center justify-center shadow-2xl shadow-brand-500/30 overflow-hidden border-4 border-slate-800">
                    {generatedImage ? (
                        <img src={`data:image/png;base64,${generatedImage}`} alt="KOL Avatar" className="w-full h-full object-cover" />
                    ) : (
                        <span className="text-4xl">😎</span>
                    )}
                </div>
                {!generatedImage && !isGeneratingVisuals && (
                    <button 
                        onClick={handleGenerateVisuals}
                        className="text-xs bg-brand-600 hover:bg-brand-500 text-white px-3 py-1 rounded-full shadow-lg transition-all animate-pulse"
                    >
                        Tạo Avatar AI
                    </button>
                )}
            </div>
            
            <div className="flex-1 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-4xl font-display font-bold text-white">{strategy.name}</h2>
                    <span className="px-3 py-1 bg-brand-900 text-brand-300 rounded-full text-xs font-bold uppercase tracking-wide border border-brand-500/30">
                        {strategy.industry}
                    </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    <div>
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Điểm Mạnh (Strengths)</h3>
                        <div className="flex flex-wrap gap-2">
                            {strategy.strengths.map((s, i) => (
                                <span key={i} className="px-3 py-1 bg-slate-700/50 text-emerald-300 rounded-md text-sm border border-emerald-500/20">✓ {s}</span>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-red-400 uppercase tracking-wider mb-2">Điểm Yếu "Unfulfilled"</h3>
                        <div className="p-3 bg-red-900/10 border border-red-500/20 rounded-lg text-red-200 text-sm italic">
                            "{strategy.unfulfilledWeakness}"
                        </div>
                    </div>
                </div>

                <div className="pt-2">
                     <h3 className="text-sm font-bold text-luxury-gold uppercase tracking-wider mb-2">USP (Điểm Độc Đáo)</h3>
                     <p className="text-lg text-white font-medium">{strategy.usp}</p>
                </div>
            </div>
        </div>
      </div>

      {/* VISUAL ENGINE SECTION */}
      <div className="bg-slate-900/60 border border-brand-500/20 rounded-2xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-500/5 pointer-events-none"></div>
        <div className="relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                <h3 className="text-2xl font-display font-bold text-white flex items-center gap-2">
                    <span className="text-brand-400">✨</span> Visual Identity Engine
                </h3>
                {!generatedVideo && !isGeneratingVisuals && (
                    <button
                        onClick={handleGenerateVisuals}
                        className="bg-gradient-to-r from-purple-600 to-brand-600 hover:from-purple-500 hover:to-brand-500 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-brand-500/20 transition-all transform hover:-translate-y-1"
                    >
                        Kích Hoạt Visual (Ảnh & Video)
                    </button>
                )}
            </div>

            {visualError && (
                <div className="mb-4 p-3 bg-red-900/30 border border-red-500/30 rounded-lg text-red-300 text-sm text-center">
                    {visualError}
                </div>
            )}

            {isGeneratingVisuals && (
                <div className="flex flex-col items-center justify-center py-12 space-y-4">
                    <div className="relative w-16 h-16">
                        <div className="absolute top-0 left-0 w-full h-full border-4 border-brand-500/30 rounded-full"></div>
                        <div className="absolute top-0 left-0 w-full h-full border-4 border-t-brand-500 rounded-full animate-spin"></div>
                    </div>
                    <p className="text-brand-300 animate-pulse font-medium">Đang khởi tạo nhân vật ảo & render video (Veo AI)...</p>
                    <p className="text-slate-500 text-xs">Quá trình này có thể mất 1-2 phút.</p>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {generatedImage && (
                    <div className="space-y-2 animate-fade-in">
                        <h4 className="text-slate-400 text-sm font-bold uppercase tracking-wider">Chân Dung Chính (AI Portrait)</h4>
                        <div className="rounded-xl overflow-hidden border border-slate-700 shadow-2xl relative group">
                            <img src={`data:image/png;base64,${generatedImage}`} alt="Full Portrait" className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700" />
                        </div>
                    </div>
                )}
                
                {generatedVideo && (
                    <div className="space-y-2 animate-fade-in">
                        <h4 className="text-slate-400 text-sm font-bold uppercase tracking-wider">Video Intro (Veo 1080p)</h4>
                        <div className="rounded-xl overflow-hidden border border-slate-700 shadow-2xl bg-black">
                            <video 
                                controls 
                                autoPlay 
                                loop 
                                className="w-full h-full object-cover aspect-video"
                                src={generatedVideo}
                            >
                                Trình duyệt của bạn không hỗ trợ video.
                            </video>
                        </div>
                        <p className="text-xs text-slate-500 mt-2">*Video được tạo bởi mô hình Veo 3.1</p>
                    </div>
                )}
            </div>
        </div>
      </div>

      {/* Voice & Journey Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-6">
                <h3 className="text-xl font-display font-bold text-white mb-4 flex items-center gap-2">
                    <span>🎙️</span> Giọng Nói & Phong Cách
                </h3>
                <p className="text-slate-300 leading-relaxed mb-4">{strategy.voiceAndStyle}</p>
                <VoiceStudio textToRead={strategy.voiceAndStyle} label="Mô phỏng phong cách" />
           </div>
           <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-6">
                <h3 className="text-xl font-display font-bold text-white mb-4 flex items-center gap-2">
                    <span>🚀</span> Hành Trình Phát Triển
                </h3>
                <p className="text-slate-300 leading-relaxed">{strategy.growthJourney}</p>
           </div>
      </div>

      {/* Content Formats */}
      <div className="bg-slate-800/30 border border-slate-700 rounded-2xl p-8">
           <h3 className="text-2xl font-display font-bold text-white mb-6 border-l-4 border-brand-500 pl-4">Format Nội Dung Chính</h3>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {strategy.contentFormats.map((fmt, idx) => (
                    <div key={idx} className="bg-slate-900/50 p-4 rounded-xl border border-slate-800 hover:border-brand-500/30 transition-colors">
                        <h4 className="font-bold text-brand-300 mb-2">#{idx + 1} {fmt.name}</h4>
                        <p className="text-sm text-slate-400">{fmt.description}</p>
                    </div>
                ))}
           </div>
      </div>

      {/* Sample Videos - The Meat */}
      <div>
        <h3 className="text-2xl font-display font-bold text-white mb-6 text-center">5 Kịch Bản Video Viral (Mẫu)</h3>
        <div className="grid grid-cols-1 gap-6">
            {strategy.sampleVideos.map((video, idx) => (
                <div key={idx} className="bg-gradient-to-r from-slate-900 to-slate-800 border border-slate-700 rounded-2xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                    <div className="px-6 py-4 bg-slate-950/50 border-b border-slate-700 flex justify-between items-center">
                        <span className="font-display font-bold text-white text-lg">VIDEO {idx + 1}: {video.title}</span>
                        <span className="text-xs px-2 py-1 bg-purple-500/20 text-purple-300 rounded border border-purple-500/30">Viral Hook</span>
                    </div>
                    <div className="p-6 space-y-4">
                        <div className="flex flex-col md:flex-row gap-4">
                            <div className="flex-1 bg-slate-950/30 p-4 rounded-lg border border-slate-800">
                                <span className="text-xs font-bold text-brand-400 uppercase block mb-1">Hook (3s đầu)</span>
                                <p className="text-white font-medium text-lg italic">"{video.hook}"</p>
                            </div>
                            <div className="flex-1 bg-slate-950/30 p-4 rounded-lg border border-slate-800">
                                <span className="text-xs font-bold text-emerald-400 uppercase block mb-1">Lý do Viral</span>
                                <p className="text-slate-300 text-sm">{video.viralReason}</p>
                            </div>
                        </div>
                        <div className="bg-slate-800 p-4 rounded-lg border border-slate-700/50">
                             <span className="text-xs font-bold text-slate-500 uppercase block mb-2">Nội dung chính</span>
                             <p className="text-slate-200 whitespace-pre-line">{video.content}</p>
                        </div>
                        
                        <div className="flex flex-col md:flex-row gap-4 items-start">
                            <div className="flex-1 w-full">
                                <VoiceStudio textToRead={`${video.hook}. ${video.content}`} label={`Đọc Kịch bản Video ${idx+1}`} />
                            </div>
                            <div className="shrink-0">
                                {scriptVideos[idx] ? (
                                    <div className="w-full md:w-48 aspect-[9/16] bg-black rounded-lg overflow-hidden border border-brand-500/30 shadow-xl">
                                        <video src={scriptVideos[idx]} controls className="w-full h-full object-cover" />
                                    </div>
                                ) : (
                                    <button
                                        onClick={() => handleGenerateScriptVideo(idx, video)}
                                        disabled={loadingScripts[idx]}
                                        className="flex items-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-500 disabled:bg-slate-700 text-white text-xs font-bold rounded-lg transition-all shadow-lg"
                                    >
                                        {loadingScripts[idx] ? (
                                            <>
                                                <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                                Đang Render...
                                            </>
                                        ) : (
                                            <>
                                                <span>🎬</span> Tạo Video AI (Veo)
                                            </>
                                        )}
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>

    </div>
  );
};

export default StrategyDisplay;