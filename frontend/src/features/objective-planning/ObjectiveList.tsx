import type { Objective } from '../../types'

interface Props {
  objectives: Objective[]
}

export function ObjectiveList({ objectives }: Props) {
  if (objectives.length === 0) {
    return <p className="text-gray-400 italic text-sm">No objectives found.</p>
  }
  return (
    <ul className="space-y-3">
      {objectives.map(obj => (
        <li key={obj.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md border border-gray-100">
          <div className="flex items-center">
            <div className={`w-2 h-2 rounded-full mr-3 ${
                obj.status === 'Approved' ? 'bg-green-500' : 
                obj.status === 'Rejected' ? 'bg-red-500' : 
                'bg-yellow-500'
            }`}></div>
            <div>
                <div className="text-gray-800 font-medium text-sm">{obj.title}</div>
                <div className="text-xs text-gray-500">{obj.status}</div>
            </div>
          </div>
          <div className="text-indigo-600 font-bold text-sm">{obj.weight}%</div>
        </li>
      ))}
    </ul>
  )
}