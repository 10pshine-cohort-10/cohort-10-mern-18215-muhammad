import './CreateNoteButton.css'

function CreateNoteButton({ onClick }) {
  return (
    <button className="create-note-button" type="button" onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 5v14M5 12h14" />
      </svg>
      <span>Create Note</span>
    </button>
  )
}

export default CreateNoteButton