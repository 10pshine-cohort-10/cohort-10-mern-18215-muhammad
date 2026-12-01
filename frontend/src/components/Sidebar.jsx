import { useState } from 'react'
import './Sidebar.css'

const navigationItems = [
  { label: 'Dashboard', href: '#dashboard', page: 'dashboard', icon: 'grid' },
  { label: 'My Notes', href: '#notes', page: 'notes', icon: 'note' },
  { label: 'Profile', href: '#profile', page: 'profile', icon: 'user' },
]

function NavigationIcon({ name }) {
  if (name === 'grid') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="3.5" width="7" height="7" rx="1" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="1" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="1" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="1" />
      </svg>
    )
  }

  if (name === 'note') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 3.5H6.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V9Z" />
        <path d="M14 3.5V9h5.5M8.5 13h7M8.5 16.5h7" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  )
}

function Sidebar({ currentPage, onLogout }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <aside
      className={`notes-sidebar${isMenuOpen ? ' is-open' : ''}`}
      aria-label="Notes App sidebar"
    >
      <div className="notes-sidebar__header">
        <a
          className="notes-sidebar__brand"
          href="#dashboard"
          aria-label="Notes App home"
          onClick={() => setIsMenuOpen(false)}
        >
          <span className="notes-sidebar__brand-mark" aria-hidden="true">
            N
          </span>
          <span>Notes App</span>
        </a>
        <button
          className="notes-sidebar__menu-toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="notes-sidebar-navigation"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <span>{isMenuOpen ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      <nav
        className="notes-sidebar__navigation"
        id="notes-sidebar-navigation"
        aria-label="Main navigation"
      >
        {navigationItems.map((item) => (
          <a
            className={`notes-sidebar__link${currentPage === item.page ? ' is-active' : ''}`}
            href={item.href}
            aria-current={currentPage === item.page ? 'page' : undefined}
            onClick={() => setIsMenuOpen(false)}
            key={item.label}
          >
            <NavigationIcon name={item.icon} />
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      <button
        className="notes-sidebar__logout"
        type="button"
        onClick={() => {
          setIsMenuOpen(false)
          onLogout()
        }}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M10 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H10M14 16.5l4.5-4.5L14 7.5M18.5 12H9" />
        </svg>
        <span>Logout</span>
      </button>
    </aside>
  )
}

export default Sidebar