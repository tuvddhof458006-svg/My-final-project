import React from 'react';
import { Search } from 'lucide-react';
import { CATEGORIES, MOCK_USERS } from '../mockData';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { Question } from '../types';

export const Home: React.FC<{ 
  questions: Question[];
  onQuestionClick: (id: string) => void;
  onUserClick: (id: string) => void;
  onNotificationClick: () => void;
  unreadCount?: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}> = ({ questions, onQuestionClick, onUserClick, onNotificationClick, unreadCount = 0, searchQuery, setSearchQuery }) => {
  const handleSearchClick = (tag: string) => {
    setSearchQuery(tag);
    const event = new CustomEvent('navigate-to-tab', { detail: 'questions' });
    window.dispatchEvent(event);
  };

  return (
    <div id="home-page" className="pb-32 px-6 pt-12 space-y-12 max-w-lg mx-auto">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <motion.div 
          animate={{ 
            x: [0, 20, 0], 
            y: [0, -20, 0],
            rotate: [0, 10, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute -top-20 -left-20 w-64 h-64 bg-primary/5 rounded-[4rem] blur-3xl opacity-50" 
        />
        <motion.div 
          animate={{ 
            x: [0, -30, 0], 
            y: [0, 30, 0],
            rotate: [0, -15, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/3 -right-20 w-80 h-80 bg-secondary/10 rounded-full blur-3xl opacity-40" 
        />
      </div>

      {/* Header */}
      <header className="flex justify-between items-start">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 group"
        >
           <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold group-hover:rotate-12 transition-transform shadow-lg shadow-primary/20">📖</div>
           <h1 className="text-2xl font-logo font-extrabold text-on-surface tracking-tighter">有問必答</h1>
        </motion.div>
      </header>

      {/* Hero Section */}
      <section className="space-y-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <div className="flex items-center gap-2">
            <div className="h-[2px] w-8 bg-primary rounded-full" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Discover Wisdom</span>
          </div>
          <h2 className="text-5xl font-display font-extrabold tracking-tight leading-[1.1]">
            開啟您的<br />
            <span className="text-primary italic relative">
              知性之旅。
              <motion.svg 
                className="absolute -bottom-2 left-0 w-full" 
                height="12" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none"
              >
                <motion.path 
                  d="M1 10C50 2 150 2 199 10" 
                  stroke="currentColor" 
                  strokeWidth="4" 
                  strokeLinecap="round" 
                  strokeOpacity="0.2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </motion.svg>
            </span>
          </h2>
        </motion.div>

        {/* Search Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative group"
        >
          <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
            <Search size={20} className="text-gray-400 group-focus-within:text-primary transition-colors" />
          </div>
          <input
            type="text"
            placeholder="搜尋定理、語言或概念..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                const event = new CustomEvent('navigate-to-tab', { detail: 'questions' });
                window.dispatchEvent(event);
              }
            }}
            className="w-full bg-white/80 backdrop-blur-sm border-2 border-transparent rounded-3xl py-6 pl-14 pr-6 text-base font-medium focus:border-primary/20 focus:ring-4 focus:ring-primary/5 transition-all placeholder:text-gray-400 font-body shadow-xl shadow-black/[0.02]"
          />
        </motion.div>

        {/* Popular Searches */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-2 text-xs"
        >
          <span className="text-gray-400 py-1.5 px-1 font-bold uppercase tracking-wider text-[9px]">熱門搜尋:</span>
          {['量子力學', '傅立葉變換', 'Python 數據分析'].map((tag) => (
            <button 
              key={tag} 
              onClick={() => handleSearchClick(tag)}
              className="bg-white px-5 py-2 rounded-full font-bold text-gray-500 hover:text-primary border border-gray-100 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all text-[11px]"
            >
              # {tag}
            </button>
          ))}
        </motion.div>
      </section>

      {/* Categories */}
      <section className="grid grid-cols-3 gap-4">
        {CATEGORIES.slice(0, 3).map((category, idx) => (
          <motion.button
            key={category.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + idx * 0.1 }}
            className={cn(
              "relative flex flex-col items-center justify-center p-6 rounded-[2rem] transition-all hover:-translate-y-2 group overflow-hidden",
              idx === 0 ? "bg-primary text-white shadow-xl shadow-primary/20" :
              idx === 1 ? "bg-white text-on-surface shadow-lg shadow-black/[0.03]" :
              "bg-secondary text-white shadow-xl shadow-secondary/20"
            )}
          >
            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:scale-150 transition-transform duration-500">
                <span className="text-4xl font-display font-black">{idx + 1}</span>
            </div>
            <span className="text-3xl mb-2 group-hover:scale-110 transition-transform">{category.icon}</span>
            <span className="text-[11px] font-black font-display uppercase tracking-widest">{category.label}</span>
          </motion.button>
        ))}
      </section>

      {/* Popular Questions */}
      <section className="space-y-8">
        <div className="flex justify-between items-end px-1">
          <div className="space-y-1">
            <h3 className="text-2xl font-display font-extrabold tracking-tight">精選知識</h3>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Featured Insights</p>
          </div>
          <button className="text-xs font-bold text-primary px-4 py-2 bg-primary/5 rounded-full hover:bg-primary/10 transition-colors">所有問題</button>
        </div>

        <div className="space-y-6">
          {questions.slice(0, 5).map((q, qidx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: qidx * 0.1 }}
              key={q.id}
              onClick={() => onQuestionClick(q.id)}
              className="bg-white rounded-[2.5rem] p-8 ambient-shadow hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer group border border-transparent hover:border-primary/10"
            >
              <div className="flex justify-between items-center mb-6">
                  <div className={cn(
                      "px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.15em] shadow-sm",
                      q.category === 'math' ? "bg-cyan-50 text-cyan-600 border border-cyan-100" : 
                      q.category === 'science' ? "bg-blue-50 text-blue-600 border border-blue-100" :
                      "bg-purple-50 text-purple-600 border border-purple-100"
                  )}>
                      {CATEGORIES.find(c => c.id === q.category)?.label}
                  </div>
                  <div className="flex items-center gap-1.5 opacity-50">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">{q.timestamp}提問</span>
                  </div>
              </div>
              <h4 className="text-xl font-display font-extrabold leading-tight group-hover:text-primary transition-colors line-clamp-2">
                {q.title}
              </h4>
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-50">
                <div 
                  className="flex items-center gap-3 cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    onUserClick(q.author.id);
                  }}
                >
                  <div className="relative">
                    <img src={q.author.avatar} alt={q.author.name} className="w-10 h-10 rounded-2xl bg-gray-100 shadow-sm" />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary rounded-full border-2 border-white flex items-center justify-center text-[8px] text-white font-bold">✓</div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-gray-900">{q.author.name}</span>
                    <span className="text-[9px] text-gray-400 font-bold uppercase">{q.author.role}</span>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="flex flex-col items-center">
                    <span className="text-sm font-display font-black text-on-surface">{q.comments}</span>
                    <span className="text-[8px] text-gray-400 font-bold uppercase">REPLIES</span>
                  </div>
                  <div className="h-4 w-[1px] bg-gray-100" />
                  <div className="flex flex-col items-center">
                    <span className="text-sm font-display font-black text-on-surface">{q.views}</span>
                    <span className="text-[8px] text-gray-400 font-bold uppercase">VIEWS</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Weekly Leaderboard */}
      <section className="space-y-8">
        <div className="flex items-center justify-between px-1">
           <div className="space-y-1">
             <h3 className="text-2xl font-display font-extrabold tracking-tight">榮譽榜單</h3>
             <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Elite Contributors</p>
           </div>
           <button 
             onClick={() => {
                const event = new CustomEvent('navigate-to-tab', { detail: 'leaderboard' });
                window.dispatchEvent(event);
             }}
             className="text-xs font-bold text-on-surface/50 hover:text-primary transition-colors flex items-center gap-2 group"
           >
              完整清單 <span className="group-hover:translate-x-1 transition-transform">→</span>
           </button>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar -mx-6 px-6">
          {[
            { id: '2', name: 'Elena K.', pts: '18,900', color: 'from-[#ff9a9e] to-[#fecfef]' },
            { id: '1', name: 'Julian V.', pts: '12,450', color: 'from-[#a18cd1] to-[#fbc2eb]' },
            { id: '5', name: 'Leo Chen', pts: '11,200', color: 'from-[#84fab0] to-[#8fd3f4]' },
          ].map((user, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8, x: 20 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => onUserClick(user.id)}
              className="min-w-[180px] bg-white rounded-[2.5rem] p-8 ambient-shadow flex flex-col items-center gap-5 border-2 border-transparent hover:border-primary/20 transition-all cursor-pointer group"
            >
              <div className="relative">
                <div className={cn("w-20 h-20 rounded-[1.75rem] overflow-hidden shadow-2xl shadow-black/5 bg-gradient-to-br p-1", user.color)}>
                  <div className="w-full h-full bg-white rounded-[1.5rem] overflow-hidden">
                    <img src={Object.values(MOCK_USERS).find(u => u.id === user.id)?.avatar} alt="Rank" className="w-full h-full object-contain" />
                  </div>
                </div>
                <div className={cn(
                  "absolute -top-2 -right-2 w-10 h-10 rounded-2xl flex items-center justify-center text-white font-black text-xs border-4 border-white shadow-lg",
                  idx === 0 ? "bg-[#ffcf2d] rotate-12" : idx === 1 ? "bg-gray-300 -rotate-12" : "bg-[#ff9c50] rotate-3"
                )}>
                  #{idx + 1}
                </div>
              </div>
              <div className="text-center space-y-1">
                <p className="font-display font-black text-base group-hover:text-primary transition-colors tracking-tight">{user.name}</p>
                <div className="inline-block px-3 py-1 bg-gray-50 rounded-full">
                  <p className="text-[10px] text-primary font-black uppercase tracking-widest">{user.pts} PTS</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Online Tutors */}
      <section className="bg-primary rounded-[3rem] p-10 space-y-10 relative overflow-hidden text-white shadow-2xl shadow-primary/30">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-20 -right-20 w-64 h-64 border-2 border-white/10 rounded-full flex items-center justify-center"
        >
          <div className="w-48 h-48 border border-white/5 rounded-full" />
        </motion.div>

        <div className="relative z-10 space-y-2">
          <h3 className="text-3xl font-display font-black tracking-tighter">在線導師。</h3>
          <p className="text-white/60 text-xs font-bold uppercase tracking-widest">Active Experts Right Now</p>
        </div>

        <div className="relative z-10 space-y-6">
          {[MOCK_USERS.marcus_t, MOCK_USERS.sofia_m, MOCK_USERS.leo_c].map((user, idx) => (
            <motion.div 
              key={user.id} 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center gap-5 group cursor-pointer"
              onClick={() => onUserClick(user.id)}
            >
              <div className="relative">
                <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md border border-white/20 group-hover:scale-110 transition-transform" />
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#71f6d9] border-4 border-primary rounded-full" />
              </div>
              <div className="space-y-0.5">
                <p className="font-display font-black text-lg group-hover:text-[#71f6d9] transition-colors">{user.name}</p>
                <div className="flex items-center gap-3">
                    <p className="text-xs text-white/50 font-bold uppercase tracking-wider">{user.role}</p>
                    <div className="w-1 h-1 bg-white/30 rounded-full" />
                    <p className="text-[10px] text-[#71f6d9] font-black uppercase tracking-tighter">Ans: {user.stats?.answersProvided}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <button className="relative z-10 w-full bg-white text-primary font-display font-black py-6 rounded-3xl hover:scale-[0.98] active:scale-[0.95] transition-all flex items-center justify-center gap-3 shadow-xl group">
          查看所有專家 
          <motion.span 
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-xl"
          >
            →
          </motion.span>
        </button>
      </section>
    </div>
  );
};
