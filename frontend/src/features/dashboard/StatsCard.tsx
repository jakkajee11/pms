import { ReactNode } from 'react'

interface Props {
  title: string
  value: string | number
  subtext?: string
  icon: ReactNode
  iconColor: string
  iconBg: string
}

export function StatsCard({ title, value, subtext, icon, iconColor, iconBg }: Props) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start justify-between h-full">
      <div className="flex flex-col justify-between h-full">
        <div className="text-slate-500 text-sm font-medium mb-1">{title}</div>
        <div className="text-4xl font-bold text-slate-800 my-2">{value}</div>
        {subtext && <div className="text-slate-400 text-xs mt-auto">{subtext}</div>}
      </div>
      <div className={`p-3 rounded-xl ${iconBg} ${iconColor}`}>
        {icon}
      </div>
    </div>
  )
}
