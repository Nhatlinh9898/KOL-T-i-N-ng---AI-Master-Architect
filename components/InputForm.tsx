import React, { useState } from 'react';
import { UserInput } from '../types';

interface InputFormProps {
  onSubmit: (data: UserInput) => void;
  isLoading: boolean;
}

const INDUSTRIES = [
  "Thời Trang (Fashion)", "Điện Tử & Công Nghệ (Tech)", "Nhà Cửa & Đời Sống (Home)", 
  "Sức Khỏe & Làm Đẹp (Beauty)", "Mẹ & Bé (Mom & Baby)", "Thực Phẩm & Đồ Uống (F&B)", 
  "Sách & Giáo Dục (Edu)", "Thể Thao & Du Lịch (Travel)", "Ô tô & Xe máy", 
  "Bất động sản", "Dịch vụ số (SaaS/App)", "Thú cưng (Pets)", "Đồ thủ công (Handmade)",
  "Tài chính & Bảo hiểm", "Nông nghiệp & Đặc sản", "Khác (Tự định nghĩa)"
];

const AUDIENCES = [
  "Gen Z (Học sinh/Sinh viên)", "Gen Y (Dân văn phòng)", "Gen X (Trung niên/Gia đình)",
  "Hội Yêu Công Nghệ", "Tín Đồ Hàng Hiệu (Luxury)", "Các Bà Nội Trợ", "Chủ Doanh Nghiệp (B2B)"
];

const VIBES = [
  "Hài Hước / Lầy Lội", "Chân Thật / Mộc Mạc", "Sang Trọng / Luxury", 
  "Chuyên Gia / Học Thuật", "Chữa Lành / Chill", "Drama / Kịch Tính", "Năng Động / Thể Thao"
];

const CONTENT_FOCUS = [
  "Review Sản Phẩm Ecom", "Livestream Bán Hàng", "Xây Dựng Thương Hiệu (Branding)",
  "Kịch Bản Viral Clip", "Chia Sẻ Kiến Thức (Edu)", "Vlog Đời Sống"
];

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<UserInput>({
    productName: '',
    industry: INDUSTRIES[0],
    targetAudience: AUDIENCES[0],
    vibe: VIBES[0],
    contentFocus: CONTENT_FOCUS[0],
    sourcingMode: 'manual',
  });

  const handleChange = (field: keyof UserInput, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-1">
      <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          
          {/* Skills Indicator */}
          <div className="flex flex-wrap gap-4 mb-4">
            <div className="flex items-center gap-2 px-3 py-1 bg-brand-500/10 border border-brand-500/30 rounded-full text-[10px] font-bold text-brand-400 uppercase tracking-widest">
              <span className="w-2 h-2 bg-brand-500 rounded-full animate-pulse"></span>
              Market Research Skill
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-purple-500/10 border border-purple-500/30 rounded-full text-[10px] font-bold text-purple-400 uppercase tracking-widest">
              <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></span>
              Persona Architect Skill
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              Library Skill
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-orange-500/10 border border-orange-500/30 rounded-full text-[10px] font-bold text-orange-400 uppercase tracking-widest">
              <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
              Content Strategy Skill
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-[10px] font-bold text-blue-400 uppercase tracking-widest">
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
              Script-to-Video Engine
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-pink-500/10 border border-pink-500/30 rounded-full text-[10px] font-bold text-pink-400 uppercase tracking-widest">
              <span className="w-2 h-2 bg-pink-500 rounded-full animate-pulse"></span>
              Multi-Category Intelligence
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-yellow-500/10 border border-yellow-500/30 rounded-full text-[10px] font-bold text-yellow-400 uppercase tracking-widest">
              <span className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
              Affiliate Sourcing Skill
            </div>
          </div>

          {/* Sourcing Mode Toggle */}
          <div className="space-y-2">
            <label className="block text-brand-300 text-sm font-semibold tracking-wider uppercase">
              1. Chế độ chọn sản phẩm
            </label>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => handleChange('sourcingMode', 'manual')}
                className={`flex-1 py-3 rounded-xl border font-bold transition-all ${formData.sourcingMode === 'manual' ? 'bg-brand-600 border-brand-500 text-white' : 'bg-slate-900/50 border-slate-700 text-slate-400 hover:border-slate-600'}`}
              >
                Nhập thủ công
              </button>
              <button
                type="button"
                onClick={() => handleChange('sourcingMode', 'auto')}
                className={`flex-1 py-3 rounded-xl border font-bold transition-all ${formData.sourcingMode === 'auto' ? 'bg-brand-600 border-brand-500 text-white' : 'bg-slate-900/50 border-slate-700 text-slate-400 hover:border-slate-600'}`}
              >
                Tự động tìm (Affiliate)
              </button>
            </div>
          </div>

          {/* Product Name */}
          <div className={`space-y-2 transition-all duration-300 ${formData.sourcingMode === 'auto' ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
            <label className="block text-brand-300 text-sm font-semibold tracking-wider uppercase">
              2. Sản phẩm / Dịch vụ của bạn
            </label>
            <textarea
              required={formData.sourcingMode === 'manual'}
              rows={3}
              placeholder={formData.sourcingMode === 'auto' ? "Hệ thống sẽ tự động tìm sản phẩm trending..." : "Ví dụ: Máy hút bụi cầm tay X2000, giá 2 triệu, dành cho người lười dọn nhà..."}
              className="w-full bg-slate-900/50 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all resize-none"
              value={formData.productName}
              onChange={(e) => handleChange('productName', e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Industry */}
            <div className="space-y-2">
              <label className="block text-brand-300 text-sm font-semibold tracking-wider uppercase">
                3. Ngành hàng
              </label>
              <div className="relative">
                <select
                  className="w-full bg-slate-900/50 border border-slate-600 rounded-xl px-4 py-3 text-white appearance-none focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                  value={formData.industry}
                  onChange={(e) => handleChange('industry', e.target.value)}
                >
                  {INDUSTRIES.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">▼</div>
              </div>
            </div>

            {/* Target Audience */}
            <div className="space-y-2">
              <label className="block text-brand-300 text-sm font-semibold tracking-wider uppercase">
                4. Khách hàng mục tiêu
              </label>
              <div className="relative">
                <select
                  className="w-full bg-slate-900/50 border border-slate-600 rounded-xl px-4 py-3 text-white appearance-none focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                  value={formData.targetAudience}
                  onChange={(e) => handleChange('targetAudience', e.target.value)}
                >
                   {AUDIENCES.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">▼</div>
              </div>
            </div>

             {/* Vibe */}
             <div className="space-y-2">
              <label className="block text-brand-300 text-sm font-semibold tracking-wider uppercase">
                5. Phong cách (Vibe)
              </label>
              <div className="relative">
                <select
                  className="w-full bg-slate-900/50 border border-slate-600 rounded-xl px-4 py-3 text-white appearance-none focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                  value={formData.vibe}
                  onChange={(e) => handleChange('vibe', e.target.value)}
                >
                   {VIBES.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">▼</div>
              </div>
            </div>

             {/* Content Focus */}
             <div className="space-y-2">
              <label className="block text-brand-300 text-sm font-semibold tracking-wider uppercase">
                6. Trọng tâm nội dung
              </label>
              <div className="relative">
                <select
                  className="w-full bg-slate-900/50 border border-slate-600 rounded-xl px-4 py-3 text-white appearance-none focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                  value={formData.contentFocus}
                  onChange={(e) => handleChange('contentFocus', e.target.value)}
                >
                   {CONTENT_FOCUS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">▼</div>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={isLoading || (formData.sourcingMode === 'manual' && !formData.productName.trim())}
              className={`w-full py-4 rounded-xl font-display font-bold text-lg tracking-widest uppercase transition-all duration-300 ${
                isLoading || (formData.sourcingMode === 'manual' && !formData.productName.trim())
                  ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white shadow-lg shadow-brand-500/30 transform hover:-translate-y-1'
              }`}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Đang khởi tạo Neural...
                </span>
              ) : (
                "Kích Hoạt KOL Engine"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InputForm;