import React, { useEffect, useState } from 'react';
import { KOLStrategy } from '../types';

interface LibraryProps {
  onSelect: (strategy: KOLStrategy) => void;
}

const Library: React.FC<LibraryProps> = ({ onSelect }) => {
  const [strategies, setStrategies] = useState<KOLStrategy[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLibrary = async () => {
      try {
        const response = await fetch('/api/strategies');
        const result = await response.json();
        if (result.status === 'success') {
          setStrategies(result.data);
        } else {
          setError("Không thể tải thư viện.");
        }
      } catch (err) {
        setError("Lỗi kết nối đến hệ thống lưu trữ.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchLibrary();
  }, []);

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20 text-red-400">
        <p>{error}</p>
      </div>
    );
  }

  if (strategies.length === 0) {
    return (
      <div className="text-center py-20 text-slate-500 italic">
        <p>Thư viện trống. Hãy tạo chiến lược đầu tiên của bạn!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
      {strategies.map((strategy, idx) => (
        <div 
          key={idx} 
          onClick={() => onSelect(strategy)}
          className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-brand-500/50 hover:bg-slate-800/50 transition-all cursor-pointer group relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
             <span className="text-6xl font-display font-bold text-white">{idx + 1}</span>
          </div>
          <div className="relative z-10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-brand-400 uppercase tracking-widest">{strategy.industry}</span>
              <span className="text-[10px] px-2 py-0.5 bg-slate-800 rounded text-slate-400 border border-slate-700">Archived</span>
            </div>
            <h3 className="text-2xl font-display font-bold text-white group-hover:text-brand-300 transition-colors">{strategy.name}</h3>
            <p className="text-sm text-slate-400 line-clamp-2 italic">"{strategy.unfulfilledWeakness}"</p>
            <div className="pt-4 flex items-center gap-2 text-brand-500 text-xs font-bold uppercase tracking-tighter">
              Xem chi tiết <span>→</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Library;
