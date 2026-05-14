import React from 'react';
import { Upload, HelpCircle, Send } from 'lucide-react';
import { CATEGORIES } from '../mockData';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface AskProps {
  onSubmit: (title: string, description: string, category: string, includeAI: boolean) => void;
  onSuccess: () => void;
  onBack: () => void;
}

export const Ask: React.FC<AskProps> = ({ onSubmit, onSuccess, onBack }) => {
  const [title, setTitle] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [selectedCat, setSelectedCat] = React.useState(CATEGORIES[0].id);
  const [includeAI, setIncludeAI] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || isSubmitting) return;
    
    setIsSubmitting(true);
    try {
      await onSubmit(title, description, selectedCat, includeAI);
      onSuccess();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pb-32 pt-12 space-y-12 max-w-lg mx-auto">
      {/* Header */}
      <header className="px-6 flex justify-between items-start">
        <div className="flex items-center gap-2 group">
           <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold group-hover:rotate-12 transition-transform">📖</div>
           <h1 className="text-2xl font-logo font-extrabold text-on-surface">有問必答</h1>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-6 py-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative"
        >
          <div className="absolute -left-6 -top-6 w-24 h-24 bg-primary/5 rounded-full blur-2xl" />
          <h2 className="text-4xl sm:text-[2.75rem] font-display font-black tracking-tighter leading-[1.05] text-on-surface relative whitespace-nowrap">
             <span className="text-primary">尋求</span>清晰，<span className="text-primary">啟發</span>智慧
             <motion.div 
               initial={{ width: 0 }}
               animate={{ width: '100%' }}
               transition={{ delay: 0.5, duration: 0.8 }}
               className="absolute -bottom-1 left-0 h-2 bg-primary/10 rounded-full -z-10" 
             />
          </h2>
          <div className="mt-8 flex gap-4">
             <div className="w-1 bg-gradient-to-b from-primary/30 to-transparent rounded-full" />
             <p className="text-on-surface/50 leading-relaxed font-medium">
               我們的導師已準備好協助您解決複雜概念。<br />
               請精確描述您的挑戰。
             </p>
          </div>
        </motion.div>
      </section>

      {/* Form */}
      <form className="px-6 space-y-10" onSubmit={handleSubmit}>
        {/* Title */}
        <div className="space-y-4">
          <label className="text-sm font-display font-bold px-1">問題標題</label>
          <div className="bg-surface-container-low rounded-2xl p-6 ambient-shadow">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="請輸入標題，例如：如何理解傅立依轉換？"
              className="w-full bg-transparent border-none focus:ring-0 text-on-surface font-body p-0 placeholder:text-gray-300"
              required
            />
          </div>
        </div>

        {/* Description */}
        <div className="space-y-4">
          <label className="text-sm font-display font-bold px-1">詳細描述</label>
          <div className="bg-surface-container-low rounded-2xl p-8 ambient-shadow min-h-[240px] flex">
             <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="描述您在研究中遇到的具體障礙，包括您已經查閱過的文獻或嘗試過的公式推導..."
              className="w-full bg-transparent border-none focus:ring-0 text-on-surface font-body p-0 resize-none placeholder:text-gray-300 leading-relaxed"
              required
            />
          </div>
        </div>

        {/* Category */}
        <div className="space-y-4">
           <label className="text-sm font-display font-bold px-1">選擇領域</label>
           <div className="flex flex-wrap gap-3">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCat(cat.id)}
                  className={cn(
                    "flex items-center gap-2 py-3 px-6 rounded-2xl font-bold font-display transition-all",
                    selectedCat === cat.id
                      ? "bg-primary text-white shadow-lg shadow-primary/25"
                      : "bg-surface-container-low text-on-surface hover:bg-gray-100"
                  )}
                >
                  <span className="text-sm">{cat.icon}</span>
                  <span className="text-xs">{cat.label}</span>
                </button>
              ))}
           </div>
        </div>

        {/* Image Upload */}
        <div className="space-y-4">
          <label className="text-sm font-display font-bold px-1 text-gray-500">上傳圖片證據（選填）</label>
          <div className="w-full py-12 flex flex-col items-center justify-center gap-6 bg-transparent border-2 border-dashed border-gray-200 rounded-[2.5rem] relative group cursor-pointer hover:border-primary/30 transition-all">
             <div className="w-20 h-20 bg-primary/5 text-primary rounded-full flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                <Upload size={32} />
             </div>
             <div className="text-center space-y-1">
                <p className="font-display font-bold text-lg">點擊或拖曳圖片至此</p>
                <p className="text-xs text-gray-400">支援 PNG, JPG 或 PDF (最大 10MB)</p>
             </div>
          </div>
        </div>

        {/* AI Analysis Toggle */}
        <div className="space-y-3 bg-primary/5 p-8 rounded-[2.5rem] border border-primary/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="flex items-center justify-between relative z-10">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                 <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-[10px] font-black">AI</div>
                 <h4 className="font-display font-bold text-on-surface">AI 思考提示 (Beta)</h4>
              </div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest pl-8">由 Gemini 提供解題思路分析</p>
            </div>
            <button
              type="button"
              onClick={() => setIncludeAI(!includeAI)}
              className={cn(
                "w-12 h-6 rounded-full relative transition-colors",
                includeAI ? "bg-primary" : "bg-gray-200"
              )}
            >
              <motion.div
                animate={{ x: includeAI ? 26 : 2 }}
                className="absolute top-1 left-0 w-4 h-4 bg-white rounded-full shadow-sm"
              />
            </button>
          </div>
          {includeAI && (
            <motion.p 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="text-[11px] text-primary/60 font-medium pl-8 leading-relaxed pt-2"
            >
              系統將根據您的描述，自動分析可能的切入點與相關學術路徑，協助導師更快速地理解您的核心痛點。
            </motion.p>
          )}
        </div>

        {/* Submit */}
        <button 
          type="submit"
          disabled={isSubmitting}
          className={cn(
            "w-full bg-primary text-white font-display font-bold py-6 rounded-2xl flex items-center justify-center gap-3 shadow-xl transition-all group",
            isSubmitting ? "opacity-70 cursor-not-allowed shadow-none" : "shadow-primary/30 hover:scale-[0.98]"
          )}
        >
          {isSubmitting ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>{includeAI ? 'AI 思考分析中...' : '正在發布問題...'}</span>
            </div>
          ) : (
            <>
              發布問題 <Send size={20} className="group-hover:translate-x-2 transition-transform" />
            </>
          )}
        </button>
      </form>
    </div>
  );
};
