import type { Objective } from '../../types'

interface Props {
  objective: Objective
}

export function ObjectiveItem({ objective }: Props) {
  const percentage = objective.progress || (objective.status === 'Draft' ? 0 : 25)
  const isDraft = objective.status === 'Draft'

  return (
    <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 mb-4 flex items-center justify-between hover:shadow-md transition-shadow">
      <div className="flex items-center gap-5">
        <div className={`relative w-12 h-12 flex items-center justify-center rounded-full border-[3px] ${isDraft ? 'border-slate-200 text-slate-400' : 'border-blue-500 text-blue-600'} text-xs font-bold`}>
          {percentage}%
        </div>
        
        <div>
          <div className="text-slate-800 font-semibold text-lg">{objective.title || "Untitled Objective"}</div>
          <div className="text-slate-500 text-sm flex items-center gap-3 mt-1">
            <span>Weight: {objective.weight}%</span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1">🕒 Dec 2026</span>
          </div>
        </div>
      </div>

      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
        isDraft 
          ? 'bg-slate-200 text-slate-600' 
          : 'bg-blue-100 text-blue-600'
      }`}>
        {isDraft ? 'Draft' : 'In Progress'}
      </span>
    </div>
  )
}
