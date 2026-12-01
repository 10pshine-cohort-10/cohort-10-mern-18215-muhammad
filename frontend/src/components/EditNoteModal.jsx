import { useState } from 'react'
import RichTextEditor from './RichTextEditor'
import { getRichTextText, sanitizeRichText } from '../utils/richText'
import './EditNoteModal.css'

function EditNoteModal({ note, onSave, onCancel }) {
  const [title, setTitle] = useState(note.title)
  const [content, setContent] = useState(note.content)

  function handleSubmit(event) {
    event.preventDefault()

    const trimmedTitle = title.trim()
    const safeContent = sanitizeRichText(content)

    if (!trimmedTitle || !getRichTextText(safeContent).trim()) {
      return
    }

    onSave(note.id, { title: trimmedTitle, content: safeContent })
  }

  return (
    <div className="edit-note-modal__backdrop">
      <section
        className="edit-note-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-note-modal-title"
      >
        <h2 className="edit-note-modal__title" id="edit-note-modal-title">
          Edit note
        </h2>

        <form className="edit-note-modal__form" onSubmit={handleSubmit}>
          <label className="edit-note-modal__field">
            <span>Title</span>
            <input
              autoFocus
              required
              maxLength={120}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </label>

          <div className="edit-note-modal__field">
            <span>Content</span>
            <RichTextEditor value={content} onChange={setContent} />
          </div>

          <div className="edit-note-modal__actions">
            <button
              className="edit-note-modal__cancel"
              type="button"
              onClick={onCancel}
            >
              Cancel
            </button>
            <button className="edit-note-modal__save" type="submit">
              Save changes
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default EditNoteModal