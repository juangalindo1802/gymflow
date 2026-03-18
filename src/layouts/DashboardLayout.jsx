import { Menu } from 'lucide-react'
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import Topbar from '../components/layout/Topbar'

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="app-shell flex min-h-screen">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-h-screen flex-1 flex-col">
        <div className="sticky top-0 z-20 border-b border-white/60 bg-slate-100/88 backdrop-blur-xl">
          <div className="section-grid flex items-center gap-3 py-4">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200/80 bg-white/90 text-slate-700 shadow-sm transition hover:border-brand-200 hover:text-brand-700 lg:hidden"
            >
              <Menu size={20} />
            </button>
            <Topbar
              collapsed={collapsed}
              onToggleCollapse={() => setCollapsed((value) => !value)}
            />
          </div>
        </div>

        <main className="section-grid flex-1 py-6 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
