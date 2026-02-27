import React, { useState } from 'react';
import Header from './components/Header';
import InputForm from './components/InputForm';
import StrategyDisplay from './components/StrategyDisplay';
import Library from './components/Library';
import { generateKOLStrategy } from './services/geminiService';
import { KOLStrategy, UserInput } from './types';

const App: React.FC = () => {
  const [strategy, setStrategy] = useState<KOLStrategy | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<'create' | 'library'>('create');

  const handleFormSubmit = async (input: UserInput) => {
    setIsLoading(true);
    setError(null);
    setStrategy(null);
    try {
      const result = await generateKOLStrategy(input);
      setStrategy(result);

      // Save to backend engine
      try {
        await fetch('/api/strategies', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(result),
        });
      } catch (saveErr) {
        console.warn("Backend save failed, but strategy was generated:", saveErr);
      }

      // Auto scroll to results
      setTimeout(() => {
        const resultElement = document.getElementById('results-section');
        if (resultElement) {
            resultElement.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } catch (err) {
      setError("Hệ thống Neural quá tải hoặc gặp sự cố kết nối. Vui lòng thử lại.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectFromLibrary = (selected: KOLStrategy) => {
    setStrategy(selected);
    setView('create');
    setTimeout(() => {
      const resultElement = document.getElementById('results-section');
      if (resultElement) {
          resultElement.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-brand-500 selection:text-white pb-24">
      <Header />
      
      <main className="container mx-auto px-4 lg:px-8 max-w-7xl space-y-12">
        {/* Navigation Tabs */}
        <div className="flex justify-center gap-4 mb-8">
          <button 
            onClick={() => setView('create')}
            className={`px-8 py-3 rounded-full font-display font-bold transition-all ${view === 'create' ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/20' : 'bg-slate-900 text-slate-400 hover:bg-slate-800'}`}
          >
            Tạo Chiến Lược
          </button>
          <button 
            onClick={() => setView('library')}
            className={`px-8 py-3 rounded-full font-display font-bold transition-all ${view === 'library' ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/20' : 'bg-slate-900 text-slate-400 hover:bg-slate-800'}`}
          >
            Thư Viện Của Tôi
          </button>
        </div>

        {view === 'create' ? (
          <>
            <section className="relative z-20">
                <InputForm onSubmit={handleFormSubmit} isLoading={isLoading} />
            </section>

            {error && (
                <div className="max-w-4xl mx-auto p-4 bg-red-900/20 border border-red-500/50 rounded-xl text-center text-red-200 animate-pulse">
                    {error}
                </div>
            )}

            <section id="results-section" className="min-h-[200px]">
                 {strategy && <StrategyDisplay strategy={strategy} />}
                 
                 {!strategy && !isLoading && !error && (
                     <div className="text-center text-slate-600 mt-12 font-light italic">
                         "Nhập thông tin sản phẩm để kích hoạt hệ thống KOL sáng tạo."
                     </div>
                 )}
            </section>
          </>
        ) : (
          <section className="min-h-[400px]">
            <h2 className="text-3xl font-display font-bold text-white mb-8 text-center">Thư Viện Chiến Lược Đã Lưu</h2>
            <Library onSelect={handleSelectFromLibrary} />
          </section>
        )}
      </main>

      <footer className="fixed bottom-0 w-full bg-slate-950/80 backdrop-blur border-t border-slate-800 py-4 text-center z-50">
          <p className="text-slate-500 text-xs tracking-widest uppercase">
            Powered by Gemini 3 Flash • KOL Master AI Engine v1.0 • Desktop Optimized
          </p>
      </footer>
    </div>
  );
};

export default App;