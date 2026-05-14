import React from 'react';
import { ArrowLeft, MessageCircle, HelpCircle, FileText, LifeBuoy } from 'lucide-react';
import { motion } from 'motion/react';

interface SupportProps {
  onBack: () => void;
}

export const Support: React.FC<SupportProps> = ({ onBack }) => {
  return (
    <div className="pb-32 pt-12 min-h-screen bg-surface">
      <header className="px-6 flex justify-between items-center mb-12">
        <button onClick={onBack} className="p-2 hover:bg-white rounded-full transition-colors ambient-shadow">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-display font-extrabold">說明與支援</h1>
        <div className="w-10" />
      </header>

      <div className="px-6 space-y-12">
        <div className="bg-primary text-white rounded-radius-xl p-8 space-y-4 shadow-xl shadow-primary/20">
          <h2 className="text-2xl font-display font-extrabold">我們隨時為您提供幫助</h2>
          <p className="text-white/80 text-sm font-body leading-relaxed">
            無論您是遇到技術問題，還是對平台功能有任何疑問，我們的團隊都會竭誠為您服務。
          </p>
        </div>

        <section className="space-y-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 px-2">常見問題</h3>
          <div className="space-y-4">
            {[
              { q: '如何獲得「專家」徽章？', a: '專家徽章會授予在特定領域有卓越貢獻（高獲讚回答）且通過學術背景審查的用戶。' },
              { q: '積分可以用來做什麼？', a: '目前的積分代表您的資歷與貢獻度。未來我們將推出積分兌換專業文獻訪問權限的功能。' },
              { q: '提問一直沒人回答怎麼辦？', a: '您可以嘗試細化標題，或在詳細描述中附上具體的公式描述，以吸引專家注意。' }
            ].map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-3xl p-6 ambient-shadow space-y-2"
              >
                <p className="font-display font-bold text-on-surface">{faq.q}</p>
                <p className="text-sm text-on-surface/60 font-body">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 px-2">聯絡我們</h3>
            <div className="grid grid-cols-2 gap-4">
                <button className="bg-white rounded-3xl p-6 ambient-shadow flex flex-col items-center gap-3 hover:bg-primary/5 transition-colors group">
                    <MessageCircle className="text-primary group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-bold">在線客服</span>
                </button>
                <button className="bg-white rounded-3xl p-6 ambient-shadow flex flex-col items-center gap-3 hover:bg-primary/5 transition-colors group">
                    <LifeBuoy className="text-primary group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-bold">提交工單</span>
                </button>
            </div>
        </section>
      </div>
    </div>
  );
};
