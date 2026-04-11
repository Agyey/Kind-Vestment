-- ============================================================
-- Kind Vest: Row-Level Security (RLS) Policies
-- For Supabase/PostgreSQL when backend is added.
-- ============================================================

-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolios ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trades ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leaderboard ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- USERS: Select own row only
-- ============================================================

CREATE POLICY "users_select_own"
  ON public.users
  FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "users_update_own"
  ON public.users
  FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- No insert policy: user creation handled by auth trigger
-- No delete policy: users cannot self-delete (admin only)

-- ============================================================
-- PORTFOLIOS: Full CRUD on own rows only
-- ============================================================

CREATE POLICY "portfolios_select_own"
  ON public.portfolios
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "portfolios_insert_own"
  ON public.portfolios
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "portfolios_update_own"
  ON public.portfolios
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "portfolios_delete_own"
  ON public.portfolios
  FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================================
-- TRADES: Full CRUD on own rows only
-- ============================================================

CREATE POLICY "trades_select_own"
  ON public.trades
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "trades_insert_own"
  ON public.trades
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "trades_update_own"
  ON public.trades
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "trades_delete_own"
  ON public.trades
  FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================================
-- LEADERBOARD: Read all, write own
-- ============================================================

CREATE POLICY "leaderboard_select_all"
  ON public.leaderboard
  FOR SELECT
  USING (true);

CREATE POLICY "leaderboard_insert_own"
  ON public.leaderboard
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "leaderboard_update_own"
  ON public.leaderboard
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "leaderboard_delete_own"
  ON public.leaderboard
  FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================================
-- CHAT MESSAGES: Read by league, write own
-- ============================================================

CREATE POLICY "chat_select_by_league"
  ON public.chat_messages
  FOR SELECT
  USING (
    league_id IN (
      SELECT league_id FROM public.league_members
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "chat_insert_own"
  ON public.chat_messages
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "chat_update_own"
  ON public.chat_messages
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "chat_delete_own"
  ON public.chat_messages
  FOR DELETE
  USING (auth.uid() = user_id);
