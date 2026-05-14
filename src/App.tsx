import React, { useState, useEffect } from 'react';
import { Home } from './components/Home';
import { Ask } from './components/Ask';
import { Profile } from './components/Profile';
import { QuestionDetail } from './components/QuestionDetail';
import { QuestionList } from './components/QuestionList';
import { UserDetail } from './components/UserDetail';
import { NotificationCenter } from './components/NotificationCenter';
import { Login } from './components/Login';
import { NavBar } from './components/NavBar';
import { Leaderboard } from './components/Leaderboard';
import { Settings } from './components/Settings';
import { Support } from './components/Support';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_USERS, MOCK_NOTIFICATIONS, MOCK_QUESTIONS } from './mockData';
import { AppNotification, Question, Answer, User } from './types';
import { supabase } from './lib/supabase';
import { GoogleGenerativeAI } from '@google/generative-ai';

const ai = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || '');

type Page = 'home' | 'ask' | 'questions' | 'profile' | 'detail' | 'user-detail' | 'notifications' | 'login' | 'leaderboard' | 'settings' | 'support';

export default function App() {
  const [activeTab, setActiveTab] = useState<Page>('home');
  const [leaderboardSource, setLeaderboardSource] = useState<Page>('profile');
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Mock Auth: Check local storage for session
    const savedUser = localStorage.getItem('guest_user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setIsLoggedIn(true);
      fetchUserProfile(user.id);
    }
    setLoading(false);

    const handleNavigation = (e: any) => {
      const targetPage = e.detail as Page;
      if (targetPage === 'leaderboard' || targetPage === 'settings' || targetPage === 'support' || targetPage === 'notifications') {
        setLeaderboardSource(activeTab);
      }
      if (e.detail.searchQuery !== undefined) {
        setSearchQuery(e.detail.searchQuery);
      }
      setActiveTab(targetPage);
    };
    window.addEventListener('navigate-to-tab', handleNavigation);
    return () => {
      window.removeEventListener('navigate-to-tab', handleNavigation);
    };
  }, [activeTab]);

  useEffect(() => {
    if (isLoggedIn) {
      fetchQuestions();
    }
    if (isLoggedIn && currentUser) {
      fetchNotifications();
    }
  }, [isLoggedIn, currentUser]);

  const fetchUserProfile = async (userId: string) => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (data) {
      setCurrentUser({
        id: data.id,
        name: data.name,
        role: data.role || '使用者',
        avatar: data.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.name}`,
        isExpert: data.is_expert,
        bio: data.bio,
        age: data.age,
        occupation: data.occupation,
        specialty: data.specialty,
        stats: {
          questionsAsked: data.questions_asked || 0,
          answersProvided: data.answers_provided || 0,
          points: data.points || 0
        }
      });
    }
  };

  const fetchQuestions = async () => {
    const { data, error } = await supabase
      .from('questions')
      .select(`
        *,
        author:profiles(*),
        answers:answers(count)
      `)
      .order('created_at', { ascending: false });

    if (data) {
      const calculusId = '00000000-0000-0000-0000-100000000001';
      const astarId = '00000000-0000-0000-0000-100000000002';
      
      // 1. Get the user's latest question (that isn't the seeds)
      const userLatest = data.find(q => q.author.id === currentUser?.id && q.id !== calculusId && q.id !== astarId);
      
      // 2. Get the two fixed seed questions
      const calculusQ = data.find(q => q.id === calculusId);
      const astarQ = data.find(q => q.id === astarId);
      
      // 3. Assemble the final 3 for Trending
      const trendingData = [];
      if (userLatest) trendingData.push(userLatest);
      if (calculusQ) trendingData.push(calculusQ);
      if (astarQ) trendingData.push(astarQ);
      
      // If user hasn't posted anything, just show the 2 seeds + 1 more from data
      if (trendingData.length < 3) {
        const fillers = data.filter(q => !trendingData.find(t => t.id === q.id)).slice(0, 3 - trendingData.length);
        trendingData.push(...fillers);
      }

      const formattedQuestions: Question[] = trendingData.slice(0, 3).map(q => ({
        id: q.id,
        title: q.title,
        description: q.description,
        category: q.category,
        votes: q.votes,
        views: q.views,
        timestamp: new Date(q.created_at).toLocaleString('zh-TW'),
        imageUrl: q.image_url,
        aiAnalysis: q.id === '00000000-0000-0000-0000-100000000001' 
          ? '【核心分析】：此問題涉及多維度積分轉換與代數分解的結合點，難點在於雅可比行列式的正確變換。\n\n【回答大綱】：\n1. 建立球面座標變換方程\n2. 執行部分分式展開\n3. 處理邊界條件\n\n【關鍵知識點】：#雅可比矩陣 #部分分式展開'
          : q.id === '00000000-0000-0000-0000-100000000002'
          ? '【核心分析】：大型稀疏圖的效能瓶頸在於優先隊列的維護成本。\n\n【回答大綱】：\n1. 選擇合適的啟發式函數\n2. 使用斐波那契堆優化隊列\n3. 實作內存池管理節點\n\n【關鍵知識點】：#啟發式搜尋 #稀疏矩陣 #優先隊列'
          : q.ai_analysis,
        author: {
          id: q.author.id,
          name: q.author.name,
          role: q.author.role || '使用者',
          avatar: q.author.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${q.author.name}`,
          isExpert: q.author.is_expert
        },
        comments: q.answers?.[0]?.count || 0
      }));
      setQuestions(formattedQuestions);
    }
  };

  const fetchNotifications = async () => {
    if (!currentUser) return;
    const { data, error } = await supabase
      .from('notifications')
      .select(`
        *,
        from_user:from_user_id(*)
      `)
      .eq('user_id', currentUser.id)
      .order('created_at', { ascending: false });

    if (data) {
      const formattedNotifications: AppNotification[] = data
        .filter(n => n.from_user) // Only show notifications with valid senders
        .map(n => ({
          id: n.id,
          type: n.type,
          targetId: n.target_id,
          targetTitle: n.target_title,
          isRead: n.is_read,
          timestamp: new Date(n.created_at).toLocaleString('zh-TW'),
          fromUser: {
            id: n.from_user.id,
            name: n.from_user.name,
            role: n.from_user.role || '使用者',
            avatar: n.from_user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${n.from_user.name}`
          }
        }));
      setNotifications(formattedNotifications);
    }
  };

  const addQuestion = async (title: string, description: string, category: string, includeAI: boolean = false) => {
    if (!currentUser) return;
    
    let aiAnalysis = undefined;
    
    if (includeAI) {
      if (!import.meta.env.VITE_GEMINI_API_KEY) {
        alert('錯誤：找不到 VITE_GEMINI_API_KEY，請確認 .env.local 並重啟伺服器。');
      }
      try {
        const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });
        const prompt = `你是一位資深的學術導師。請針對以下問題提供專業的指導。
        
        標題：${title}
        描述：${description}
        
        請嚴格按照以下結構以繁體中文撰寫：
        1. 【核心分析】：深入淺出地分析這個問題的學術痛點（約 100 字）。
        2. 【回答大綱】：為專家提供 3-4 個建議的回答步驟或邏輯。
        3. 【關鍵知識點】：列出 2-3 個相關的學術術語或理論參考。
        
        語氣要專業、嚴謹且富有啟發性。`;
        
        const result = await model.generateContent(prompt);
        const response = await result.response;
        aiAnalysis = response.text();
        console.log('AI Analysis Success:', aiAnalysis);
      } catch (error: any) {
        const errorMsg = error.message || JSON.stringify(error);
        alert('AI 服務回報錯誤：' + errorMsg);
        console.error('AI Analysis failed:', error);
      }
    }

    const { data, error } = await supabase
      .from('questions')
      .insert({
        title,
        description,
        category,
        author_id: currentUser.id,
        ai_analysis: aiAnalysis
      })
      .select()
      .single();

    if (error) {
      console.error('Error adding question:', error);
      return;
    }

    // Refresh questions
    fetchQuestions();
    
    // Reward points
    await updateUserPoints(currentUser.id, 50);
  };

  const addAnswer = async (questionId: string, content: string) => {
    if (!currentUser) return;

    const { error } = await supabase
      .from('answers')
      .insert({
        question_id: questionId,
        author_id: currentUser.id,
        content
      });

    if (error) {
      console.error('Error adding answer:', error);
      return;
    }

    // Refresh questions to show new answer count/detail
    fetchQuestions();

    // Reward points
    await updateUserPoints(currentUser.id, 100);
  };

  const updateUserPoints = async (userId: string, amount: number) => {
    if (!currentUser || userId !== currentUser.id) return;

    const newPoints = (currentUser.stats?.points || 0) + amount;

    const { error } = await supabase
      .from('profiles')
      .update({ points: newPoints })
      .eq('id', userId);

    if (!error) {
      fetchUserProfile(userId);
    }
  };

  const updateProfile = async (name: string, bio: string, age?: number, occupation?: string, avatar?: string, specialty?: string) => {
    if (!currentUser) return;

    const { error } = await supabase
      .from('profiles')
      .update({
        name,
        bio,
        age,
        occupation,
        specialty,
        avatar: avatar || currentUser.avatar
      })
      .eq('id', currentUser.id);

    if (!error) {
      fetchUserProfile(currentUser.id);
    }
  };

  const toggleBookmark = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setBookmarkedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleTabChange = (tab: string) => {
    const page = tab as Page;
    setActiveTab(page);
    if (page !== 'detail' && page !== 'user-detail') {
        setSelectedQuestionId(null);
        setSelectedUserId(null);
    }
  };

  const handleQuestionClick = (id: string) => {
    setSelectedQuestionId(id);
    setActiveTab('detail');
  };

  const handleUserClick = (id: string) => {
    setSelectedUserId(id);
    setActiveTab('user-detail');
  };

  const handleLogin = async (name: string, email: string) => {
    // Generate a deterministic UUID based on email for the mock user
    const id = await generateDeterministicUUID(email);
    
    // Check if profile exists
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', id)
      .single();

    if (!profile) {
      // Create guest profile
      const { error: profileError } = await supabase.from('profiles').insert({
        id,
        name,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`
      });

      if (profileError) {
        alert('建立個人檔案失敗: ' + profileError.message);
        console.error(profileError);
      }

      // Add a Welcome Notification for new users
      const { error: notifError } = await supabase.from('notifications').insert({
        user_id: id,
        from_user_id: id,
        type: 'reply',
        target_id: id,
        target_title: '系統：歡迎加入有問必答！',
        is_read: false
      });
      
      if (notifError) {
        console.error('Welcome notification error:', notifError);
      }
    }

    const guestUser = { id, name, email };
    localStorage.setItem('guest_user', JSON.stringify(guestUser));
    setIsLoggedIn(true);
    await fetchUserProfile(id); // Await this to ensure currentUser is set
    setActiveTab('home');
  };

  const seedTestNotification = async () => {
    if (!currentUser) return;
    const { error } = await supabase.from('notifications').insert({
      user_id: currentUser.id,
      from_user_id: currentUser.id,
      type: 'like',
      target_id: currentUser.id,
      target_title: '這是一則測試通知',
      is_read: false
    });
    
    if (error) {
      alert('測試通知寫入失敗: ' + error.message);
    } else {
      alert('測試通知寫入成功！正在重新整理...');
      fetchNotifications();
    }
  };

  const generateDeterministicUUID = async (email: string) => {
    // Map specific test emails to expert IDs from seed.sql
    const expertMap: Record<string, string> = {
      'julian@gmail.com': '00000000-0000-0000-0000-000000000001',
      'elena@gmail.com': '00000000-0000-0000-0000-000000000002',
      'marcus@gmail.com': '00000000-0000-0000-0000-000000000003',
    };

    if (expertMap[email.toLowerCase()]) {
      return expertMap[email.toLowerCase()];
    }

    // Default hash for other users
    let hash = 0;
    for (let i = 0; i < email.length; i++) {
        const char = email.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    const hex = Math.abs(hash).toString(16).padStart(12, '0');
    return `00000000-0000-0000-0000-${hex}`;
  };

  const handleLogout = () => {
    localStorage.removeItem('guest_user');
    setIsLoggedIn(false);
    setActiveTab('login');
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const renderPage = () => {
    if (!isLoggedIn && activeTab !== 'login') {
        return <Login onLogin={handleLogin} />;
    }

    switch (activeTab) {
      case 'login':
        return <Login onLogin={handleLogin} />;
      case 'home':
        return <Home 
                 questions={questions}
                 onQuestionClick={handleQuestionClick} 
                 onUserClick={handleUserClick} 
                 onNotificationClick={() => setActiveTab('notifications')} 
                 unreadCount={unreadCount} 
                 searchQuery={searchQuery}
                 setSearchQuery={setSearchQuery}
               />;
      case 'ask':
        return <Ask 
                 onSubmit={addQuestion}
                 onSuccess={() => setActiveTab('questions')} 
                 onBack={() => setActiveTab('home')} 
               />;
      case 'profile':
        return currentUser ? (
          <Profile 
            user={currentUser}
            questions={questions}
            onLogout={handleLogout}
            bookmarkedIds={bookmarkedIds} 
            onQuestionClick={handleQuestionClick} 
          />
        ) : null;
      case 'questions':
        return <QuestionList 
                 questions={questions}
                 onQuestionClick={handleQuestionClick} 
                 bookmarkedIds={bookmarkedIds} 
                 onBookmark={toggleBookmark} 
                 onNotificationClick={() => setActiveTab('notifications')} 
                 unreadCount={unreadCount} 
                 searchQuery={searchQuery}
                 setSearchQuery={setSearchQuery}
               />;
      case 'notifications':
        return <NotificationCenter 
                 notifications={notifications} 
                 onBack={() => setActiveTab(leaderboardSource)} 
                 onItemClick={(id) => {
                    setNotifications(prev => prev.map(n => n.targetId === id ? { ...n, isRead: true } : n));
                    handleQuestionClick(id);
                 }} 
                 onSeedTest={seedTestNotification}
               />;
      case 'detail':
        const selectedQuestion = questions.find(q => q.id === selectedQuestionId);
        return selectedQuestionId && selectedQuestion ? (
          <QuestionDetail
            question={selectedQuestion}
            onBack={() => setActiveTab('questions')}
            isBookmarked={bookmarkedIds.includes(selectedQuestionId)}
            onBookmark={() => toggleBookmark(selectedQuestionId)}
            onAnswer={(content) => addAnswer(selectedQuestionId, content)}
          />
        ) : <QuestionList questions={questions} onQuestionClick={handleQuestionClick} bookmarkedIds={bookmarkedIds} onBookmark={toggleBookmark} onNotificationClick={() => setActiveTab('notifications')} unreadCount={unreadCount} />;
      case 'user-detail':
        const userDetail = Object.values(MOCK_USERS).find(u => u.id === selectedUserId);
        return userDetail ? (
            <UserDetail 
                user={userDetail} 
                questions={questions}
                onBack={() => setActiveTab('home')} 
                onQuestionClick={handleQuestionClick} 
            />
        ) : <Home questions={questions} onQuestionClick={handleQuestionClick} onUserClick={handleUserClick} onNotificationClick={() => setActiveTab('notifications')} unreadCount={unreadCount} />;
      case 'leaderboard':
        return <Leaderboard onBack={() => setActiveTab(leaderboardSource)} onUserClick={handleUserClick} />;
      case 'settings':
        return currentUser ? (
          <Settings 
            user={currentUser} 
            onUpdateProfile={updateProfile} 
            onBack={() => setActiveTab(leaderboardSource)} 
          />
        ) : null;
      case 'support':
        return <Support onBack={() => setActiveTab(leaderboardSource)} />;
      default:
        return <Home questions={questions} onQuestionClick={handleQuestionClick} onUserClick={handleUserClick} onNotificationClick={() => setActiveTab('notifications')} unreadCount={unreadCount} />;
    }
  };

  const isNavHidden = !isLoggedIn || activeTab === 'detail' || activeTab === 'user-detail' || activeTab === 'login' || activeTab === 'notifications' || activeTab === 'leaderboard' || activeTab === 'settings' || activeTab === 'support';

  return (
    <div className="min-h-screen bg-transparent font-body text-on-surface selection:bg-primary/10">
      {/* Premium Mesh Background */}
      <div className="mesh-bg">
        <div className="mesh-blob blob-1" />
        <div className="mesh-blob blob-2" />
        <div className="mesh-blob blob-3" />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab + (selectedQuestionId || '') + (selectedUserId || '')}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>

      {!isNavHidden && (
         <NavBar activeTab={activeTab === 'detail' ? 'questions' : activeTab} setActiveTab={handleTabChange} />
      )}
    </div>
  );
}
