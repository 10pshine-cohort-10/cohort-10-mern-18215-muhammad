import './DeleteNoteButton.css'

function DeleteNoteButton({ noteTitle, onDelete }) {
  return (
    <button
      className="delete-note-button"
      type="button"
      aria-label={`Delete ${noteTitle}`}
      onClick={onDelete}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4.5 7h15M9 7V4.5h6V7m2.5 0-.8 13h-9.4L6.5 7m3.5 3.5v5m4-5v5" />
      </svg>
      <span>Delete</span>
    </button>
  )
}

export default DeleteNoteButton