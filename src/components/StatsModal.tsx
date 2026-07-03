import { X, TrendingUp } from 'lucide-react'
import { StatsPanel } from './StatsPanel'

interface StatsModalProps {
  onClose: () => void
}

export const StatsModal = ({ onClose }: StatsModalProps) => {
  return (
    <div
      className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-gray-900 text-white rounded-2xl w-full max-w-lg max-h-[85vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800 shrink-0">
          <div className="flex items-center gap-2">
            <TrendingUp size={18} className="text-green-400" />
            <h2 className="text-lg font-bold">My Stats</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-800 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          <StatsPanel dark />
        </div>
      </div>
    </div>
  )
}
