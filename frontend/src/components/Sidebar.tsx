import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Target, CheckSquare, Users, BarChart3, Settings, ChevronDown } from 'lucide-react'

export function Sidebar() {
  const navItems = [
    { to: '/', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { to: '/objectives', icon: <Target size={20} />, label: 'Objectives' },
    { to: '/approvals', icon: <CheckSquare size={20} />, label: 'Approvals', badge: 3 },
    { to: '/team', icon: <Users size={20} />, label: 'Team' },
    { to: '/reports', icon: <BarChart3 size={20} />, label: 'Reports' },
  ]

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col justify-between h-screen fixed left-0 top-0 z-20 font-medium">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-900/50">
            <Target size={20} />
          </div>
          <div>
            <div className="text-white font-bold leading-tight uppercase tracking-tight">Performance</div>
            <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest text-nowrap">Management System</div>
          </div>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? 'text-white bg-blue-600 shadow-lg shadow-blue-900/20 font-semibold'
                    : 'hover:text-white hover:bg-slate-800'
                }`
              }
            >
              <div className="flex items-center gap-3 flex-1">
                {item.icon}
                {item.label}
              </div>
              {item.badge && (
                <span className="bg-orange-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mt-8">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 px-4">Admin</div>
          <NavLink
            to="/configuration"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? 'text-white bg-blue-600 shadow-lg shadow-blue-900/20 font-semibold'
                  : 'hover:text-white hover:bg-slate-800'
              }`
            }
          >
            <Settings size={20} /> Configuration
          </NavLink>
        </div>
      </div>

      {/* User Profile Section */}
      <div className="p-6 border-t border-slate-800 bg-slate-900/50">
        <div className="flex items-center justify-between group cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-400 rounded-2xl flex items-center justify-center text-xl overflow-hidden shadow-lg border-2 border-slate-800">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Somchai&backgroundColor=ffadad" alt="Somchai" />
            </div>
            <div>
              <div className="text-white font-bold text-sm tracking-tight">Somchai K.</div>
              <div className="text-slate-500 text-xs">Engineering Manager</div>
            </div>
          </div>
          <ChevronDown size={16} className="text-slate-500 group-hover:text-white transition-colors" />
        </div>
      </div>
    </aside>
  )
}
