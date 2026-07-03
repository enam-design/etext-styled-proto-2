import { useEffect, useState } from 'react'
import { Flame, Trophy, Clock, Target, Zap, TrendingUp } from 'lucide-react'
import { supabase, FocusSessionRecord } from '../lib/supabase'
import { getLevel, getLevelProgress, getLevelTitle, calcStreak, formatDuration } from '../lib/stats'

interface AggregateStats {
  totalSessions: number
  completedSessions: number
  totalXP: number
  totalFocusSeconds: number
  streak: number
  level: number
  levelTitle: string
  levelProgress: { current: number; next: number | null; percent: number }
  recentSessions: FocusSessionRecord[]
}

const buddyEmoji = (buddy?: string | null) =>
  buddy === 'bunny' ? '🐰' : buddy === 'cat' ? '🐱' : buddy === 'dog' ? '🐶' : '🎯'

export const StatsPanel = ({ dark = false }: { dark?: boolean }) => {
  const [stats, setStats] = useState<AggregateStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchStats = async () => {
      const { data, error: fetchError } = await supabase
        .from('focus_sessions')
        .select('*')
        .order('created_at', { ascending: false })

      if (fetchError) {
        setError('Failed to load stats.')
        setLoading(false)
        return
      }

      const sessions: FocusSessionRecord[] = data ?? []
      const totalXP = sessions.reduce((sum, s) => sum + s.xp_earned, 0)
      const totalFocusSeconds = sessions.reduce((sum, s) => sum + s.duration_actual, 0)
      const level = getLevel(totalXP)

      setStats({
        totalSessions: sessions.length,
        completedSessions: sessions.filter(s => s.completed).length,
        totalXP,
        totalFocusSeconds,
        streak: calcStreak(sessions),
        level,
        levelTitle: getLevelTitle(level),
        levelProgress: getLevelProgress(totalXP),
        recentSessions: sessions.slice(0, 10),
      })
      setLoading(false)
    }

    fetchStats()
  }, [])

  const text = dark ? 'text-white' : 'text-gray-900'
  const sub = dark ? 'text-gray-400' : 'text-gray-500'
  const card = dark ? 'bg-gray-800' : 'bg-gray-100'
  const cardHighlight = dark ? 'bg-orange-500/20 border border-orange-500/30' : 'bg-orange-50 border border-orange-200'

  if (loading) return <div className={`flex items-center justify-center py-12 ${sub}`}>Loading...</div>
  if (error) return <div className="flex items-center justify-center py-12 text-red-400">{error}</div>
  if (!stats) return null

  return (
    <div className="space-y-4">
      {/* Level card */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-xl p-4 text-white">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-xs uppercase tracking-widest text-white/60 mb-0.5">Level {stats.level}</div>
            <div className="text-xl font-bold">{stats.levelTitle}</div>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center shrink-0">
            <Trophy size={22} className="text-yellow-300" />
          </div>
        </div>
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="text-white/70">{stats.totalXP} XP total</span>
          {stats.levelProgress.next !== null && (
            <span className="text-white/70">{stats.levelProgress.next} XP to next level</span>
          )}
        </div>
        <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-yellow-300 to-amber-400 transition-all duration-700"
            style={{ width: `${stats.levelProgress.percent}%` }}
          />
        </div>
      </div>

      {/* Quick stats grid */}
      <div className="grid grid-cols-2 gap-2">
        <StatCard icon={<Flame size={16} className="text-orange-400" />} label="Day Streak" value={`${stats.streak}d`} highlight={stats.streak > 0} cardCls={stats.streak > 0 ? cardHighlight : card} textCls={text} subCls={sub} />
        <StatCard icon={<Zap size={16} className="text-yellow-500" />} label="Total XP" value={`${stats.totalXP}`} cardCls={card} textCls={text} subCls={sub} />
        <StatCard icon={<Target size={16} className="text-green-500" />} label="Sessions" value={`${stats.totalSessions}`} sub={`${stats.completedSessions} finished`} cardCls={card} textCls={text} subCls={sub} />
        <StatCard icon={<Clock size={16} className="text-blue-500" />} label="Focus Time" value={formatDuration(stats.totalFocusSeconds)} cardCls={card} textCls={text} subCls={sub} />
      </div>

      {/* Completion rate */}
      {stats.totalSessions > 0 && (
        <div className={`${card} rounded-xl p-3`}>
          <div className="flex items-center justify-between mb-1.5">
            <span className={`text-xs ${sub}`}>Completion Rate</span>
            <span className={`text-xs font-semibold ${text}`}>
              {Math.round((stats.completedSessions / stats.totalSessions) * 100)}%
            </span>
          </div>
          <div className={`h-1.5 ${dark ? 'bg-gray-700' : 'bg-gray-200'} rounded-full overflow-hidden`}>
            <div
              className="h-full bg-gradient-to-r from-green-400 to-emerald-500"
              style={{ width: `${Math.round((stats.completedSessions / stats.totalSessions) * 100)}%` }}
            />
          </div>
        </div>
      )}

      {/* Recent sessions */}
      {stats.recentSessions.length > 0 && (
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <TrendingUp size={14} className="text-green-500" />
            <span className={`text-xs font-semibold uppercase tracking-wider ${sub}`}>Recent Sessions</span>
          </div>
          <div className="space-y-1.5">
            {stats.recentSessions.map((session) => (
              <div key={session.id} className={`flex items-center gap-2.5 ${card} rounded-lg px-3 py-2`}>
                <span className="text-base">{buddyEmoji(session.study_buddy)}</span>
                <div className="flex-1 min-w-0">
                  <div className={`text-xs font-medium truncate ${text}`}>
                    {session.goal || 'Free session'}
                  </div>
                  <div className={`text-[11px] ${sub}`}>
                    {formatDuration(session.duration_actual)} &middot;{' '}
                    {new Date(session.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  </div>
                </div>
                <div className="flex flex-col items-end shrink-0">
                  <span className="text-[11px] font-semibold text-yellow-500">+{session.xp_earned} XP</span>
                  <span className={`text-[10px] ${session.completed ? 'text-green-500' : sub}`}>
                    {session.completed ? 'Done' : 'Partial'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {stats.totalSessions === 0 && (
        <div className={`text-center py-10 ${sub}`}>
          <Target size={36} className="mx-auto mb-2 opacity-30" />
          <p className="text-sm">No sessions yet.</p>
          <p className="text-xs mt-1 opacity-60">Start a focus session to earn XP!</p>
        </div>
      )}
    </div>
  )
}

const StatCard = ({
  icon, label, value, sub, highlight: _h, cardCls, textCls, subCls
}: {
  icon: React.ReactNode
  label: string
  value: string
  sub?: string
  highlight?: boolean
  cardCls: string
  textCls: string
  subCls: string
}) => (
  <div className={`rounded-xl p-3 flex flex-col gap-1 ${cardCls}`}>
    <div className="flex items-center gap-1.5">
      {icon}
      <span className={`text-xs ${subCls}`}>{label}</span>
    </div>
    <div className={`text-lg font-bold ${textCls}`}>{value}</div>
    {sub && <div className={`text-[11px] ${subCls}`}>{sub}</div>}
  </div>
)
