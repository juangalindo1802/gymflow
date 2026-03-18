import { Outlet } from 'react-router-dom'
import PublicFooter from '../components/layout/PublicFooter'
import PublicNavbar from '../components/layout/PublicNavbar'

function PublicLayout() {
  return (
    <div className="app-shell">
      <PublicNavbar />
      <Outlet />
      <PublicFooter />
    </div>
  )
}

export default PublicLayout
