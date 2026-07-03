/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface FocusSessionRecord {
  id: string
  goal: string | null
  study_buddy: string | null
  duration_planned: number
  duration_actual: number
  completed: boolean
  xp_earned: number
  created_at: string
}
