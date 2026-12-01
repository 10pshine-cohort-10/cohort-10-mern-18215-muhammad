import './EmptyState.css'

function EmptyState({
  title = 'No notes yet',
  message = 'Create your first note to get started.',
}) {
  return (
    <section className="empty-state" aria-label={title} role="status" aria-live="polite">
      <h3 className="empty-state__title">{title}</h3>
      <p className="empty-state__message">{message}</p>
    </section>
  )
}

export default EmptyState