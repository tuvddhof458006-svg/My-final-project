import React from 'react';
import { ArrowLeft, Bell, Award, MessageCircle, HelpCircle, ThumbsUp, ChevronRight } from 'lucide-react';
import { User, Question } from '../types';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface UserDetailProps {
  user: User;
  questions: Question[];
  onBack: () => void;
  onQuestionClick: (id: string) => void;
}

export const UserDetail: React.FC<UserDetailProps> = ({ user, questions, onBack, onQuestionClick }) => {
  const userQuestions = questions.filter(q => q.author.id === user.id);
  
  return (
    <div className="pb-32 min-h-screen bg-surface">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md px-6 py-4 flex justify-between items-center border-b border-gray-50">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={20} />
        </button>
        <span className="font-display font-extrabold text-sm">專家個人資料</span>
        <button className="p-2 bg-white rounded-full ambient-shadow">
          <Bell size={20} className="text-gray-600" />
        </button>
      </header>

      <main className="px-6 pt-12 space-y-12 max-w-lg mx-auto">
        {/* Profile Card */}
        <section className="flex justify-between items-start gap-4">
          <div className="space-y-4 flex-1">
            <div className="inline-flex items-center gap-2 bg-[#71f6d9]/20 text-[#008080] px-3 py-1.5 rounded-full text-[10px] font-bold">
              <Award size={14} /> {user.role.includes('專家') ? '認證專家' : '受邀導師'}
            </div>
            <h2 className="text-4xl font-display font-extrabold tracking-tight leading-tight">{user.name}</h2>
            <p className="text-on-surface/60 leading-relaxed font-body text-sm">
              {user.bio || '這位專家致力於提供高品質的學術見解，幫助學員在專業領域取得突破性進展。'}
            </p>
          </div>
          <div className="w-32 h-32 rounded-[2.5rem] bg-surface-container-low overflow-hidden p-1 ambient-shadow shrink-0">
            <img src={user.avatar} alt={user.name} className="w-full h-full object-contain" />
          </div>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-2 gap-4">
            <div className="bg-primary p-6 rounded-radius-xl text-white ambient-shadow space-y-4">
                <MessageCircle size={24} />
                <div>
                    <p className="text-7xl font-display font-bold leading-none">{user.stats?.answersProvided || 0}</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest mt-2 opacity-80">回答數量</p>
                </div>
            </div>
            <div className="bg-white p-6 rounded-radius-xl ambient-shadow space-y-4">
                <HelpCircle size={24} className="text-primary" />
                <div>
                    <p className="text-7xl font-display font-bold leading-none text-primary">{user.stats?.questionsAsked || 0}</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest mt-2 text-gray-400">提問數量</p>
                </div>
            </div>
        </section>

        {/* Points Card */}
        <div className="bg-white rounded-radius-xl p-8 ambient-shadow flex items-center justify-between">
           <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-[#f3f0ff] rounded-2xl flex items-center justify-center text-[#6b46c1] text-2xl">🎖</div>
              <div className="space-y-0.5">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">累積積分</p>
                <div className="flex items-baseline gap-2">
                   <p className="text-3xl font-display font-extrabold">{user.stats?.points.toLocaleString() || '0'}</p>
                   <span className="text-primary">📊</span>
                </div>
              </div>
           </div>
           <button className="flex flex-col items-center group">
              <span className="text-primary text-sm group-hover:underline">查看排名</span>
              <span className="text-[10px] text-gray-300">───</span>
           </button>
        </div>

        {/* Expert Answers Header */}
        <div className="flex items-center gap-4">
             <h3 className="text-2xl font-display font-extrabold whitespace-nowrap">最近參與的問題</h3>
             <div className="h-[1px] bg-gray-100 w-full" />
        </div>

        {/* Questions List */}
        <div className="space-y-6">
          {userQuestions.length > 0 ? (
            userQuestions.map((q) => (
              <motion.div
                key={q.id}
                onClick={() => onQuestionClick(q.id)}
                className="bg-white rounded-2xl p-6 ambient-shadow group cursor-pointer hover:border-primary/20 border border-transparent transition-all"
              >
                  <div className="flex justify-between items-start mb-4">
                      <span className="text-[10px] font-bold text-primary bg-primary/5 px-2 py-0.5 rounded-full lowercase tracking-tight">#{q.category}</span>
                      <span className="text-[10px] text-gray-400">{q.timestamp}</span>
                  </div>
                  <h4 className="text-lg font-display font-bold leading-snug group-hover:text-primary transition-colors mb-3 line-clamp-2">
                    {q.title}
                  </h4>
                  <div className="flex items-center gap-6 text-gray-400 text-[10px] font-bold">
                    <span className="flex items-center gap-1.5"><ThumbsUp size={12} /> {q.votes}</span>
                    <span className="flex items-center gap-1.5">💬 {q.comments}</span>
                  </div>
              </motion.div>
            ))
          ) : (
            <div className="py-20 text-center text-gray-400 italic text-sm">這位專家最近專注於閉門研究中...</div>
          )}
        </div>
      </main>
    </div>
  );
};
