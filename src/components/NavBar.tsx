import React from 'react';
import { Home, PlusCircle, LayoutList, User as UserIcon } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface NavBarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const NavBar: React.FC<NavBarProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'home', label: '首頁', icon: Home },
    { id: 'ask', label: '發問', icon: PlusCircle },
    { id: 'questions', label: '問答', icon: LayoutList },
    { id: 'profile', label: '個人', icon: UserIcon },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 px-6 py-4 bg-white/80 backdrop-blur-2xl border-t border-gray-100 flex justify-between items-center isolate">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;


        return (
          <button
            key={tab.id}
            id={`nav-tab-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex flex-col items-center gap-1 transition-all duration-500 relative group",
              isActive ? "flex-[1.5]" : "flex-1"
            )}
          >
            {isActive && (
              <motion.div
                layoutId="active-nav-pill"
                className="absolute inset-0 bg-primary/5 rounded-3xl -z-10"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
            <div className={cn(
              "p-3 rounded-2xl transition-all duration-500 flex items-center gap-2 overflow-hidden",
              isActive ? "text-primary" : "text-gray-400 group-hover:text-primary/60"
            )}>
              <Icon size={22} strokeWidth={isActive ? 2.5 : 2} className="shrink-0" />
              {isActive && (
                <motion.span 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-[11px] font-black uppercase tracking-widest whitespace-nowrap"
                >
                  {tab.label}
                </motion.span>
              )}
            </div>
          </button>
        );
      })}
    </nav>
  );
};
