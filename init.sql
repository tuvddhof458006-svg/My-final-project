-- Create tables for the Q&A application

-- 1. Profiles (linked to auth.users)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  name text not null,
  role text,
  avatar text,
  is_expert boolean default false,
  bio text,
  age integer,
  occupation text,
  specialty text,
  points integer default 0,
  questions_asked integer default 0,
  answers_provided integer default 0,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Questions
create table if not exists public.questions (
  id uuid default gen_random_uuid() primary key,
  author_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  description text not null,
  category text not null check (category in ('math', 'coding', 'science', 'art', 'language')),
  image_url text,
  ai_analysis text,
  votes integer default 0,
  views integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Answers
create table if not exists public.answers (
  id uuid default gen_random_uuid() primary key,
  question_id uuid references public.questions(id) on delete cascade not null,
  author_id uuid references public.profiles(id) on delete cascade not null,
  content text not null,
  votes integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. Notifications
create table if not exists public.notifications (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  from_user_id uuid references public.profiles(id) on delete cascade not null,
  type text not null check (type in ('like', 'bookmark', 'reply')),
  target_id uuid not null,
  target_title text not null,
  is_read boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.questions enable row level security;
alter table public.answers enable row level security;
alter table public.notifications enable row level security;

-- Create RLS Policies (using DO block to avoid 'already exists' errors)
do $$
begin
  -- Profiles
  if not exists (select 1 from pg_policies where policyname = 'Public profiles are viewable by everyone') then
    create policy "Public profiles are viewable by everyone" on public.profiles for select using (true);
  end if;
  if not exists (select 1 from pg_policies where policyname = 'Users can update own profile') then
    create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
  end if;

  -- Questions
  if not exists (select 1 from pg_policies where policyname = 'Questions are viewable by everyone') then
    create policy "Questions are viewable by everyone" on public.questions for select using (true);
  end if;
  if not exists (select 1 from pg_policies where policyname = 'Authenticated users can create questions') then
    create policy "Authenticated users can create questions" on public.questions for insert with check (auth.role() = 'authenticated');
  end if;
  if not exists (select 1 from pg_policies where policyname = 'Users can update own questions') then
    create policy "Users can update own questions" on public.questions for update using (auth.uid() = author_id);
  end if;
  if not exists (select 1 from pg_policies where policyname = 'Users can delete own questions') then
    create policy "Users can delete own questions" on public.questions for delete using (auth.uid() = author_id);
  end if;

  -- Answers
  if not exists (select 1 from pg_policies where policyname = 'Answers are viewable by everyone') then
    create policy "Answers are viewable by everyone" on public.answers for select using (true);
  end if;
  if not exists (select 1 from pg_policies where policyname = 'Authenticated users can create answers') then
    create policy "Authenticated users can create answers" on public.answers for insert with check (auth.role() = 'authenticated');
  end if;
  if not exists (select 1 from pg_policies where policyname = 'Users can update own answers') then
    create policy "Users can update own answers" on public.answers for update using (auth.uid() = author_id);
  end if;
  if not exists (select 1 from pg_policies where policyname = 'Users can delete own answers') then
    create policy "Users can delete own answers" on public.answers for delete using (auth.uid() = author_id);
  end if;

  -- Notifications
  if not exists (select 1 from pg_policies where policyname = 'Users can view own notifications') then
    create policy "Users can view own notifications" on public.notifications for select using (auth.uid() = user_id);
  end if;
  if not exists (select 1 from pg_policies where policyname = 'Users can update own notifications') then
    create policy "Users can update own notifications" on public.notifications for update using (auth.uid() = user_id);
  end if;
end
$$;

-- Function to handle new user signup (using OR REPLACE)
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, name, avatar)
  values (new.id, new.raw_user_meta_data->>'name', new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger to call the function on signup (Drop first if exists)
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

