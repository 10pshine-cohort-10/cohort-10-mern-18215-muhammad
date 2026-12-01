import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import CreateNoteButton from './components/CreateNoteButton'
import NotesList from './components/NotesList'
import CreateNoteModal from './components/CreateNoteModal'
import EditNoteModal from './components/EditNoteModal'
import EmptyState from './components/EmptyState'
import Profile from './components/Profile'
import Login from './components/Login'
import Signup from './components/Signup'
import { getRichTextText } from './utils/richText'

const initialNotes = [
  {
    id: 1,
    title: 'Project planning',
    content: 'Outline the main milestones, assign priorities, and review the schedule before the next team check-in.',
    date: 'November 25, 2026',
    dateTime: '2026-11-25',
  },
  {
    id: 2,
    title: 'Reading list',
    content: 'Collect the articles and book chapters to revisit this week, then write down the key ideas from each.',
    date: 'November 22, 2026',
    dateTime: '2026-11-22',
  },
  {
    id: 3,
    title: 'Weekend errands',
    content: 'Pick up groceries, return the library books, and make time to prepare for the week ahead.',
    date: 'November 19, 2026',
    dateTime: '2026-11-19',
  },
]

const notesStorageKey = 'notes-app-notes'
const userStorageKey = 'notes-app-user'

function getCurrentPage() {
  const page = window.location.hash.slice(1)
  return ['notes', 'profile'].includes(page) ? page : 'dashboard'
}

function getInitialNotes() {
  try {
    const storedNotes = window.localStorage.getItem(notesStorageKey)
    if (storedNotes !== null) {
      const parsedNotes = JSON.parse(storedNotes)
      return Array.isArray(parsedNotes) ? parsedNotes : initialNotes
    }
  } catch {
    return initialNotes
  }

  return initialNotes
}

function getInitialUser() {
  try {
    const storedUser = window.localStorage.getItem(userStorageKey)
    if (storedUser !== null) {
      const parsedUser = JSON.parse(storedUser)
      if (
        parsedUser &&
        typeof parsedUser.name === 'string' &&
        typeof parsedUser.email === 'string'
      ) {
        return { name: parsedUser.name, email: parsedUser.email }
      }
    }
  } catch (error) {
    console.error('Unable to load the saved user profile.', error)
  }

  return null
}

function App() {
  const [notes, setNotes] = useState(getInitialNotes)
  const [user, setUser] = useState(getInitialUser)
  const [currentPage, setCurrentPage] = useState(getCurrentPage)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [authPage, setAuthPage] = useState('login')
  const [searchQuery, setSearchQuery] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingNote, setEditingNote] = useState(null)

  useEffect(() => {
    function handleHashChange() {
      setCurrentPage(getCurrentPage())
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(notesStorageKey, JSON.stringify(notes))
    } catch {
      return
    }
  }, [notes])

  useEffect(() => {
    if (!user) {
      return
    }

    try {
      window.localStorage.setItem(
        userStorageKey,
        JSON.stringify({ name: user.name, email: user.email }),
      )
    } catch (error) {
      console.error('Unable to save the user profile.', error)
    }
  }, [user])

  function handleSaveNote(noteDetails) {
    const now = new Date()
    const dateTime = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, '0'),
      String(now.getDate()).padStart(2, '0'),
    ].join('-')

    setNotes((currentNotes) => [
      {
        id: Date.now(),
        ...noteDetails,
        date: now.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
        dateTime,
      },
      ...currentNotes,
    ])
    setIsModalOpen(false)
  }

  function handleUpdateNote(noteId, noteDetails) {
    setNotes((currentNotes) =>
      currentNotes.map((note) =>
        note.id === noteId ? { ...note, ...noteDetails } : note,
      ),
    )
    setEditingNote(null)
  }

  function handleDeleteNote(noteId) {
    setNotes((currentNotes) =>
      currentNotes.filter((note) => note.id !== noteId),
    )
  }

  function handleAuthSuccess() {
    setCurrentPage('dashboard')
    setIsAuthenticated(true)
    if (window.location.hash !== '#dashboard') {
      window.location.hash = 'dashboard'
    }
  }

  function handleSignup(signupUser) {
    setUser(signupUser)
    handleAuthSuccess()
  }

  function handleLogin(email) {
    setUser((currentUser) => {
      if (currentUser?.email.toLowerCase() === email.toLowerCase()) {
        return currentUser
      }

      return { name: '', email }
    })
    handleAuthSuccess()
  }

  function handleLogout() {
    setIsAuthenticated(false)
    setAuthPage('login')
    setCurrentPage('dashboard')
    setIsModalOpen(false)
    setEditingNote(null)
    window.location.hash = 'login'
  }

  const recentNotes = [...notes]
    .sort((firstNote, secondNote) =>
      secondNote.dateTime.localeCompare(firstNote.dateTime),
    )
    .slice(0, 3)
  const normalizedSearchQuery = searchQuery.trim().toLowerCase()
  function matchesSearch(note) {
    if (!normalizedSearchQuery) {
      return true
    }

    const title = String(note.title || '').toLowerCase()
    const content = getRichTextText(note.content).toLowerCase()
    return (
      title.includes(normalizedSearchQuery) ||
      content.includes(normalizedSearchQuery)
    )
  }

  const filteredNotes = notes.filter(matchesSearch)
  const filteredRecentNotes = recentNotes.filter(matchesSearch)

  if (!isAuthenticated) {
    return authPage === 'login' ? (
      <Login
        onLogin={handleLogin}
        onSwitch={() => setAuthPage('signup')}
      />
    ) : (
      <Signup
        onSignup={handleSignup}
        onSwitch={() => setAuthPage('login')}
      />
    )
  }

  return (
    <div className="app-layout">
      <Sidebar currentPage={currentPage} onLogout={handleLogout} />
      <main className="app-main">
        <Navbar
          user={user}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          title={
            currentPage === 'profile'
              ? 'Profile'
              : currentPage === 'notes'
                ? 'My Notes'
                : 'Dashboard'
          }
        />
        {currentPage === 'profile' ? (
          <Profile user={user} onSave={setUser} />
        ) : currentPage === 'notes' ? (
          <section className="dashboard-content" aria-label="My notes">
            <div className="dashboard-content__heading">
              <h2>My Notes</h2>
              <CreateNoteButton onClick={() => setIsModalOpen(true)} />
            </div>
            {filteredNotes.length > 0 ? (
              <NotesList
                notes={filteredNotes}
                onEdit={setEditingNote}
                onDelete={handleDeleteNote}
              />
            ) : normalizedSearchQuery ? (
              <EmptyState
                title="No matching notes"
                message={`No notes match "${searchQuery.trim()}".`}
              />
            ) : (
              <EmptyState />
            )}
          </section>
        ) : (
          <section className="dashboard-content" aria-label="Dashboard">
            <div className="dashboard-content__welcome">
              <h2>Welcome back, {user?.name || 'there'}!</h2>
              <p>Here&apos;s a quick look at your notes.</p>
            </div>
            <div className="dashboard-content__summary">
              <h3>Total notes</h3>
              <p>{notes.length}</p>
            </div>
            <section className="dashboard-content__recent" aria-labelledby="recent-notes-heading">
              <h2 id="recent-notes-heading">Recently created</h2>
              {filteredRecentNotes.length > 0 ? (
                <NotesList notes={filteredRecentNotes} showActions={false} />
              ) : normalizedSearchQuery ? (
                <EmptyState
                  title="No matching notes"
                  message={`No recent notes match "${searchQuery.trim()}".`}
                />
              ) : (
                <EmptyState />
              )}
            </section>
          </section>
        )}
      </main>
      {isModalOpen && (
        <CreateNoteModal
          onSave={handleSaveNote}
          onCancel={() => setIsModalOpen(false)}
        />
      )}
      {editingNote && (
        <EditNoteModal
          note={editingNote}
          onSave={handleUpdateNote}
          onCancel={() => setEditingNote(null)}
        />
      )}
    </div>
  )
}

export default App
