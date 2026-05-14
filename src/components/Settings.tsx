import React, { useState } from 'react';
import { ArrowLeft, User, Bell, Shield, Eye, Database, HelpCircle, Check, X, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { User as UserType } from '../types';
import { cn } from '../lib/utils';

interface SettingsProps {
  user: UserType;
  onUpdateProfile: (name: string, bio: string, age?: number, occupation?: string, avatar?: string, specialty?: string) => void;
  onBack: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ user, onUpdateProfile, onBack }) => {
  const [view, setView] = useState<'main' | 'profile' | 'notifications' | 'privacy' | 'data' | 'about'>('main');
  
  // Profile Editor state
  const [editedName, setEditedName] = useState(user.name);
  const [editedBio, setEditedBio] = useState(user.bio || '');
  const [editedAge, setEditedAge] = useState(user.age?.toString() || '');
  const [editedOccupation, setEditedOccupation] = useState(user.occupation || '');
  const [editedAvatar, setEditedAvatar] = useState(user.avatar);
  const [editedSpecialty, setEditedSpecialty] = useState(user.specialty || '');

  const handleProfileSave = () => {
    onUpdateProfile(editedName, editedBio, parseInt(editedAge) || undefined, editedOccupation, editedAvatar, editedSpecialty);
    setView('main');
  };

  const AVATAR_OPTIONS = [
    `https://api.dicebear.com/7.x/bottts-neutral/svg?seed=neutral1`,
    `https://api.dicebear.com/7.x/bottts-neutral/svg?seed=neutral2`,
    `https://api.dicebear.com/7.x/bottts-neutral/svg?seed=neutral3`,
    `https://api.dicebear.com/7.x/bottts-neutral/svg?seed=neutral4`,
    `https://api.dicebear.com/7.x/bottts-neutral/svg?seed=neutral5`,
    `https://api.dicebear.com/7.x/avataaars/svg?seed=Academic1`,
    `https://api.dicebear.com/7.x/avataaars/svg?seed=Academic2`,
    `https://api.dicebear.com/7.x/identicon/svg?seed=Insight`,
  ];

  const sections = [
    {
      title: '個人帳戶',
      items: [
        { icon: User, id: 'profile', label: '修改個人資料', value: '基本資訊、專業領域' },
        { icon: Bell, id: 'notifications', label: '通知設定', value: '推播、郵件提醒' },
      ]
    },
    {
      title: '安全性與隱私',
      items: [
        { icon: Shield, id: 'privacy', label: '帳號安全', value: '密碼、雙重驗證' },
        { icon: Eye, id: 'privacy', label: '隱私顯示', value: '在榜單中隱藏我的足跡' },
      ]
    },
    {
      title: '數據與存儲',
      items: [
        { icon: Database, id: 'data', label: '資料導出', value: '下載我的所有提問與回答' },
        { icon: HelpCircle, id: 'about', label: '關於有問必答', value: '版本 1.0.4 - 生產環境試行中' },
      ]
    }
  ];

  const renderContent = () => {
    switch (view) {
      case 'profile':
        return (
          <div className="space-y-10">
            <div className="space-y-6">
              <div className="flex flex-col items-center gap-4">
                <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-primary/20 to-primary/5 p-1">
                  <div className="w-full h-full bg-white rounded-[2.4rem] overflow-hidden">
                    <img src={editedAvatar} alt="Avatar" className="w-full h-full object-contain" />
                  </div>
                </div>
                <p className="text-xs font-black text-gray-400 uppercase tracking-widest">選擇偏好的頭像</p>
              </div>

              <div className="grid grid-cols-4 gap-3 bg-white p-6 rounded-[2.5rem] ambient-shadow">
                {AVATAR_OPTIONS.map((url, idx) => (
                  <button
                    key={idx}
                    onClick={() => setEditedAvatar(url)}
                    className={cn(
                      "aspect-square rounded-2xl overflow-hidden border-2 transition-all p-1",
                      editedAvatar === url ? "border-primary bg-primary/5 scale-110" : "border-transparent bg-gray-50 hover:bg-gray-100"
                    )}
                  >
                    <img src={url} alt={`Option ${idx}`} className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">顯示姓名</label>
                  <input 
                    type="text" 
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    className="w-full bg-white border border-gray-100 rounded-3xl px-6 py-4 font-display font-bold focus:outline-none focus:border-primary/30 transition-colors"
                  />
               </div>

               <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">年齡</label>
                    <input 
                      type="number" 
                      value={editedAge}
                      onChange={(e) => setEditedAge(e.target.value)}
                      className="w-full bg-white border border-gray-100 rounded-3xl px-6 py-4 font-display font-bold focus:outline-none focus:border-primary/30 transition-colors"
                    />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">職業</label>
                    <input 
                      type="text" 
                      value={editedOccupation}
                      onChange={(e) => setEditedOccupation(e.target.value)}
                      className="w-full bg-white border border-gray-100 rounded-3xl px-6 py-4 font-display font-bold focus:outline-none focus:border-primary/30 transition-colors"
                    />
                 </div>
               </div>

               <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">個人專長</label>
                  <input 
                    type="text" 
                    value={editedSpecialty}
                    onChange={(e) => setEditedSpecialty(e.target.value)}
                    placeholder="例如：量子物理、UI設計、德州撲克..."
                    className="w-full bg-white border border-gray-100 rounded-3xl px-6 py-4 font-display font-bold focus:outline-none focus:border-primary/30 transition-colors"
                  />
               </div>

               <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">個人簡介</label>
                  <textarea 
                    value={editedBio}
                    onChange={(e) => setEditedBio(e.target.value)}
                    rows={4}
                    className="w-full bg-white border border-gray-100 rounded-[2rem] px-6 py-5 font-medium text-on-surface/70 focus:outline-none focus:border-primary/30 transition-colors resize-none leading-relaxed"
                  />
               </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button 
                onClick={handleProfileSave}
                className="flex-1 bg-primary text-white py-5 rounded-[2rem] font-display font-bold flex items-center justify-center gap-2 shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Check size={18} /> 保存變更
              </button>
              <button 
                onClick={() => setView('main')}
                className="px-8 bg-gray-100 text-gray-500 py-5 rounded-[2rem] font-display font-bold flex items-center justify-center transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        );
      case 'notifications':
        return (
          <div className="bg-white rounded-[2.5rem] p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-primary/5 text-primary rounded-3xl flex items-center justify-center">
                  <Bell size={24} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-display font-black">通知設定。</h3>
                  <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">推送與偏好設定</p>
                </div>
             </div>
             <p className="text-gray-500 leading-relaxed font-medium">目前的系統版本僅支援全局推播通知，各專項通知的細部過濾開關將在下一個版本 (v1.1) 中釋出。</p>
             <button onClick={() => setView('main')} className="w-full bg-gray-50 text-gray-400 py-4 rounded-2xl font-bold">返回</button>
          </div>
        );
      case 'privacy':
        return (
          <div className="bg-white rounded-[2.5rem] p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-primary/5 text-primary rounded-3xl flex items-center justify-center">
                  <Shield size={24} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-display font-black">安全性中心。</h3>
                  <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">保護您的數位資產</p>
                </div>
             </div>
             <div className="space-y-4">
                <div className="p-5 bg-gray-50 rounded-2xl flex justify-between items-center opacity-50">
                  <span className="font-bold">雙重驗證 (2FA)</span>
                  <span className="px-3 py-1 bg-gray-200 text-gray-400 text-[8px] font-black rounded-full">即將推出</span>
                </div>
                <div className="p-5 bg-gray-50 rounded-2xl flex justify-between items-center">
                  <span className="font-bold">榜單匿名顯示</span>
                  <div className="w-10 h-6 bg-primary rounded-full relative"><div className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full" /></div>
                </div>
             </div>
             <button onClick={() => setView('main')} className="w-full bg-gray-50 text-gray-400 py-4 rounded-2xl font-bold">返回</button>
          </div>
        );
      case 'data':
        return (
          <div className="bg-white rounded-[2.5rem] p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-primary/5 text-primary rounded-3xl flex items-center justify-center">
                  <Database size={24} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-display font-black">數據導出。</h3>
                  <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">獲取您的學術足跡</p>
                </div>
             </div>
             <p className="text-gray-500 leading-relaxed font-medium">你可以隨時導出您在平台上發佈過的所有問題、回答以及評論。導出格式將為標準 JSON 文件。</p>
             <button className="w-full bg-primary text-white py-5 rounded-[2rem] font-display font-bold shadow-xl shadow-primary/20">準備導出內容</button>
             <button onClick={() => setView('main')} className="w-full text-gray-400 py-2 font-bold">先暫用不需要</button>
          </div>
        );
      case 'about':
        return (
          <div className="bg-white rounded-[2.5rem] p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 text-center">
             <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-3xl mx-auto shadow-2xl shadow-primary/30">📖</div>
             <div className="space-y-2">
                <h3 className="text-3xl font-logo font-black">有問必答</h3>
                <p className="text-primary font-black uppercase tracking-[0.3em] text-[10px]">Academic Atelier</p>
             </div>
             <div className="pt-6 text-sm text-gray-500 leading-loose">
               <p>版本 1.0.4 (20260513.1)</p>
               <p>致力於打造最純粹的學術討論與見解共享空間。</p>
             </div>
             <button onClick={() => setView('main')} className="w-full bg-gray-50 text-gray-400 py-4 rounded-2xl font-bold mt-4">返回</button>
          </div>
        );
      default:
        return (
          <div className="space-y-10">
            {sections.map((section, sidx) => (
              <div key={sidx} className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 px-2">{section.title}</h3>
                <div className="space-y-3">
                  {section.items.map((item, iidx) => {
                    const Icon = item.icon;
                    return (
                      <motion.button
                        key={iidx}
                        onClick={() => setView(item.id as any)}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: (sidx * 2 + iidx) * 0.05 }}
                        className="w-full bg-white rounded-3xl p-6 flex items-center gap-6 ambient-shadow hover:scale-[1.01] transition-all group text-left"
                      >
                        <div className="w-12 h-12 bg-primary/5 text-primary rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                          <Icon size={20} />
                        </div>
                        <div className="space-y-0.5">
                          <p className="font-display font-bold text-on-surface">{item.label}</p>
                          <p className="text-[10px] text-gray-400 font-medium">{item.value}</p>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="pt-8 text-center">
                <p className="text-[10px] text-gray-300 font-medium">由 Deep Insight 開發 & 維護</p>
                <p className="text-[10px] text-gray-300 font-medium italic">© 2026 有問必答 - 學術共享平台</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="pb-32 pt-12 min-h-screen bg-surface">
      <header className="px-6 flex justify-between items-center mb-12">
        <button onClick={view === 'main' ? onBack : () => setView('main')} className="p-2 hover:bg-white rounded-full transition-colors ambient-shadow">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-display font-extrabold">
          {view === 'main' ? '全域設定' : 
           view === 'profile' ? '個人資料' : 
           view === 'notifications' ? '通知中心' : 
           view === 'privacy' ? '安全隱私' : 
           view === 'data' ? '數據管理' : '關於我們'}
        </h1>
        <div className="w-10" />
      </header>

      <main className="px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};
