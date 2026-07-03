/*
# Create focus_sessions table

## Purpose
Tracks every focus session a user starts — whether completed fully or ended early.
Used to compute XP, levels, streaks, and total focus time for the "My Stats" view.

## New Tables

### focus_sessions
Stores one row per session attempt.
- `id` — primary key
- `goal` — optional text the user typed as their session goal
- `study_buddy` — optional buddy chosen ('bunny', 'cat', 'dog', or null)
- `duration_planned` — total planned duration in seconds (e.g. 600 for 10m)
- `duration_actual` — seconds actually spent before session ended
- `completed` — true if the timer ran to zero naturally, false if stopped early
- `xp_earned` — XP awarded for this session
- `created_at` — when the session was recorded

## Security
- RLS enabled; single-tenant app (no sign-in), so policies allow anon + authenticated access.
- USING (true) is intentional: data is shared/public in this single-user context.
*/

CREATE TABLE IF NOT EXISTS focus_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  goal text,
  study_buddy text,
  duration_planned integer NOT NULL,
  duration_actual integer NOT NULL,
  completed boolean NOT NULL DEFAULT false,
  xp_earned integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE focus_sessions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_focus_sessions" ON focus_sessions;
CREATE POLICY "anon_select_focus_sessions" ON focus_sessions FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_focus_sessions" ON focus_sessions;
CREATE POLICY "anon_insert_focus_sessions" ON focus_sessions FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_focus_sessions" ON focus_sessions;
CREATE POLICY "anon_update_focus_sessions" ON focus_sessions FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_focus_sessions" ON focus_sessions;
CREATE POLICY "anon_delete_focus_sessions" ON focus_sessions FOR DELETE
  TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS focus_sessions_created_at_idx ON focus_sessions (created_at DESC);
