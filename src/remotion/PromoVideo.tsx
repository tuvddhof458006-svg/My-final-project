import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, spring, Audio, staticFile } from 'remotion';

export const PromoVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const getSpring = (startFrame: number) => spring({ frame: frame - startFrame, fps, config: { damping: 12 } });

  // Scene logic
  const renderScene = () => {
    // 0s - 3s: Intro
    if (frame < 90) {
      const s = getSpring(0);
      const opacity = interpolate(frame, [30, 60], [0, 1], { extrapolateRight: 'clamp' });
      return (
        <div style={{ textAlign: 'center', marginTop: '120px' }}>
          <h1 style={{ transform: `scale(${s})`, fontSize: '150px', fontWeight: 900, color: '#0ea5e9', marginBottom: '20px', textShadow: '0 25px 50px -12px rgba(14, 165, 233, 0.25)' }}>
            醒醒吧！🤯
          </h1>
          <p style={{ opacity, fontSize: '48px', fontWeight: 'bold', color: '#4b5563', backgroundColor: 'rgba(255, 255, 255, 0.6)', padding: '24px 48px', borderRadius: '9999px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)', display: 'inline-block' }}>
            別再滑手機了，去讀書！
          </p>
        </div>
      );
    }
    
    // 3s - 7s: The Pain & AI
    if (frame < 210) {
      const s1 = getSpring(90);
      const s2 = getSpring(130); 
      return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', width: '100%', marginTop: '40px' }}>
          <h2 style={{ fontSize: '60px', fontWeight: 900, color: '#0f172a', marginBottom: '48px', backgroundColor: 'rgba(255, 255, 255, 0.9)', padding: '16px 40px', borderRadius: '24px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)' }}>
            作業寫不出來？
          </h2>
          <div style={{ transform: `scale(${s1})`, width: '800px', padding: '32px', borderRadius: '32px', border: '4px solid white', boxShadow: '0 25px 50px -12px rgba(14, 165, 233, 0.2)', textAlign: 'left', backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)' }}>
            <h3 style={{ fontSize: '30px', fontWeight: 900, marginBottom: '16px' }}>微積分：偏微分方程式求救...</h3>
            <div style={{ transform: `scale(${s2})`, transformOrigin: 'top', backgroundColor: 'rgba(14, 165, 233, 0.1)', borderLeft: '8px solid #0ea5e9', padding: '24px', borderRadius: '0 16px 16px 0', marginTop: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#0ea5e9', fontWeight: 900, marginBottom: '16px', fontSize: '24px' }}>
                <span>✨</span> AI 學術分析：核心解答大綱
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ height: '16px', backgroundColor: 'rgba(14, 165, 233, 0.3)', borderRadius: '4px', width: '100%' }}></div>
                <div style={{ height: '16px', backgroundColor: 'rgba(14, 165, 233, 0.3)', borderRadius: '4px', width: '83%' }}></div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 7s - 11s: Categorization
    if (frame < 330) {
      const s = getSpring(210);
      return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', marginTop: '40px' }}>
          <h2 style={{ fontSize: '60px', fontWeight: 900, color: '#0f172a', marginBottom: '48px', backgroundColor: 'rgba(255, 255, 255, 0.9)', padding: '16px 40px', borderRadius: '24px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)' }}>
            精準學科分類，直達解答 🗂️
          </h2>
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', justifyContent: 'center', maxWidth: '800px', transform: `scale(${s})` }}>
            {['高等微積分', '計算機科學', '量子物理', '資料結構', '演算法', '線性代數'].map((cat, i) => (
              <div key={i} style={{ backgroundColor: 'white', padding: '20px 40px', borderRadius: '9999px', fontSize: '28px', fontWeight: 900, color: '#0ea5e9', boxShadow: '0 10px 15px -3px rgba(14, 165, 233, 0.1)', border: '4px solid rgba(14, 165, 233, 0.2)' }}>
                # {cat}
              </div>
            ))}
          </div>
        </div>
      );
    }

    // 11s - 15s: Tutors
    if (frame < 450) {
      const s = getSpring(330);
      return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', marginTop: '40px' }}>
          <h2 style={{ fontSize: '60px', fontWeight: 900, color: '#0f172a', marginBottom: '48px', backgroundColor: 'rgba(255, 255, 255, 0.9)', padding: '16px 40px', borderRadius: '24px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)' }}>
            頂尖名師，駐場指導 🎓
          </h2>
          <div style={{ transform: `scale(${s})`, backgroundColor: 'white', padding: '48px', borderRadius: '48px', boxShadow: '0 25px 50px -12px rgba(14, 165, 233, 0.2)', border: '4px solid white', display: 'flex', alignItems: 'center', gap: '48px' }}>
            <div style={{ width: '150px', height: '150px', background: 'linear-gradient(to bottom right, #e0f2fe, #bae6fd)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '72px', border: '4px solid #38bdf8' }}>👩‍🔬</div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '40px', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px', color: '#0f172a' }}>Elena Smith <span style={{ color: '#0ea5e9', backgroundColor: '#e0f2fe', borderRadius: '50%', padding: '4px', fontSize: '24px' }}>✔️</span></div>
              <div style={{ fontSize: '24px', color: '#38bdf8', fontWeight: 900, marginBottom: '24px' }}>A* Search / 演算法專家</div>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ backgroundColor: '#f1f5f9', padding: '12px 24px', borderRadius: '16px', fontWeight: 900, color: '#475569' }}>🌟 4.9/5.0</div>
                <div style={{ backgroundColor: '#0ea5e9', padding: '12px 24px', borderRadius: '16px', fontWeight: 900, color: 'white' }}>查看主頁</div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 15s - 19s: Expert Answer
    if (frame < 570) {
      const s = getSpring(450);
      return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', marginTop: '40px' }}>
          <h2 style={{ fontSize: '60px', fontWeight: 900, color: '#0f172a', marginBottom: '64px', backgroundColor: 'rgba(255, 255, 255, 0.9)', padding: '16px 40px', borderRadius: '24px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)' }}>
            藍勾勾專家解答 🏛️
          </h2>
          <div style={{ transform: `scale(${s})`, width: '900px', backgroundColor: '#ffffff', padding: '40px', borderRadius: '48px', boxShadow: '0 25px 50px -12px rgba(14, 165, 233, 0.2)', textAlign: 'left', border: '4px solid white', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '-24px', left: '50%', transform: 'translateX(-50%)', backgroundColor: '#0ea5e9', color: 'white', padding: '8px 32px', borderRadius: '9999px', fontSize: '20px', fontWeight: 900 }}>✔️ 權威解答</div>
            <p style={{ fontSize: '24px', color: '#334155', lineHeight: 1.6, fontWeight: 700, marginTop: '20px' }}>
              同學你好，這個問題的關鍵在於使用「分離變數法」。首先，假設解答形式為 X(x)T(t)，帶入原方程式後，你可以將兩邊分別整理...
            </p>
            <div style={{ marginTop: '32px', display: 'flex', gap: '16px' }}>
              <div style={{ backgroundColor: '#f1f5f9', padding: '12px 24px', borderRadius: '12px', fontWeight: 'bold', color: '#64748b', fontSize: '18px' }}>👍 128 人覺得有幫助</div>
            </div>
          </div>
        </div>
      );
    }

    // 19s - 23s: Bookmarking
    if (frame < 690) {
      const s = getSpring(570);
      const isBookmarked = frame > 600;
      return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', marginTop: '40px' }}>
          <h2 style={{ fontSize: '60px', fontWeight: 900, color: '#0f172a', marginBottom: '48px', backgroundColor: 'rgba(255, 255, 255, 0.9)', padding: '16px 40px', borderRadius: '24px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)' }}>
            收藏神回覆，考前衝刺 📚
          </h2>
          <div style={{ transform: `scale(${s})`, width: '800px', backgroundColor: 'white', padding: '40px', borderRadius: '32px', boxShadow: '0 25px 50px -12px rgba(14, 165, 233, 0.2)', textAlign: 'left', border: '4px solid white', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '32px', right: '32px', fontSize: '60px', transform: isBookmarked ? 'scale(1.2)' : 'scale(1)', transition: 'transform 0.3s', color: isBookmarked ? '#f59e0b' : '#cbd5e1' }}>
              {isBookmarked ? '🔖' : '📑'}
            </div>
            {isBookmarked && <div style={{ position: 'absolute', top: '-24px', right: '32px', backgroundColor: '#f59e0b', color: 'white', padding: '8px 24px', borderRadius: '9999px', fontSize: '18px', fontWeight: 900, boxShadow: '0 10px 15px rgba(245,158,11,0.2)' }}>已加入收藏夾！</div>}
            <h3 style={{ fontSize: '30px', fontWeight: 900, marginBottom: '24px', width: '80%', color: '#0f172a' }}>【神級筆記】傅立葉轉換的直觀理解與考題破解法</h3>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
              <div style={{ backgroundColor: '#f0f9ff', padding: '8px 16px', borderRadius: '8px', fontWeight: 'bold', color: '#0ea5e9' }}>#工程數學</div>
              <div style={{ backgroundColor: '#f0f9ff', padding: '8px 16px', borderRadius: '8px', fontWeight: 'bold', color: '#0ea5e9' }}>#必考題型</div>
            </div>
          </div>
        </div>
      );
    }

    // 23s - 27s: Leaderboard
    if (frame < 810) {
      const s1 = getSpring(690);
      const s2 = getSpring(700);
      const s3 = getSpring(710);
      return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', marginTop: '40px' }}>
          <h2 style={{ fontSize: '72px', fontWeight: 900, color: '#0ea5e9', marginBottom: '80px', textShadow: '0 10px 15px rgba(14, 165, 233, 0.2)' }}>
            做個專業的「肝帝」吧！🔥
          </h2>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '24px', height: '320px' }}>
            <div style={{ transform: `scaleY(${s2})`, transformOrigin: 'bottom', width: '192px', backgroundColor: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(10px)', borderTopLeftRadius: '32px', borderTopRightRadius: '32px', height: '60%', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '16px', borderTop: '6px solid #cbd5e1' }}>
              <div style={{ width: '80px', height: '80px', backgroundColor: 'white', borderRadius: '50%', marginTop: '-56px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', border: '4px solid #e2e8f0' }}>🥈</div>
              <div style={{ marginTop: '16px', fontWeight: 900, fontSize: '20px', color: '#0f172a' }}>Elena</div>
              <div style={{ color: '#64748b', fontWeight: 'bold' }}>1200 pt</div>
            </div>
            <div style={{ transform: `scaleY(${s1})`, transformOrigin: 'bottom', width: '224px', backgroundColor: 'rgba(14, 165, 233, 0.15)', backdropFilter: 'blur(10px)', borderTopLeftRadius: '32px', borderTopRightRadius: '32px', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '16px', borderTop: '6px solid #fde047', boxShadow: '0 25px 50px -12px rgba(14, 165, 233, 0.2)', position: 'relative', zIndex: 10 }}>
              <div style={{ width: '96px', height: '96px', backgroundColor: 'white', borderRadius: '50%', marginTop: '-64px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px', border: '4px solid #fef08a' }}>👑</div>
              <div style={{ marginTop: '24px', fontWeight: 900, fontSize: '24px', color: '#0ea5e9' }}>Julian</div>
              <div style={{ color: '#ca8a04', fontWeight: 900, fontSize: '20px' }}>2500 pt</div>
            </div>
            <div style={{ transform: `scaleY(${s3})`, transformOrigin: 'bottom', width: '192px', backgroundColor: 'rgba(255, 237, 213, 0.8)', backdropFilter: 'blur(10px)', borderTopLeftRadius: '32px', borderTopRightRadius: '32px', height: '45%', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '16px', borderTop: '6px solid #fdba74' }}>
              <div style={{ width: '80px', height: '80px', backgroundColor: 'white', borderRadius: '50%', marginTop: '-56px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', border: '4px solid #fed7aa' }}>🥉</div>
              <div style={{ marginTop: '16px', fontWeight: 900, fontSize: '20px', color: '#0f172a' }}>Vincent</div>
              <div style={{ color: '#64748b', fontWeight: 'bold' }}>850 pt</div>
            </div>
          </div>
        </div>
      );
    }

    // 27s - 30s: Outro
    const s = getSpring(810);
    return (
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', transform: `scale(${s})` }}>
        <div style={{ width: '192px', height: '192px', backgroundColor: '#0ea5e9', borderRadius: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '96px', marginBottom: '48px', boxShadow: '0 25px 50px -12px rgba(14, 165, 233, 0.4)', border: '8px solid white' }}>📖</div>
        <h6 style={{ fontSize: '128px', fontWeight: 900, letterSpacing: '-0.05em', color: '#0f172a', textShadow: '0 20px 25px rgba(0, 0, 0, 0.05)' }}>有問必答</h6>
        <p style={{ fontSize: '36px', color: '#0ea5e9', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.5em', marginTop: '32px', backgroundColor: 'rgba(255, 255, 255, 0.7)', padding: '8px 32px', borderRadius: '9999px' }}>Academic Atelier</p>
        <p style={{ marginTop: '64px', fontSize: '30px', color: '#475569', fontWeight: 'bold' }}>立刻加入，拯救你的期末考 🚀</p>
      </div>
    );
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#f0f9ff', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', fontFamily: 'ui-rounded, "SF Pro Rounded", "Hiragino Maru Gothic ProN", "M PLUS Rounded 1c", "Nunito", sans-serif' }}>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@400;700;900&family=Nunito:wght@400;700;900&display=swap');
          * { font-family: inherit !important; }
        `}
      </style>
      
      {/* Background Music */}
      <Audio src={staticFile('bgm.mp3')} volume={0.6} />

      {/* Light Blue Mesh Background */}
      <div style={{ position: 'absolute', width: 1500, height: 1500, background: 'radial-gradient(circle, rgba(186, 230, 253, 0.6) 0%, transparent 70%)', filter: 'blur(100px)', top: -400, left: -400, transform: `translate(${Math.cos(frame/40)*150}px, ${Math.sin(frame/40)*150}px)` }} />
      <div style={{ position: 'absolute', width: 1400, height: 1400, background: 'radial-gradient(circle, rgba(191, 219, 254, 0.5) 0%, transparent 70%)', filter: 'blur(100px)', bottom: -400, right: -300, transform: `translate(${Math.sin(frame/45)*200}px, ${Math.cos(frame/45)*200}px)` }} />
      <div style={{ position: 'absolute', width: 1000, height: 1000, background: 'radial-gradient(circle, rgba(221, 214, 254, 0.4) 0%, transparent 70%)', filter: 'blur(100px)', top: '20%', left: '20%', transform: `translate(${Math.cos(frame/50)*100}px, ${Math.sin(frame/50)*100}px)` }} />

      {/* Floating Academic Icons */}
      <div style={{ position: 'absolute', fontSize: '100px', opacity: 0.15, top: '15%', left: '10%', transform: `translateY(${Math.sin(frame/30)*20}px) rotate(${Math.cos(frame/40)*10}deg)` }}>🎓</div>
      <div style={{ position: 'absolute', fontSize: '120px', opacity: 0.15, bottom: '20%', left: '15%', transform: `translateY(${Math.cos(frame/35)*25}px) rotate(${Math.sin(frame/35)*15}deg)` }}>📖</div>
      <div style={{ position: 'absolute', fontSize: '90px', opacity: 0.15, top: '25%', right: '15%', transform: `translateY(${Math.sin(frame/25)*30}px) rotate(${Math.cos(frame/25)*20}deg)` }}>🏅</div>
      <div style={{ position: 'absolute', fontSize: '110px', opacity: 0.15, bottom: '15%', right: '10%', transform: `translateY(${Math.cos(frame/45)*20}px) rotate(${Math.sin(frame/45)*10}deg)` }}>💡</div>
      
      <div style={{ position: 'relative', zIndex: 10, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {renderScene()}
      </div>
    </AbsoluteFill>
  );
};
