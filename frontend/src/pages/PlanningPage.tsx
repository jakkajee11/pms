import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Target, CheckSquare, BarChart3, Users, Plus, ArrowRight } from 'lucide-react'
import { getObjectives, submitObjectives } from '../services/objectiveService'
import { ObjectiveForm } from '../features/objective-planning/ObjectiveForm'
import { StatsCard } from '../features/dashboard/StatsCard'
import { ObjectiveItem } from '../features/dashboard/ObjectiveItem'
import { PendingApprovals } from '../features/dashboard/PendingApprovals'
import type { Objective } from '../types'

export function PlanningPage() {
  const queryClient = useQueryClient()
  const [isCreating, setIsCreating] = useState(false)
  
  const { data: objectives = [], isLoading } = useQuery({
    queryKey: ['objectives'],
    queryFn: getObjectives
  })

  const submitMutation = useMutation({
    mutationFn: submitObjectives,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['objectives'] })
      setIsCreating(false)
    },
    onError: (error) => {
        alert(`Error: ${error}`)
    }
  })

  const handleCreate = (data: { title: string; weight: number }) => {
    const newObj: Objective = {
      id: crypto.randomUUID(),
      userId: 'user1',
      title: data.title,
      weight: data.weight,
      description: '',
      progress: 0,
      status: 'Draft'
    }
    submitMutation.mutate([newObj])
  }

  return (
    <div className="p-10">
        {/* Header */}
        <header className="flex justify-between items-end mb-10">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Dashboard</h1>
                <p className="text-slate-500">Welcome back! Here's your performance overview for FY2026.</p>
            </div>
            <button 
                onClick={() => setIsCreating(true)}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold shadow-md shadow-blue-600/20 transition-all active:scale-95"
            >
                <Plus size={20} strokeWidth={2.5} /> New Objective
            </button>
        </header>

        {/* Creating Modal Overlay */}
        {isCreating && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold text-slate-800">Create New Objective</h2>
                        <button onClick={() => setIsCreating(false)} className="text-slate-400 hover:text-slate-600">✕</button>
                    </div>
                    <ObjectiveForm onSubmit={handleCreate} />
                </div>
            </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <StatsCard 
                title="My Objectives" 
                value={objectives.length} 
                subtext="For FY2026"
                icon={<Target size={24} />}
                iconColor="text-blue-600"
                iconBg="bg-blue-50"
            />
            <StatsCard 
                title="Team Members" 
                value="12" 
                subtext="Direct reports"
                icon={<Users size={24} />}
                iconColor="text-cyan-600"
                iconBg="bg-cyan-50"
            />
            <StatsCard 
                title="Pending Approvals" 
                value="3" 
                subtext="Awaiting your review"
                icon={<CheckSquare size={24} />}
                iconColor="text-orange-600"
                iconBg="bg-orange-50"
            />
            <StatsCard 
                title="Average Score" 
                value="3.8" 
                subtext="Team performance"
                icon={<BarChart3 size={24} />}
                iconColor="text-green-600"
                iconBg="bg-green-50"
            />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Objectives List */}
            <div className="xl:col-span-2">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-slate-800">My Objectives</h2>
                    <a href="#" className="text-blue-600 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                        View All <ArrowRight size={16} strokeWidth={2.5} />
                    </a>
                </div>
                
                {isLoading ? (
                    <div className="text-slate-400">Loading objectives...</div>
                ) : objectives.length > 0 ? (
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                        {objectives.map((obj) => (
                            <ObjectiveItem key={obj.id} objective={obj} />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white p-12 rounded-2xl shadow-sm border border-slate-100 text-center flex flex-col items-center gap-4">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300">
                            <Target size={32} />
                        </div>
                        <div>
                            <div className="text-slate-900 font-medium mb-1">No objectives found</div>
                            <div className="text-slate-500 text-sm">Get started by creating your first objective for FY2026.</div>
                        </div>
                    </div>
                )}
            </div>

            {/* Right Sidebar Widgets */}
            <div className="space-y-8">
                <PendingApprovals />
            </div>
        </div>
    </div>
  )
}