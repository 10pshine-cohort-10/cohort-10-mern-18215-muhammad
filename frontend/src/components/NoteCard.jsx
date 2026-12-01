import './NoteCard.css'
import DeleteNoteButton from './DeleteNoteButton'
import { sanitizeRichText } from '../utils/richText'

function NoteCard({
  title,
  content,
  date,
  dateTime,
  onEdit,
  onDelete,
  showActions = true,
}) {
  return (
    <article className="note-card">
      <div className="note-card__header">
        <h3 className="note-card__title">{title}</h3>
        <time className="note-card__date" dateTime={dateTime}>
          {date}
        </time>
      </div>
      <div
        className="note-card__content"
        dangerouslySetInnerHTML={{ __html: sanitizeRichText(content) }}
      />
      {showActions && (
        <div className="note-card__actions">
          <button
            className="note-card__edit"
            type="button"
            aria-label={`Edit ${title}`}
            onClick={onEdit}
          >
            Edit
          </button>
          <DeleteNoteButton noteTitle={title} onDelete={onDelete} />
        </div>
      )}
    </article>
  )
}

export default NoteCard