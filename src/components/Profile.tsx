import React, { useState } from 'react';
import { Bell, Award, HelpCircle, MessageCircle, BarChart3, Settings, LifeBuoy, LogOut, Heart, ThumbsUp, Bookmark, ChevronRight, Edit2, Check, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { User, Question } from '../types';
import { supabase } from '../lib/supabase';

interface ProfileProps {
  user: User;
  questions: Question[];
  onLogout: () => void;
  bookmarkedIds?: string[];
  onQuestionClick?: (id: string) => void;
}

export const Profile: React.FC<ProfileProps> = ({ user, questions, onLogout, bookmarkedIds = [], onQuestionClick }) => {
  const [activeSubTab, setActiveSubTab] = React.useState('我的回答');
  const [myAnswers, setMyAnswers] = React.useState<any[]>([]);
  const [loadingAnswers, setLoadingAnswers] = React.useState(false);
  
  const savedQuestions = questions.filter(q => bookmarkedIds.includes(q.id));
  const myQuestions = questions.filter(q => q.author.id === user.id);
  
  React.useEffect(() => {
    if (activeSubTab === '我的回答') {
      fetchMyAnswers();
    }
  }, [activeSubTab, user.id]);

  const fetchMyAnswers = async () => {
    setLoadingAnswers(true);
    const { data, error } = await supabase
      .from('answers')
      .select(`
        id,
        content,
        created_at,
        votes,
        question:questions(id, title)
      `)
      .eq('author_id', user.id)
      .order('created_at', { ascending: false });

    if (data) {
      setMyAnswers(data);
    }
    setLoadingAnswers(false);
  };

  const stats = [
    { label: '提問數量', value: myQuestions.length.toString(), icon: HelpCircle, color: 'text-primary', bg: 'bg-white' },
    { label: '回答數量', value: myAnswers.length.toString(), icon: MessageCircle, color: 'text-white', bg: 'bg-primary' },
  ];

  return (
    <div className="pb-32 pt-12 space-y-12 max-w-lg mx-auto overflow-x-hidden bg-transparent">
      {/* Decorative Floating Elements */}
      <div className="fixed inset-0 pointer-events-none -z-5 opacity-10 overflow-hidden">
        <motion.div animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} transition={{ duration: 8, repeat: Infinity }} className="absolute top-20 left-10 text-6xl">🎓</motion.div>
        <motion.div animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }} transition={{ duration: 10, repeat: Infinity, delay: 1 }} className="absolute top-1/2 right-10 text-6xl">📖</motion.div>
        <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 7, repeat: Infinity, delay: 2 }} className="absolute bottom-40 left-20 text-4xl">🏅</motion.div>
      </div>
      
      {/* Header */}
      <header className="px-6 flex justify-between items-start">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 group"
        >
           <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold group-hover:rotate-12 transition-transform shadow-lg shadow-primary/20">📖</div>
           <h1 className="text-2xl font-logo font-extrabold text-on-surface tracking-tighter">有問必答</h1>
        </motion.div>
        
        <div className="flex gap-3">
          <button 
            onClick={onLogout}
            className="p-3 bg-white rounded-2xl shadow-xl shadow-black/[0.03] hover:scale-110 transition-transform text-red-400 hover:bg-red-50 transition-colors"
            title="登出"
          >
            <LogOut size={20} />
          </button>
          
          <button 
            onClick={() => {
              const event = new CustomEvent('navigate-to-tab', { detail: 'settings' });
              window.dispatchEvent(event);
            }}
            className="p-3 bg-white rounded-2xl shadow-xl shadow-black/[0.03] hover:scale-110 transition-transform text-gray-400 hover:text-primary transition-colors"
          >
            <Settings size={20} />
          </button>
          
          <button 
            onClick={() => {
              const event = new CustomEvent('navigate-to-tab', { detail: 'notifications' });
              window.dispatchEvent(event);
            }}
            className="p-3 bg-white rounded-2xl shadow-xl shadow-black/[0.03] hover:scale-110 transition-transform relative group"
          >
            <Bell size={20} className="text-gray-400 group-hover:text-primary transition-colors" />
            <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full animate-pulse" />
          </button>
        </div>
      </header>

      {/* Profile Info */}
      <section className="px-6">
        <div className="glass-card rounded-[3rem] p-10 ambient-shadow space-y-8 relative overflow-hidden">
          {/* Subtle reflection light */}
          <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
          
          <div className="flex flex-col gap-6 relative z-10">
            <div className="flex justify-between items-start">
              <motion.div 
                initial={{ scale: 0.8, rotate: -5 }}
                animate={{ scale: 1, rotate: 0 }}
                className="relative"
              >
                <div className="w-40 h-40 rounded-[3rem] bg-gradient-to-br from-[#ff9a9e] to-[#fecfef] p-1.5 shadow-2xl shadow-primary/20">
                  <div className="w-full h-full bg-white rounded-[2.75rem] overflow-hidden flex items-center justify-center">
                    <img src={user.avatar} alt="Profile" className="w-full h-full object-contain" />
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 p-4 bg-primary text-white rounded-2xl shadow-xl shadow-primary/30 border-4 border-white">
                  <Award size={20} className="animate-bounce" />
                </div>
              </motion.div>
            </div>

            <div className="space-y-4">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="space-y-1">
                  <div className="inline-block px-4 py-1.5 bg-primary text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-4 shadow-lg shadow-primary/20">
                    優秀貢獻者
                  </div>
                  <h2 className="text-5xl font-display font-black tracking-tighter leading-[1.1] text-on-surface">
                    {user.name}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {user.occupation && (
                    <p className="text-primary font-black text-[10px] uppercase tracking-widest bg-primary/5 px-4 py-2 rounded-xl border border-primary/10">
                      {user.occupation}
                    </p>
                  )}
                  {user.specialty && (
                    <span className="text-on-surface/70 font-black text-[10px] uppercase tracking-widest bg-white/50 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20">
                      {user.specialty}
                    </span>
                  )}
                </div>
                <p className="text-lg text-on-surface/60 leading-relaxed font-medium max-w-[90%] italic">
                  "{user.bio || '尚未填寫自我介紹。'}"
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="px-6 grid grid-cols-2 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={cn(
                "rounded-[2.5rem] p-8 flex flex-col justify-between aspect-square ambient-shadow relative overflow-hidden group",
                idx === 1 ? "bg-primary text-white" : "bg-white text-on-surface"
              )}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
              <div className="space-y-1 relative z-10">
                <div className={cn("p-3 rounded-2xl inline-block", idx === 1 ? "bg-white/10" : "bg-primary/5")}>
                  <Icon size={20} className={idx === 1 ? "text-white" : "text-primary"} />
                </div>
                <p className={cn("text-[10px] font-black uppercase tracking-widest opacity-60 pt-4", idx === 1 ? "text-white" : "text-gray-400")}>
                  {stat.label}
                </p>
              </div>
              <p className="text-5xl font-display font-black relative z-10">
                {stat.value}
              </p>
            </motion.div>
          );
        })}

        {/* Points Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="col-span-2 bg-on-surface text-white rounded-[2.5rem] p-8 ambient-shadow flex items-center justify-between group overflow-hidden relative"
        >
           <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-primary/20 to-transparent pointer-events-none" />
           <div className="flex items-center gap-6 relative z-10">
              <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-3xl shadow-xl">🎖</div>
              <div className="space-y-1">
                <p className="text-[10px] text-white/50 font-black uppercase tracking-widest">累積經驗值</p>
                <div className="flex items-baseline gap-3">
                   <p className="text-4xl font-display font-black tracking-tight">
                     {(user.stats?.points || 0).toLocaleString()}
                   </p>
                   <span className="text-primary font-black animate-pulse">▲</span>
                </div>
              </div>
           </div>
           <button 
             onClick={() => {
                const event = new CustomEvent('navigate-to-tab', { detail: 'leaderboard' });
                window.dispatchEvent(event);
             }}
             className="relative z-10 w-12 h-12 bg-white/10 hover:bg-white text-white hover:text-on-surface rounded-2xl flex items-center justify-center transition-all group-hover:rotate-12"
           >
              <BarChart3 size={20} />
           </button>
        </motion.div>
      </section>

      {/* Tabs Section */}
      <section className="space-y-10">
        <div className="px-6">
           <div className="flex justify-between bg-gray-50 p-2 rounded-3xl">
              {['我的回答', '我的提問', '收藏見解'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveSubTab(tab)}
                  className={cn(
                    "flex-1 py-4 text-xs font-black transition-all relative rounded-2xl uppercase tracking-widest",
                    activeSubTab === tab ? "bg-white text-on-surface shadow-md" : "text-gray-400 hover:text-gray-600"
                  )}
                >
                  {tab === '我的回答' ? '我的回答' : tab === '我的提問' ? '我的提問' : '我的收藏'}
                </button>
              ))}
           </div>
        </div>

        {/* Tab Content List */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeSubTab}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="px-6 space-y-12"
          >
            {activeSubTab === '我的回答' && (
                <div className="space-y-10">
                    {myAnswers.length > 0 ? (
                      myAnswers.map((item, idx) => (
                        <motion.div 
                          key={item.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          onClick={() => onQuestionClick?.(item.question.id)}
                          className="space-y-6 relative pl-8 border-l-4 border-primary/10 group cursor-pointer"
                        >
                            <div className="absolute top-0 -left-[10px] w-4 h-4 bg-white border-4 border-primary rounded-full group-hover:scale-150 transition-transform" />
                            <div className="space-y-2">
                              <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{new Date(item.created_at).toLocaleDateString()}</span>
                              <h4 className="text-xl font-display font-black leading-tight group-hover:text-primary transition-colors pr-4">
                                回答：{item.question?.title || '未知的問題'}
                              </h4>
                            </div>
                            <p className="text-sm text-on-surface/50 leading-relaxed font-medium line-clamp-2 italic">「{item.content}」</p>
                            <div className="flex gap-4 pt-2">
                                <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-xl text-[10px] font-black text-gray-400">
                                  <ThumbsUp size={12} className="text-primary" /> {item.votes} 個贊同
                                </div>
                            </div>
                        </motion.div>
                      ))
                    ) : (
                      <div className="py-20 text-center space-y-6 opacity-40">
                        <div className="text-6xl mb-4 grayscale">💬</div>
                        <p className="text-base font-display font-bold text-gray-400 uppercase tracking-widest px-10">目前尚未留下任何回答</p>
                      </div>
                    )}
                </div>
            )}
            {activeSubTab === '我的提問' && (
                <div className="grid grid-cols-1 gap-6">
                    {myQuestions.length > 0 ? (
                        myQuestions.map((q, idx) => (
                            <motion.div
                                key={q.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                onClick={() => onQuestionClick?.(q.id)}
                                className="bg-white rounded-[2.5rem] p-8 ambient-shadow group cursor-pointer border border-transparent hover:border-primary/10 transition-all"
                            >
                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-[9px] font-black text-primary bg-primary/5 px-4 py-1.5 rounded-full uppercase tracking-widest">{q.category}</span>
                                    <span className="text-[9px] text-gray-300 font-bold uppercase">{q.timestamp}</span>
                                </div>
                                <h5 className="text-xl font-display font-black leading-tight group-hover:text-primary transition-colors line-clamp-2 pr-4">{q.title}</h5>
                                <div className="mt-8 pt-6 border-t border-gray-50 flex items-center justify-between">
                                  <div className="flex items-center gap-6">
                                    <span className="flex items-center gap-1.5 text-[10px] font-black text-gray-400"><ThumbsUp size={12} /> {q.votes} 個投票</span>
                                    <span className="flex items-center gap-1.5 text-[10px] font-black text-gray-400"><MessageCircle size={12} /> {q.comments} 則回答</span>
                                  </div>
                                  <ChevronRight size={18} className="text-gray-200 group-hover:text-primary transition-all group-hover:translate-x-1" />
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <div className="py-20 text-center space-y-6 opacity-40">
                            <div className="text-6xl mb-4 grayscale">❓</div>
                            <p className="text-base font-display font-bold text-gray-400 uppercase tracking-widest">目前尚未發布過任何提問</p>
                            <button className="text-primary font-black px-8 py-4 bg-primary/5 rounded-2xl hover:bg-primary/10 transition-colors uppercase tracking-widest text-[10px]">立即提問</button>
                        </div>
                    )}
                </div>
            )}

            {activeSubTab === '收藏見解' && (
                <div className="space-y-6">
                    {savedQuestions.length > 0 ? (
                        savedQuestions.map((q, idx) => (
                            <motion.div
                                key={q.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                onClick={() => onQuestionClick?.(q.id)}
                                className="bg-white rounded-[2.5rem] p-8 ambient-shadow group cursor-pointer border border-transparent hover:border-primary/10 transition-all flex justify-between items-center"
                            >
                                <div className="space-y-4 flex-1 pr-4">
                                    <div className="flex items-center gap-3">
                                        <span className="text-[9px] font-black text-[#6b46c1] bg-[#6b46c1]/5 px-3 py-1 rounded-full uppercase tracking-widest">{q.category}</span>
                                        <div className="w-1 h-1 bg-gray-200 rounded-full" />
                                        <span className="text-[9px] text-gray-400 font-bold uppercase tracking-tighter">收藏於 {q.timestamp}</span>
                                    </div>
                                    <h5 className="text-xl font-display font-black leading-tight group-hover:text-primary transition-colors line-clamp-1">{q.title}</h5>
                                    <div className="flex items-center gap-6 pt-2">
                                        <span className="flex items-center gap-1.5 text-[10px] font-black text-gray-300"><ThumbsUp size={12} /> {q.votes} 個投票</span>
                                        <span className="flex items-center gap-1.5 text-[10px] font-black text-gray-300"><MessageCircle size={12} /> {q.comments} 則回答</span>
                                    </div>
                                </div>
                                <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-300 group-hover:bg-primary group-hover:text-white transition-all transform group-hover:translate-x-1">
                                  <ChevronRight size={20} />
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <div className="py-20 text-center space-y-6 opacity-40">
                            <div className="text-6xl mb-4 grayscale">🔖</div>
                            <p className="text-base font-display font-bold text-gray-400 uppercase tracking-widest px-10">目前尚未收藏任何見解，快去瀏覽問題吧！</p>
                            <button 
                                onClick={() => {
                                    const event = new CustomEvent('navigate-to-tab', { detail: 'questions' });
                                    window.dispatchEvent(event);
                                }}
                                className="text-primary font-black px-8 py-4 bg-primary/5 rounded-2xl hover:bg-primary/10 transition-colors uppercase tracking-widest text-[10px]"
                            >
                                前往瀏覽
                            </button>
                        </div>
                    )}
                </div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
};
