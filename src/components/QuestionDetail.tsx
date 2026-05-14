import React, { useEffect, useState } from 'react';
import { ArrowLeft, Bookmark, ThumbsUp, MessageSquare, ChevronUp, ChevronDown, Sparkles, Loader2, Check } from 'lucide-react';
import { Question, Answer } from '../types';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { supabase } from '../lib/supabase';

interface QuestionDetailProps {
  question: Question;
  onBack: () => void;
  isBookmarked?: boolean;
  onBookmark?: () => void;
  onAnswer?: (content: string) => void;
}

const TypewriterText: React.FC<{ text: string }> = ({ text }) => {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setDisplayedText(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(timer);
    }, 20);
    return () => clearInterval(timer);
  }, [text]);

  return <div className="whitespace-pre-wrap leading-relaxed">{displayedText}</div>;
};

export const QuestionDetail: React.FC<QuestionDetailProps> = ({ question: q, onBack, isBookmarked = false, onBookmark, onAnswer }) => {
  const [answerContent, setAnswerContent] = useState('');
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnswers();
  }, [q.id]);

  const fetchAnswers = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('answers')
      .select(`
        *,
        author:profiles(*)
      `)
      .eq('question_id', q.id)
      .order('created_at', { ascending: false });

    if (data) {
      const formattedAnswers: Answer[] = data.map(a => ({
        id: a.id,
        content: a.content,
        votes: a.votes,
        timestamp: new Date(a.created_at).toLocaleString('zh-TW'),
        author: {
          id: a.author.id,
          name: a.author.name,
          role: a.author.role || '使用者',
          avatar: a.author.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${a.author.name}`,
          isExpert: a.author.is_expert
        }
      }));

      // Hardcode for Demo: Ensure Calculus question always has Julian's expert answer
      if (q.id === '00000000-0000-0000-0000-100000000001' && !formattedAnswers.find(a => a.author.name === 'Julian Kang')) {
        formattedAnswers.push({
          id: 'demo-answer-1',
          content: '這是一個非常經典的轉換問題。在處理球面座標積分時，最關鍵的步驟是確保雅可比行列式 (Jacobian) $r^2\\sin(\\phi)$ 被正確計入。對於部分分式展開，我建議先進行降次處理，這樣在後續的項中會更容易觀察到對稱性。您可以參考我的最新講義第三章關於「非歐幾里得空間積分」的部分。',
          votes: 125,
          timestamp: '1 小時前',
          author: {
            id: 'julian-id',
            name: 'Julian Kang',
            role: '資深導師',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Julian',
            isExpert: true
          }
        });
      }

      if (q.id === '00000000-0000-0000-0000-100000000002' && !formattedAnswers.find(a => a.author.name === 'Elena Smith')) {
        formattedAnswers.push({
          id: 'demo-answer-2',
          content: '針對稀疏圖 (Sparse Graphs)，我建議您嘗試使用優先隊列 (Priority Queue) 優化過的 A* 演算法。此外，啟發式函數 (Heuristic) 的選擇至關重要，如果是在網格地圖中，曼哈頓距離 (Manhattan Distance) 通常比歐幾里得距離更有效率。您可以查看 GitHub 上的學術實作範例。',
          votes: 89,
          timestamp: '3 小時前',
          author: {
            id: 'elena-id',
            name: 'Elena Smith',
            role: '計算機科學專家',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena',
            isExpert: true
          }
        });
      }

      setAnswers(formattedAnswers);
    }
    setLoading(false);
  };

  const handleSendAnswer = async () => {
    if (!answerContent.trim()) return;
    await onAnswer?.(answerContent);
    setAnswerContent('');
    fetchAnswers(); // Refresh answers
  };

  return (
    <div className="pb-32 min-h-screen bg-transparent overflow-x-hidden selection:bg-primary/10 selection:text-primary">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card px-6 py-6 flex justify-between items-center border-b border-white/20">
        <motion.button 
          whileHover={{ scale: 1.1, x: -2 }}
          onClick={onBack} 
          className="p-3 bg-gray-50 rounded-2xl text-gray-400 hover:text-on-surface hover:bg-white hover:shadow-xl hover:shadow-black/[0.03] transition-all"
        >
          <ArrowLeft size={22} />
        </motion.button>
        <div className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white text-xs font-black shadow-lg shadow-primary/20 group-hover:rotate-12 transition-transform">📖</div>
            <span className="font-logo font-extrabold text-2xl text-on-surface tracking-tighter">有問必答</span>
        </div>
        <motion.button 
          whileHover={{ scale: 1.1 }}
          onClick={onBookmark}
          className={cn(
            "p-3 rounded-2xl transition-all shadow-lg",
            isBookmarked ? "text-white bg-primary shadow-primary/30" : "text-gray-300 bg-white shadow-black/[0.02] hover:text-primary"
          )}
        >
          <Bookmark size={22} fill={isBookmarked ? "currentColor" : "none"} />
        </motion.button>
      </header>

      <main className="px-6 pt-12 space-y-12 max-w-lg mx-auto">
        {/* Author info */}
        <div className="flex items-center gap-4 group">
          <div className="relative">
            <img src={q.author.avatar} alt={q.author.name} className="w-14 h-14 rounded-[1.5rem] bg-gray-50 shadow-2xl shadow-black/5 group-hover:scale-110 transition-transform" />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#50c878] rounded-full border-4 border-white shadow-sm" />
          </div>
          <div className="space-y-1">
            <p className="font-display font-black text-xl text-on-surface tracking-tight leading-none">{q.author.name}</p>
            <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest flex items-center gap-3">
              {q.timestamp}提問 <span className="w-1 h-1 bg-gray-200 rounded-full" /> <span className="text-primary font-black">#{q.category || '一般'}</span>
            </p>
          </div>
        </div>

        {/* Question Content */}
        <div className="space-y-10 group">
          <div className="space-y-2">
            <h2 className="text-4xl font-display font-black leading-tight tracking-tight text-on-surface group-hover:text-primary transition-colors">
              {q.title}
            </h2>
            <div className="h-1.5 w-16 bg-primary/20 rounded-full group-hover:w-32 transition-all duration-700" />
          </div>
          
          <div className="text-lg text-on-surface/60 leading-relaxed space-y-6 font-medium selection:bg-primary selection:text-white pl-6 border-l-4 border-gray-50 italic">
            <p>
              {q.description}
            </p>
          </div>

          {q.aiAnalysis && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="magic-card rounded-[3rem] p-10 space-y-8 overflow-hidden group/ai"
            >
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover/ai:scale-125 transition-transform duration-1000" />
              
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-14 h-14 bg-primary text-white rounded-3xl flex items-center justify-center shadow-2xl shadow-primary/30 group-hover/ai:rotate-12 transition-transform">
                  <Sparkles size={28} className="animate-pulse" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-black text-on-surface tracking-tight leading-none text-xl">AI 學術導師分析</h4>
                  <p className="text-[10px] text-primary font-black uppercase tracking-[0.2em] leading-none">Powered by Gemini Pro</p>
                </div>
              </div>

              <div className="text-base text-on-surface/80 leading-relaxed font-medium relative z-10 p-2 italic">
                <TypewriterText text={q.aiAnalysis} />
              </div>

              {/* Action Badges */}
              <div className="pt-6 flex flex-wrap gap-3 relative z-10">
                 <span className="px-4 py-2 bg-white/60 backdrop-blur-md rounded-2xl text-[10px] font-black text-primary border border-primary/10 uppercase tracking-widest flex items-center gap-2 shadow-sm">
                   <div className="w-2 h-2 bg-primary rounded-full animate-ping" />
                   解題大綱
                 </span>
                 <span className="px-4 py-2 bg-white/60 backdrop-blur-md rounded-2xl text-[10px] font-black text-[#6b46c1] border border-[#6b46c1]/10 uppercase tracking-widest shadow-sm">
                   知識點連結
                 </span>
                 <span className="px-4 py-2 bg-white/60 backdrop-blur-md rounded-2xl text-[10px] font-black text-gray-400 border border-gray-100 uppercase tracking-widest shadow-sm">
                   深度解析
                 </span>
              </div>
            </motion.div>
          )}

          {q.imageUrl && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-[2.5rem] overflow-hidden aspect-[4/3] ambient-shadow group relative"
            >
              <img src={q.imageUrl} alt="Context" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          )}
        </div>

        {/* Expert Insights Header */}
        <section className="pt-20 space-y-16">
          <div className="flex flex-col gap-2 relative">
             <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[1px] bg-gray-100" />
             <div className="relative z-10 bg-white pr-8 inline-block">
               <h3 className="text-3xl font-display font-black tracking-tight text-on-surface">
                 專家見解 <span className="text-primary ml-1">({answers.length})</span>
               </h3>
               <p className="text-[10px] text-gray-300 font-black uppercase tracking-[0.3em] mt-1">Academics Perspectives</p>
             </div>
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="animate-spin text-primary" size={40} />
            </div>
          ) : answers.length > 0 ? (
            <div className="space-y-12">
              {answers.map((answer, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  key={answer.id} 
                  className="flex gap-8 group/item"
                >
                  <div className="flex flex-col items-center gap-4">
                    <button className="w-14 h-14 bg-gray-50 rounded-2xl hover:bg-primary hover:text-white transition-all text-gray-300 flex items-center justify-center hover:shadow-xl hover:shadow-primary/20">
                      <ChevronUp size={24} />
                    </button>
                    <span className="font-display font-black text-2xl text-on-surface/80">{answer.votes}</span>
                    <button className="w-14 h-14 bg-gray-50 rounded-2xl hover:bg-on-surface hover:text-white transition-all text-gray-300 flex items-center justify-center">
                      <ChevronDown size={24} />
                    </button>
                  </div>

                  <div className="flex-1 space-y-8 glass-card rounded-[2.5rem] p-10 ambient-shadow border border-white/20 transition-all hover:shadow-2xl">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <img src={answer.author.avatar} alt={answer.author.name} className="w-12 h-12 rounded-2xl bg-surface-container shadow-2xl shadow-black/5" />
                          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-primary rounded-full border-2 border-white" />
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-3">
                              <p className="font-display font-black text-lg text-on-surface tracking-tight flex items-center gap-1.5">
                                {answer.author.name}
                                {answer.author.isExpert && (
                                  <Check size={14} className="text-primary fill-primary/10" />
                                )}
                              </p>
                              {answer.author.isExpert && (
                                <span className="bg-primary text-white text-[7px] font-black px-2 py-0.5 rounded-md uppercase tracking-[0.2em] shadow-sm shadow-primary/20">
                                  {answer.author.role}
                                </span>
                              )}
                          </div>
                          <p className="text-[9px] text-gray-400 font-bold uppercase tracking-tighter">{answer.timestamp}</p>
                        </div>
                      </div>
                      <button className="text-gray-300 hover:text-primary transition-colors">
                        <ThumbsUp size={18} />
                      </button>
                    </div>

                    <div className="text-base text-on-surface/70 leading-relaxed font-medium font-body pr-4">
                      <p>{answer.content}</p>
                    </div>
                    
                    <div className="flex items-center gap-6 pt-4 border-t border-gray-50">
                      <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline transition-all">Reply</button>
                      <button className="text-[10px] font-black text-gray-300 uppercase tracking-widest hover:text-on-surface transition-all">Supportive (12)</button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="py-24 text-center space-y-6 opacity-30">
              <div className="text-6xl grayscale">💬</div>
              <p className="text-lg font-display font-bold uppercase tracking-widest px-10 leading-relaxed">目前尚無人回覆，成為第一個分享見解的人吧！</p>
            </div>
          )}
        </section>

        {/* Contribution box */}
        <section className="bg-gray-50 rounded-[3rem] p-12 space-y-10 shadow-2xl shadow-black/[0.02] text-on-surface relative overflow-hidden border border-gray-100">
           <div className="absolute top-0 right-0 w-48 h-48 bg-primary opacity-5 rounded-full translate-x-1/4 -translate-y-1/4 blur-3xl" />
           
           <div className="space-y-1 relative z-10">
            <h4 className="text-3xl font-display font-black tracking-tight">貢獻知識庫</h4>
            <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.3em]">Share Your Academic Wisdom</p>
           </div>

           <div className="bg-white rounded-[2rem] p-10 min-h-[220px] flex flex-col justify-between border border-gray-200 relative z-10 shadow-sm group">
              <textarea
                value={answerContent}
                onChange={(e) => setAnswerContent(e.target.value)}
                placeholder="提供您的學術見解..."
                className="w-full h-32 border-none focus:ring-0 text-on-surface font-medium resize-none font-body placeholder:text-gray-300 bg-transparent text-lg"
              />
              <div className="flex justify-between items-center pt-8 border-t border-gray-100">
                <div className="flex gap-6 text-gray-300">
                   <button className="hover:text-primary hover:scale-125 transition-all text-xl">📎</button>
                   <button className="hover:text-primary hover:scale-125 transition-all font-black text-xl">B</button>
                   <button className="hover:text-primary hover:scale-125 transition-all font-mono text-xl">{'<>'}</button>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSendAnswer}
                  className="bg-primary text-white font-display font-bold px-6 py-3 rounded-xl hover:shadow-xl hover:shadow-primary/20 transition-all uppercase tracking-widest text-[10px]"
                >
                  送出回答
                </motion.button>
              </div>
           </div>
        </section>
      </main>
    </div>
  );
};

