import React from 'react';
import { KOLStrategy } from '../types';
import VoiceStudio from './VoiceStudio';

interface StrategyDisplayProps {
  strategy: KOLStrategy | null;
}

const StrategyDisplay: React.FC<StrategyDisplayProps> = ({ strategy }) => {
  if (!strategy) return null;

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8 animate-fade-in pb-20">
      
      {/* Identity Card */}
      <div className="bg-slate-800/80 backdrop-blur-xl border border-brand-500/30 rounded-2xl p-8 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
           <span className="text-9xl font-display font-bold text-white">01</span>
        </div>
        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-brand-400 to-indigo-600 flex items-center justify-center shadow-2xl shadow-brand-500/30 shrink-0">
                <span className="text-4xl">😎</span>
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
                        
                        <VoiceStudio textToRead={`${video.hook}. ${video.content}`} label={`Đọc Kịch bản Video ${idx+1}`} />
                    </div>
                </div>
            ))}
        </div>
      </div>

    </div>
  );
};

export default StrategyDisplay;