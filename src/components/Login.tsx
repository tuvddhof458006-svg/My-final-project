import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface LoginProps {
  onLogin: (name: string, email: string) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAction = async () => {
    setError(null);
    if (!email) {
      setError('請輸入電子郵件');
      return;
    }
    if (!email.toLowerCase().endsWith('@gmail.com')) {
      setError('請使用 @gmail.com 電子郵件登入或註冊');
      return;
    }
    if (!password) {
      setError('請輸入密碼');
      return;
    }
    if (password.length < 6) {
      setError('密碼長度至少需要 6 個字元');
      return;
    }
    if (mode === 'register' && !name) {
      setError('請輸入姓名');
      return;
    }

    setLoading(true);
    // Simulate a short delay for premium feel
    setTimeout(() => {
      setLoading(false);
      onLogin(name || email.split('@')[0], email);
    }, 800);
  };

  const toggleMode = () => {
    setMode(prev => prev === 'login' ? 'register' : 'login');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-surface px-6 flex flex-col justify-center items-center max-w-lg mx-auto">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full space-y-12"
      >
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-primary mx-auto rounded-[2rem] flex items-center justify-center text-white text-4xl shadow-2xl shadow-primary/30">📖</div>
          <h1 className="text-4xl font-display font-extrabold tracking-tight">
            {mode === 'login' ? '歡迎回來' : '加入我們'}
          </h1>
          <p className="text-on-surface/50 font-medium">
            {mode === 'login' ? '探索、提問、並獲取深層知識' : '開始您的學術探索之旅'}
          </p>
        </div>

        <div className="space-y-6">
          <div className="space-y-4">
            {mode === 'register' && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative group"
              >
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors font-bold text-sm">N</div>
                <input 
                  type="text" 
                  placeholder="姓名" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white rounded-3xl py-5 pl-16 pr-6 text-sm font-medium focus:ring-4 focus:ring-primary/10 transition-all ambient-shadow outline-none border-none"
                  disabled={loading}
                />
              </motion.div>
            )}
            <div className="relative group">
              <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
              <input 
                type="email" 
                placeholder="Gmail / 電子郵件" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white rounded-3xl py-5 pl-16 pr-6 text-sm font-medium focus:ring-4 focus:ring-primary/10 transition-all ambient-shadow outline-none border-none"
                disabled={loading}
              />
            </div>
            <div className="relative group">
              <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
              <input 
                type="password" 
                placeholder="密碼" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white rounded-3xl py-5 pl-16 pr-6 text-sm font-medium focus:ring-4 focus:ring-primary/10 transition-all ambient-shadow outline-none border-none"
                disabled={loading}
              />
            </div>
          </div>

          {error && (
            <motion.p 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center text-red-500 text-xs font-bold"
            >
              {error}
            </motion.p>
          )}

          <button 
            onClick={handleAction}
            disabled={loading}
            className="w-full bg-primary text-white rounded-3xl py-5 font-display font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:hover:scale-100"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <>
                {mode === 'login' ? '登入' : '註冊'} 
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </div>

        <p className="text-center text-xs font-bold text-gray-400">
          {mode === 'login' ? '還沒有帳號嗎？' : '已經有帳號了？'}{' '}
          <span 
            onClick={toggleMode}
            className="text-primary cursor-pointer hover:underline"
          >
            {mode === 'login' ? '立即註冊' : '返回登入'}
          </span>
        </p>
      </motion.div>
    </div>
  );
};

