import { Category, Question, User, AppNotification } from './types';

export const CATEGORIES: { id: Category; label: string; icon: string }[] = [
  { id: 'math', label: '數學', icon: 'Σ' },
  { id: 'coding', label: '程式', icon: '⧉' },
  { id: 'science', label: '科學', icon: 'Δ' },
  { id: 'art', label: '藝術', icon: '✎' },
  { id: 'language', label: '語言', icon: '文' },
];

export const MOCK_USERS: Record<string, User> = {
  julian_v: {
    id: '1',
    name: 'Julian V.',
    role: '物理與量子理論專家',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Julian',
    isExpert: true,
    stats: {
        questionsAsked: 142,
        answersProvided: 896,
        points: 12450
    },
    bio: '徠梅攪理者物理與愉用數典。有啁乒鉆嘔儔裔拇研鉆合。'
  },
  elena_k: {
    id: '2',
    name: 'Elena K.',
    role: '資深開發者',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena',
    isExpert: true,
    stats: {
        questionsAsked: 45,
        answersProvided: 1205,
        points: 18900
    },
    bio: '專精於分佈式系統與大型圖論算法。致力於推廣高效能編程。'
  },
  marcus_t: {
    id: '3',
    name: 'Dr. Marcus Thorne',
    role: '物理與量子理論',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus',
    isExpert: true,
    stats: {
        questionsAsked: 12,
        answersProvided: 534,
        points: 9800
    }
  },
  sofia_m: {
    id: '4',
    name: 'Sofia Mendez',
    role: '語言學與拉丁語',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia',
    isExpert: true,
    stats: {
        questionsAsked: 8,
        answersProvided: 212,
        points: 4500
    }
  },
  leo_c: {
    id: '5',
    name: 'Leo Chen',
    role: '全端開發',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Leo',
    isExpert: true,
    stats: {
        questionsAsked: 25,
        answersProvided: 780,
        points: 11200
    }
  },
};

export const MOCK_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'n1',
    type: 'like',
    fromUser: MOCK_USERS.elena_k,
    targetId: 'q1',
    targetTitle: '觀察者效應如何應用於宏觀量子退相干？',
    timestamp: '5 分鐘前',
    isRead: false,
  },
  {
    id: 'n2',
    type: 'reply',
    fromUser: MOCK_USERS.marcus_t,
    targetId: 'q1',
    targetTitle: '觀察者效應如何應用於宏觀量子退相干？',
    timestamp: '20 分鐘前',
    isRead: false,
  },
  {
    id: 'n3',
    type: 'bookmark',
    fromUser: MOCK_USERS.sofia_m,
    targetId: 'q1',
    targetTitle: '觀察者效應如何應用於宏觀量子退相干？',
    timestamp: '1 小時前',
    isRead: true,
  }
];


export const MOCK_QUESTIONS: Question[] = [
  {
    id: 'q1',
    title: '如何求解這個涉及球面座標和部分分式的微積分積分？',
    description: '在標準量子力學中，從量子行為到經典行為的過渡通常歸因於環境退相干。當我們先考慮更大的...',
    author: MOCK_USERS.julian_v,
    category: 'math',
    timestamp: '2 小時前',
    votes: 42,
    comments: 14,
    views: 1200,
  },
  {
    id: 'q2',
    title: '為大型稀疏圖實現 A* 搜尋算法的最有效方法是什麼？',
    description: '針對這種規模的數據集，您絕對應該轉向使用迭代式廣度優先搜尋 (BFS)...',
    author: MOCK_USERS.elena_k,
    category: 'coding',
    timestamp: '5 小時前',
    votes: 86,
    comments: 8,
    views: 842,
  },
  {
    id: 'q3',
    title: '如何在不導致堆疊溢位的情況下，針對大規模圖遍歷優化遞歸深度？',
    description: '我最近在進行一個涉及大規模社交網絡映射的項目。目前的實現使用了傳統的深度優先搜尋 (DFS)...',
    author: {
        id: 'u1',
        name: 'Julian Thorne',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Thorne',
        role: '使用者'
    },
    category: 'coding',
    timestamp: '4 小時前',
    votes: 142,
    comments: 3,
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'q4',
    title: '神經網絡中權重初始化的重要性及其對梯度消失的影響',
    description: '理解不同初始化方法如 Xavier 和 Kaiming 如何保持層間方差...',
    author: MOCK_USERS.leo_c,
    category: 'science',
    timestamp: '1 天前',
    votes: 31,
    comments: 5,
    views: 450,
  },
  {
    id: 'q5',
    title: '量子力學中的薛丁格方程式如何解釋隧道效應？',
    description: '隧道效應是量子力學中一個非常神奇的現象，它允許粒子穿過經典力學中無法逾越的勢壘...',
    author: MOCK_USERS.julian_v,
    category: 'science',
    timestamp: '3 小時前',
    votes: 95,
    comments: 24,
    views: 2300,
  },
  {
    id: 'q6',
    title: '傅立葉變換在信號處理中的核心意義是什麼？',
    description: '傅立葉變換（Fourier transform）是一種線性積分變換，常在將信號從時域變換到頻域時使用...',
    author: MOCK_USERS.marcus_t,
    category: 'math',
    timestamp: '6 小時前',
    votes: 68,
    comments: 12,
    views: 1560,
  },
  {
    id: 'q7',
    title: '如何使用 Python 數據分析庫 Pandas 處理百萬級數據？',
    description: '當數據量達到百萬級別時，Pandas 的內存佔用和運算速度會成為瓶頸。本篇將探討 chunking 和 dtypes 與優化...',
    author: MOCK_USERS.elena_k,
    category: 'coding',
    timestamp: '1 天前',
    votes: 112,
    comments: 45,
    views: 3400,
  }
];
