import './Navbar.css'

function Navbar({ title, user, searchQuery, onSearchChange }) {
  const initials = user?.name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase() || user?.email?.[0]?.toUpperCase() || '?'

  return (
    <header className="notes-navbar">
      <h1 className="notes-navbar__title">{title}</h1>

      <label className="notes-navbar__search">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.8" cy="10.8" r="6.3" />
          <path d="m15.4 15.4 4.1 4.1" />
        </svg>
        <input
          type="search"
          placeholder="Search notes"
          aria-label="Search notes"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>

      <div
        className="notes-navbar__profile"
        aria-label={`Signed in as ${user?.name || user?.email || 'user'}`}
      >
        <span className="notes-navbar__avatar" aria-hidden="true">
          {initials}
        </span>
        <span className="notes-navbar__name">{user?.name || user?.email}</span>
      </div>
    </header>
  )
}

export default Navbar
