import React, { useState } from 'react';
import { Search, SlidersHorizontal, ChevronRight, TrendingUp, ThumbsUp, Bookmark } from 'lucide-react';
import { CATEGORIES } from '../mockData';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { Category, Question } from '../types';

interface QuestionListProps {
  questions: Question[];
  onQuestionClick: (id: string) => void;
  bookmarkedIds: string[];
  onBookmark: (id: string, e: React.MouseEvent) => void;
  onNotificationClick: () => void;
  unreadCount?: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const QuestionList: React.FC<QuestionListProps> = ({ 
  questions, onQuestionClick, bookmarkedIds, onBookmark, onNotificationClick, unreadCount = 0,
  searchQuery, setSearchQuery
}) => {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');

  const filteredQuestions = questions.filter(q => {
    const matchesCategory = selectedCategory === 'all' || q.category === selectedCategory;
    const matchesSearch = q.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          q.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).slice(0, 3);

  const handleCategoryChange = (category: Category | 'all') => {
    setSelectedCategory(category);
    setSearchQuery('');
  };

  return (
    <div id="questions-page" className="pb-32 px-6 pt-12 space-y-12 max-w-lg mx-auto overflow-x-hidden">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <motion.div 
          animate={{ x: [0, 40, 0], y: [0, 40, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 -left-40 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" 
        />
      </div>

      {/* Header */}
      <header className="flex justify-between items-center">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 group"
        >
           <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold group-hover:rotate-12 transition-transform shadow-lg shadow-primary/20">📖</div>
           <h1 className="text-2xl font-logo font-extrabold text-on-surface tracking-tighter">有問必答</h1>
        </motion.div>
      </header>

      {/* Page Title & Search */}
      <section className="space-y-8">
        <div className="space-y-1">
          <h2 className="text-4xl font-display font-extrabold tracking-tight">瀏覽探索</h2>
          <p className="text-[10px] text-primary font-bold uppercase tracking-[0.3em]">Discover Knowledge</p>
        </div>

        <div className="flex gap-4">
            <div className="relative flex-1 group">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
                <input 
                    type="text" 
                    placeholder="搜尋任何知識領域..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white border-2 border-transparent rounded-[2rem] py-5 pl-14 pr-6 text-base font-medium focus:border-primary/10 focus:ring-4 focus:ring-primary/5 transition-all placeholder:text-gray-400 font-body shadow-xl shadow-black/[0.02]"
                />
            </div>
            <button className="p-5 bg-white border-2 border-transparent rounded-3xl text-on-surface hover:border-primary/10 hover:shadow-lg hover:shadow-primary/5 transition-all group">
                <SlidersHorizontal size={22} className="text-gray-400 group-hover:text-primary transition-colors" />
            </button>
        </div>
      </section>

      {/* Category Pills */}
      <section className="flex gap-4 overflow-x-auto no-scrollbar -mx-6 px-6 pb-4">
         <button 
           onClick={() => handleCategoryChange('all')}
           className={cn(
             "whitespace-nowrap px-8 py-4 rounded-2xl font-display font-black text-xs transition-all uppercase tracking-widest border-2",
             selectedCategory === 'all' ? "bg-primary border-primary text-white shadow-xl shadow-primary/20" : "bg-white border-gray-50 text-gray-400 hover:border-primary/20 hover:text-primary"
           )}
         >
           全部
         </button>
         {CATEGORIES.map((cat) => (
            <button 
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={cn(
                    "whitespace-nowrap px-8 py-4 rounded-2xl font-display font-black text-xs transition-all flex items-center gap-3 uppercase tracking-widest border-2",
                    selectedCategory === cat.id ? "bg-primary border-primary text-white shadow-xl shadow-primary/20" : "bg-white border-gray-50 text-gray-400 hover:border-primary/20 hover:text-primary"
                )}
            >
                <span className="text-lg">{cat.icon}</span>
                <span>{cat.label}</span>
            </button>
         ))}
      </section>

      {/* Trending Header */}
      <div className="flex items-center gap-3 text-primary animate-pulse px-1">
          <TrendingUp size={18} />
          <span className="text-[11px] font-black uppercase tracking-[0.25em]">{selectedCategory === 'all' ? '熱門趨勢' : CATEGORIES.find(c => c.id === selectedCategory)?.label + ' 專區'}</span>
      </div>

      {/* Questions List */}
      <section className="space-y-8">
        {filteredQuestions.length > 0 ? (
          filteredQuestions.map((q, idx) => (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -5 }}
              key={q.id}
              onClick={() => onQuestionClick(q.id)}
              className="glass-card rounded-[2.5rem] p-10 ambient-shadow group transition-all cursor-pointer relative overflow-hidden border border-transparent hover:border-primary/10"
            >
                <div className="absolute top-0 right-0 w-2 h-full bg-primary/0 group-hover:bg-primary/5 transition-all" />
                
                <div className="space-y-6">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                              <img src={q.author.avatar} alt={q.author.name} className="w-8 h-8 rounded-xl bg-gray-50 shadow-sm" />
                              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-primary rounded-full border-2 border-white" />
                            </div>
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{q.author.name}</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <button 
                                onClick={(e) => onBookmark(q.id, e)}
                                className={cn(
                                    "p-2 rounded-xl transition-all",
                                    bookmarkedIds.includes(q.id) ? "text-primary bg-primary/10" : "text-gray-300 hover:text-primary hover:bg-primary/10"
                                )}
                            >
                                <Bookmark size={18} fill={bookmarkedIds.includes(q.id) ? "currentColor" : "none"} />
                            </button>
                            <span className="text-[9px] text-gray-400 font-black uppercase tracking-tighter">{q.timestamp}</span>
                        </div>
                    </div>

                    <h3 className="text-2xl font-display font-extrabold leading-tight group-hover:text-primary transition-colors pr-4">
                        {q.title}
                    </h3>
                    
                    <p className="text-sm text-on-surface/50 leading-relaxed font-body line-clamp-2 pr-6 border-l-4 border-gray-50 pl-4">
                        {q.description}
                    </p>

                    <div className="flex items-center justify-between pt-8 border-t border-gray-50">
                        <div className="flex items-center gap-8">
                            <div className="flex flex-col items-center gap-1">
                              <span className="text-lg font-display font-black text-primary/80">{q.votes}</span>
                              <span className="text-[8px] font-black uppercase tracking-widest text-gray-400">Votes</span>
                            </div>
                            <div className="flex flex-col items-center gap-1">
                              <span className="text-lg font-display font-black text-[#50c878]">{q.comments}</span>
                              <span className="text-[8px] font-black uppercase tracking-widest text-gray-400">Replies</span>
                            </div>
                            <div className="flex flex-col items-center gap-1">
                              <span className="text-lg font-display font-black text-[#ff9000]">{q.views || 0}</span>
                              <span className="text-[8px] font-black uppercase tracking-widest text-gray-400">Views</span>
                            </div>
                        </div>
                        <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-300 group-hover:bg-primary group-hover:text-white transition-all transform group-hover:translate-x-1">
                          <ChevronRight size={20} />
                        </div>
                    </div>
                </div>
            </motion.div>
          ))
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-32 text-center"
          >
            <div className="text-6xl mb-6 grayscale opacity-20">🔍</div>
            <p className="text-lg font-display font-bold text-gray-400">找不到相關的問題...</p>
            <p className="text-xs text-gray-300 mt-1 uppercase font-bold tracking-widest">請嘗試換一個關鍵字</p>
          </motion.div>
        )}
      </section>
    </div>
  );
};
