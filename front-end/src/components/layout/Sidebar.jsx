import { NavLink } from 'react-router-dom'

const NAV_ITEMS = [
  { to: '/home',      label: 'Home',      icon: 'ti-home' },
  { to: '/about',     label: 'About',     icon: 'ti-user' },
  { to: '/customers', label: 'Customers', icon: 'ti-users' },
  { to: '/contact',   label: 'Contact',   icon: 'ti-mail' },
  { to: '/settings',  label: 'Settings',  icon: 'ti-settings' },
]

export default function Sidebar({ open, onToggle }) {
  return (
    <aside className={`app-sidebar ${open ? 'sidebar-expanded' : 'sidebar-collapsed'}`}>
      {/* Nav links */}
      <nav className="flex-fill pt-2">
        {NAV_ITEMS.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            title={!open ? label : undefined}
            className={({ isActive }) =>
              `sidebar-nav-link${isActive ? ' active' : ''}`
            }
          >
            <span className="sidebar-icon">
              <i className={`ti ${icon}`} />
            </span>
            {open && <span className="sidebar-label">{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Collapse / Expand toggle arrow */}
      <button
        className="sidebar-toggle-btn"
        onClick={onToggle}
        title={open ? 'Collapse sidebar' : 'Expand sidebar'}
      >
        <i
          className={`ti ${open ? 'ti-chevron-left' : 'ti-chevron-right'}`}
          style={{ fontSize: '0.85rem' }}
        />
      </button>
    </aside>
  )
}
