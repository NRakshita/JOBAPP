import { Outlet, NavLink, Link } from 'react-router-dom'
import { LayoutDashboard, Briefcase, FileText, GraduationCap } from 'lucide-react'

const SIDEBAR_LINKS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/job-tracker', label: 'Job Tracker', icon: Briefcase },
  { to: '/resume-builder', label: 'Resume Builder', icon: FileText },
  { to: '/placement-ready', label: 'Placement Ready', icon: GraduationCap },
]

export function MainLayout() {
  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col shrink-0">
        <div className="p-6 border-b border-gray-200">
          <Link to="/dashboard" className="font-semibold text-gray-900 text-lg">
            Job Platform
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {SIDEBAR_LINKS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/dashboard'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              <Icon className="w-5 h-5 shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Navbar */}
        <header className="h-14 px-6 flex items-center justify-between border-b border-gray-200 bg-white shrink-0">
          <span className="font-medium text-gray-700">Unified Job Platform</span>
          <div className="flex items-center gap-4">
            <NavLink
              to="/dashboard"
              className="text-sm text-gray-600 hover:text-indigo-600"
            >
              Home
            </NavLink>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
