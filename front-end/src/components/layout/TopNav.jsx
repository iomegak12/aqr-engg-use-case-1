import { NavLink } from 'react-router-dom'
import HealthBadge from '../ui/HealthBadge'
import ThemeToggle from '../ui/ThemeToggle'
import { useHealth } from '../../hooks/useHealth'

const NAV_LINKS = [
  { to: '/home',      label: 'Home' },
  { to: '/about',     label: 'About' },
  { to: '/customers', label: 'Customers' },
  { to: '/contact',   label: 'Contact' },
  { to: '/settings',  label: 'Settings' },
]

export default function TopNav({ sidebarOpen, onSidebarToggle }) {
  const health = useHealth()

  return (
    <header className="navbar app-topnav sticky-top d-print-none">
      <div className="container-fluid px-3">

        {/* Sidebar toggle */}
        <button
          className="btn btn-icon me-2"
          style={{ color: 'rgba(255,255,255,0.85)', background: 'transparent', border: 'none' }}
          onClick={onSidebarToggle}
          title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          <i
            className={`ti ${sidebarOpen ? 'ti-layout-sidebar-left-collapse' : 'ti-layout-sidebar-left-expand'}`}
            style={{ fontSize: '1.2rem' }}
          />
        </button>

        {/* Brand */}
        <a className="navbar-brand py-0 me-4 text-decoration-none" href="/home">
          <span className="d-flex align-items-center gap-2">
            <i className="ti ti-building" style={{ fontSize: '1.3rem', color: '#fff' }} />
            <span className="brand-text">REDIVAC Customer Portal</span>
          </span>
        </a>

        {/* Desktop nav links */}
        <nav className="d-none d-md-flex align-items-center gap-1 me-auto">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `topnav-link${isActive ? ' active-link' : ''}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right: health badge + theme toggle */}
        <div className="d-flex align-items-center gap-2 ms-2">
          <HealthBadge status={health.status} />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
