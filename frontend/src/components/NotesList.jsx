import NoteCard from './NoteCard'
import './NotesList.css'

function NotesList({ notes, onEdit, onDelete, showActions = true }) {
  return (
    <section className="notes-list" aria-label="Your notes">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          title={note.title}
          content={note.content}
          date={note.date}
          dateTime={note.dateTime}
          showActions={showActions}
          onEdit={showActions ? () => onEdit(note) : undefined}
          onDelete={showActions ? () => onDelete(note.id) : undefined}
        />
      ))}
    </section>
  )
}

export default NotesList