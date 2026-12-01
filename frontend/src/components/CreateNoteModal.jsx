import { useState } from 'react'
import RichTextEditor from './RichTextEditor'
import { getRichTextText, sanitizeRichText } from '../utils/richText'
import './CreateNoteModal.css'

function CreateNoteModal({ onSave, onCancel }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const trimmedTitle = title.trim()
    const safeContent = sanitizeRichText(content)

    if (!trimmedTitle || !getRichTextText(safeContent).trim()) {
      return
    }

    onSave({ title: trimmedTitle, content: safeContent })
  }

  return (
    <div className="create-note-modal__backdrop">
      <section
        className="create-note-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-note-modal-title"
      >
        <h2 className="create-note-modal__title" id="create-note-modal-title">
          Create a note
        </h2>

        <form className="create-note-modal__form" onSubmit={handleSubmit}>
          <label className="create-note-modal__field">
            <span>Title</span>
            <input
              autoFocus
              required
              maxLength={120}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Note title"
            />
          </label>

          <div className="create-note-modal__field">
            <span>Content</span>
            <RichTextEditor
              value={content}
              onChange={setContent}
              placeholder="Write your note"
            />
          </div>

          <div className="create-note-modal__actions">
            <button
              className="create-note-modal__cancel"
              type="button"
              onClick={onCancel}
            >
              Cancel
            </button>
            <button className="create-note-modal__save" type="submit">
              Save
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default CreateNoteModal