import React from 'react';
import { ArrowLeft, Award, TrendingUp, Search } from 'lucide-react';
import { User } from '../types';
import { MOCK_USERS } from '../mockData';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface LeaderboardProps {
  onBack: () => void;
  onUserClick: (id: string) => void;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ onBack, onUserClick }) => {
  const sortedUsers = Object.values(MOCK_USERS).sort((a, b) => 
    (b.stats?.points || 0) - (a.stats?.points || 0)
  );

  const top3 = sortedUsers.slice(0, 3);
  const others = sortedUsers.slice(3);

  return (
    <div className="pb-32 pt-12 min-h-screen bg-transparent overflow-x-hidden">
      {/* Header */}
      <header className="px-6 flex justify-between items-center mb-8 relative z-10">
        <motion.button 
          whileHover={{ scale: 1.1, x: -2 }}
          onClick={onBack} 
          className="p-3 glass-card rounded-2xl text-gray-400 hover:text-on-surface"
        >
          <ArrowLeft size={20} />
        </motion.button>
        <div className="text-center">
          <h1 className="text-2xl font-display font-black tracking-tight">學術榮譽殿堂</h1>
          <p className="text-[9px] text-primary font-black uppercase tracking-[0.3em]">The Academic Pantheon</p>
        </div>
        <div className="w-12" />
      </header>

      {/* Podium Section */}
      <section className="px-6 mb-16 pt-8">
        <div className="flex items-end justify-center gap-4 min-h-[300px] relative">
          {/* 2nd Place */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onClick={() => onUserClick(top3[1].id)}
            className="flex flex-col items-center gap-4 cursor-pointer group"
          >
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-gray-100 overflow-hidden border-2 border-gray-300 shadow-xl group-hover:scale-110 transition-transform">
                <img src={top3[1].avatar} className="w-full h-full object-cover" />
              </div>
              <div className="absolute -top-2 -right-2 w-7 h-7 bg-gray-300 text-white rounded-full flex items-center justify-center font-black text-xs shadow-lg">2</div>
            </div>
            <div className="w-24 h-32 glass-card rounded-t-3xl flex flex-col items-center pt-4 relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-t from-gray-300/10 to-transparent" />
               <p className="font-display font-black text-[10px] text-center px-2 truncate w-full">{top3[1].name}</p>
               <p className="text-[12px] font-black text-gray-400 mt-2">{(top3[1].stats?.points || 0).toLocaleString()}</p>
            </div>
          </motion.div>

          {/* 1st Place */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, type: "spring" }}
            onClick={() => onUserClick(top3[0].id)}
            className="flex flex-col items-center gap-4 cursor-pointer -translate-y-4 group z-10"
          >
            <div className="relative">
              <motion.div 
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-8 left-1/2 -translate-x-1/2 text-4xl"
              >👑</motion.div>
              <div className="w-24 h-24 rounded-[2rem] bg-gradient-to-br from-yellow-200 to-yellow-500 p-1 shadow-2xl shadow-yellow-500/30 group-hover:scale-110 transition-transform">
                <div className="w-full h-full bg-white rounded-[1.8rem] overflow-hidden">
                  <img src={top3[0].avatar} className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="absolute -bottom-2 right-0 w-8 h-8 bg-yellow-400 text-white rounded-full flex items-center justify-center font-black text-sm shadow-xl border-2 border-white">1</div>
            </div>
            <div className="w-32 h-44 glass-card rounded-t-[2.5rem] flex flex-col items-center pt-6 relative overflow-hidden border-2 border-yellow-400/20">
               <div className="absolute inset-0 bg-gradient-to-t from-yellow-400/20 to-transparent" />
               <p className="font-display font-black text-xs text-center px-2 truncate w-full">{top3[0].name}</p>
               <p className="text-lg font-black text-yellow-600 mt-2">{(top3[0].stats?.points || 0).toLocaleString()}</p>
            </div>
          </motion.div>

          {/* 3rd Place */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            onClick={() => onUserClick(top3[2].id)}
            className="flex flex-col items-center gap-4 cursor-pointer group"
          >
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-gray-100 overflow-hidden border-2 border-[#ff9c50] shadow-xl group-hover:scale-110 transition-transform">
                <img src={top3[2].avatar} className="w-full h-full object-cover" />
              </div>
              <div className="absolute -top-2 -right-2 w-7 h-7 bg-[#ff9c50] text-white rounded-full flex items-center justify-center font-black text-xs shadow-lg">3</div>
            </div>
            <div className="w-24 h-24 glass-card rounded-t-3xl flex flex-col items-center pt-4 relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-t from-[#ff9c50]/10 to-transparent" />
               <p className="font-display font-black text-[10px] text-center px-2 truncate w-full">{top3[2].name}</p>
               <p className="text-[12px] font-black text-[#ff9c50] mt-2">{(top3[2].stats?.points || 0).toLocaleString()}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* List Section */}
      <section className="px-6 space-y-4">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 pl-2">菁英榜單</h3>
          <div className="h-[1px] flex-1 bg-gray-100 mx-6" />
        </div>

        <div className="space-y-4">
          {others.map((user, idx) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => onUserClick(user.id)}
              className="glass-card rounded-3xl p-6 flex items-center justify-between group cursor-pointer hover:border-primary/20 transition-all"
            >
              <div className="flex items-center gap-6">
                <span className="font-display font-black text-sm text-gray-300 w-6">#{idx + 4}</span>
                <div className="relative">
                   <img src={user.avatar} className="w-12 h-12 bg-gray-50 rounded-xl" />
                   <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-primary rounded-full border-2 border-white" />
                </div>
                <div>
                  <p className="font-display font-black text-sm group-hover:text-primary transition-colors">{user.name}</p>
                  <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">{user.role}</p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-lg font-display font-black text-on-surface">{(user.stats?.points || 0).toLocaleString()}</p>
                <p className="text-[8px] text-primary font-black uppercase tracking-widest">Points</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
