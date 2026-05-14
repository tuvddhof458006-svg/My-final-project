import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ThumbsUp, Bookmark, MessageCircle, AlertCircle } from 'lucide-react';
import { AppNotification } from '../types';
import { cn } from '../lib/utils';

interface NotificationCenterProps {
  notifications: AppNotification[];
  onBack: () => void;
  onItemClick: (targetId: string) => void;
  onSeedTest?: () => void;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({ notifications, onBack, onItemClick, onSeedTest }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'like': return <ThumbsUp size={14} className="text-primary" />;
      case 'bookmark': return <Bookmark size={14} className="text-secondary" />;
      case 'reply': return <MessageCircle size={14} className="text-blue-500" />;
      default: return <AlertCircle size={14} />;
    }
  };

  const getActionText = (type: string) => {
    switch (type) {
      case 'like': return '贊同了你的回覆';
      case 'bookmark': return '收藏了你的見解';
      case 'reply': return '回覆了你的問題';
      default: return '對你的內容進行了操作';
    }
  };

  return (
    <div className="min-h-screen bg-transparent pb-32">
      <header className="sticky top-0 z-50 glass-card px-6 py-4 flex items-center gap-4 border-b border-white/20">
        <motion.button 
          whileHover={{ scale: 1.1, x: -2 }}
          onClick={onBack} 
          className="p-2 hover:bg-white/20 rounded-full transition-colors"
        >
          <ArrowLeft size={20} />
        </motion.button>
        <div className="flex flex-col">
          <h2 className="font-display font-black text-lg">通知中心</h2>
          <p className="text-[8px] text-primary font-black uppercase tracking-widest">Your Activity Stream</p>
        </div>
      </header>

      <main className="px-6 pt-8 space-y-6 max-w-lg mx-auto">
        <AnimatePresence>
          {notifications.length > 0 ? (
            notifications.map((n, idx) => (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => onItemClick(n.targetId)}
                className={cn(
                  "p-6 rounded-[2rem] glass-card ambient-shadow flex gap-4 cursor-pointer hover:translate-x-1 transition-all border-l-4",
                  n.isRead ? "border-transparent" : "border-primary"
                )}
              >
                <div className="relative shrink-0">
                  <img src={n.fromUser.avatar} alt={n.fromUser.name} className="w-12 h-12 rounded-2xl bg-white/50" />
                  <div className="absolute -bottom-1 -right-1 bg-white p-1 rounded-full shadow-sm">
                    {getIcon(n.type)}
                  </div>
                </div>
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <p className="text-sm">
                      <span className="font-black text-on-surface">
                        {n.fromUser.name === '名字' || !n.fromUser.name ? '學術夥伴' : n.fromUser.name}
                      </span>
                      <span className="text-gray-400 ml-2 font-medium">{getActionText(n.type)}</span>
                    </p>
                    <span className="text-[9px] text-gray-400 whitespace-nowrap ml-2 font-bold uppercase tracking-tighter">{n.timestamp}</span>
                  </div>
                  <p className="text-xs text-gray-400 font-bold truncate italic opacity-60">
                    "{n.targetTitle}"
                  </p>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="py-32 text-center space-y-6 opacity-40">
              <div className="text-6xl mb-4">🔕</div>
              <p className="font-display font-bold">目前沒有任何通知</p>
              {onSeedTest && (
                <button 
                  onClick={onSeedTest}
                  className="mt-4 px-6 py-3 bg-primary text-white rounded-xl text-sm font-bold hover:scale-105 transition-transform"
                >
                  點我測試建立通知
                </button>
              )}
            </div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};
