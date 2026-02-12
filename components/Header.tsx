import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="relative w-full py-12 flex flex-col items-center justify-center overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-brand-500/20 blur-[100px] rounded-full pointer-events-none"></div>
      
      <div className="relative z-10 text-center space-y-4 px-4">
        <div className="inline-block px-3 py-1 mb-2 rounded-full bg-luxury-dark border border-brand-500/30 text-brand-300 text-xs tracking-[0.2em] font-medium uppercase backdrop-blur-md">
            Smart Core Activated
        </div>
        <h1 className="text-5xl md:text-7xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-200 via-white to-brand-200 animate-gradient-x drop-shadow-2xl">
          KOL TÀI NĂNG
        </h1>
        <p className="text-slate-400 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto">
          Kiến tạo chiến lược KOL Thương Mại Điện Tử & Unfulfilled Persona <br/>
          <span className="text-brand-400 font-normal">Đẳng cấp • Độc bản • Viral</span>
        </p>
      </div>
    </header>
  );
};

export default Header;