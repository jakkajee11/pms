export function PendingApprovals() {
  const approvals = [
    { id: 1, name: 'Siriwan P.', info: '5 objectives • 2 hours ago', avatar: '👩' },
    { id: 2, name: 'Thanawat R.', info: '4 objectives • 5 hours ago', avatar: '🧔' },
    { id: 3, name: 'Natthaporn K.', info: '6 objectives • 1 day ago', avatar: '👱' },
  ]

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-slate-800 text-lg">Pending Approvals</h3>
        <span className="bg-orange-400 text-white text-xs font-bold px-2 py-1 rounded-full">3</span>
      </div>
      
      <div className="space-y-4">
        {approvals.map(app => (
          <div key={app.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-xl shadow-sm">
                {app.avatar}
              </div>
              <div>
                <div className="text-sm font-bold text-slate-800">{app.name}</div>
                <div className="text-xs text-slate-500">{app.info}</div>
              </div>
            </div>
            <button className="bg-white border border-slate-200 text-slate-600 text-xs px-4 py-2 rounded-lg font-medium hover:bg-slate-50 transition-colors shadow-sm">
              Review
            </button>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-6 flex items-center justify-center text-slate-600 text-sm font-medium hover:text-slate-800 transition-colors">
        View All Approvals <span className="ml-1">→</span>
      </button>
    </div>
  )
}
