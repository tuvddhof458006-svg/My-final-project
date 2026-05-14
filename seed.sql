-- Seed Data for Q&A Application

-- Note: Since profiles reference auth.users, we typically need real users.
-- However, for expert profiles that are "system" users, we can insert them with fixed UUIDs.
-- Note: These users won't be able to log in unless you create them in Auth,
-- but they will appear in the UI as authors of the mock questions.

DO $$
DECLARE
  julian_id uuid := '00000000-0000-0000-0000-000000000001';
  elena_id uuid := '00000000-0000-0000-0000-000000000002';
  marcus_id uuid := '00000000-0000-0000-0000-000000000003';
  sofia_id uuid := '00000000-0000-0000-0000-000000000004';
  leo_id uuid := '00000000-0000-0000-0000-000000000005';
BEGIN
  -- Insert into auth.users (dummy entries to satisfy foreign key)
  -- We use the supabase internal schema for this. 
  -- Warning: This is a simplified seed. For real login, use the Auth UI.
  INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, recovery_token, email_change_token_new, instance_id)
  VALUES 
    (julian_id, 'julian@example.com', '', now(), '{"provider":"email","providers":["email"]}', '{"name":"Julian V."}', now(), now(), '', '', '', '00000000-0000-0000-0000-000000000000'),
    (elena_id, 'elena@example.com', '', now(), '{"provider":"email","providers":["email"]}', '{"name":"Elena K."}', now(), now(), '', '', '', '00000000-0000-0000-0000-000000000000'),
    (marcus_id, 'marcus@example.com', '', now(), '{"provider":"email","providers":["email"]}', '{"name":"Dr. Marcus Thorne"}', now(), now(), '', '', '', '00000000-0000-0000-0000-000000000000'),
    (sofia_id, 'sofia@example.com', '', now(), '{"provider":"email","providers":["email"]}', '{"name":"Sofia Mendez"}', now(), now(), '', '', '', '00000000-0000-0000-0000-000000000000'),
    (leo_id, 'leo@example.com', '', now(), '{"provider":"email","providers":["email"]}', '{"name":"Leo Chen"}', now(), now(), '', '', '', '00000000-0000-0000-0000-000000000000')
  ON CONFLICT (id) DO NOTHING;

  -- The trigger 'on_auth_user_created' might have already created basic profiles.
  -- We update them with expert info.
  UPDATE public.profiles SET 
    name = 'Julian V.',
    role = '物理與量子理論專家',
    avatar = 'https://api.dicebear.com/7.x/avataaars/svg?seed=Julian',
    is_expert = true,
    bio = '徠梅攪理者物理與愉用數典。有啁乒鉆嘔儔裔拇研鉆合。',
    points = 12450,
    questions_asked = 142,
    answers_provided = 896
  WHERE id = julian_id;

  UPDATE public.profiles SET 
    name = 'Elena K.',
    role = '資深開發者',
    avatar = 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena',
    is_expert = true,
    bio = '專精於分佈式系統與大型圖論算法。致力於推廣高效能編程。',
    points = 18900,
    questions_asked = 45,
    answers_provided = 1205
  WHERE id = elena_id;

  -- Ensure other profiles exist (in case trigger didn't run or conflict happened)
  INSERT INTO public.profiles (id, name, role, avatar, is_expert, points, questions_asked, answers_provided)
  VALUES
    (marcus_id, 'Dr. Marcus Thorne', '物理與量子理論', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus', true, 9800, 12, 534),
    (sofia_id, 'Sofia Mendez', '語言學與拉丁語', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia', true, 4500, 8, 212),
    (leo_id, 'Leo Chen', '全端開發', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Leo', true, 11200, 25, 780)
  ON CONFLICT (id) DO NOTHING;

  -- Insert Questions with Fixed IDs and AI Analysis
  INSERT INTO public.questions (id, author_id, title, description, category, votes, views, ai_analysis, created_at)
  VALUES
    ('00000000-0000-0000-0000-100000000001', julian_id, '如何求解這個涉及球面座標和部分分式的微積分積分？', '在標準量子力學中，從量子行為到經典行為的過渡通常歸因於環境退相干。當我們先考慮更大的...', 'math', 42, 1200, '【核心分析】：此問題涉及多維度積分轉換與代數分解的結合點，難點在於雅可比行列式的正確變換。\n\n【回答大綱】：\n1. 建立球面座標變換方程\n2. 執行部分分式展開\n3. 處理邊界條件\n\n【關鍵知識點】：#雅可比矩陣 #部分分式展開', now() - interval '2 hours'),
    ('00000000-0000-0000-0000-100000000002', elena_id, '為大型稀疏圖實現 A* 搜尋算法的最有效方法是什麼？', '針對這種規模的數據集，您絕對應該轉向使用迭代式廣度優先搜尋 (BFS)...', 'coding', 86, 842, '【核心分析】：大型稀疏圖的效能瓶頸在於優先隊列的維護成本。\n\n【回答大綱】：\n1. 選擇合適的啟發式函數\n2. 使用斐波那契堆優化隊列\n3. 實作內存池管理節點\n\n【關鍵知識點】：#啟發式搜尋 #稀疏矩陣 #優先隊列', now() - interval '5 hours')
  ON CONFLICT (id) DO UPDATE SET ai_analysis = EXCLUDED.ai_analysis;

  -- Insert Answers
  INSERT INTO public.answers (question_id, author_id, content, votes, created_at)
  VALUES
    ('00000000-0000-0000-0000-100000000002', marcus_id, '對於大型稀疏圖，我建議使用二元堆積（Binary Heap）來優化優先隊列。這可以顯著降低 A* 的時間複雜度。', 15, now() - interval '4 hours'),
    ('00000000-0000-0000-0000-100000000003', julian_id, '權重初始化確實是深度學習的核心，Kaiming 初始化在 ReLU 激活函數下表現尤為出色。', 24, now() - interval '10 hours')
  ON CONFLICT DO NOTHING;

  -- Insert Notifications (Example for Julian)
  INSERT INTO public.notifications (user_id, from_user_id, type, target_id, target_title, created_at)
  VALUES
    (julian_id, elena_id, 'like', '00000000-0000-0000-0000-100000000001', '如何求解這個涉及球面座標和部分分式的微積分積分？', now() - interval '5 minutes'),
    (julian_id, marcus_id, 'reply', '00000000-0000-0000-0000-100000000001', '如何求解這個涉及球面座標和部分分式的微積分積分？', now() - interval '20 minutes')
  ON CONFLICT DO NOTHING;

END $$;

