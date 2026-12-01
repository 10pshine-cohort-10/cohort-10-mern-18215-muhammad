import { useState } from 'react'
import './Profile.css'

function getInitials(user) {
  const initials = user.name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  return initials || user.email[0]?.toUpperCase() || '?'
}

function Profile({ user, onSave }) {
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState(user.name)
  const [email, setEmail] = useState(user.email)

  function handleEdit() {
    setName(user.name)
    setEmail(user.email)
    setIsEditing(true)
  }

  function handleSave(event) {
    event.preventDefault()
    onSave({ name: name.trim(), email: email.trim() })
    setIsEditing(false)
  }

  function handleCancel() {
    setName(user.name)
    setEmail(user.email)
    setIsEditing(false)
  }

  return (
    <section className="profile-content" aria-labelledby="profile-heading">
      <div className="profile-content__heading">
        <h2 id="profile-heading">My Profile</h2>
      </div>

      <div className="profile-card">
        <div className="profile-card__avatar" aria-hidden="true">
          {getInitials(user)}
        </div>
        {isEditing ? (
          <form className="profile-card__form" onSubmit={handleSave}>
            <label className="profile-card__field">
              Name
              <input
                type="text"
                name="name"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </label>
            <label className="profile-card__field">
              Email
              <input
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </label>
            <div className="profile-card__actions">
              <button className="profile-card__save" type="submit">
                Save
              </button>
              <button
                className="profile-card__cancel"
                type="button"
                onClick={handleCancel}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="profile-card__details">
              <h3 className="profile-card__name">{user.name || 'Name not provided'}</h3>
              <p className="profile-card__email">{user.email}</p>
            </div>
            <button
              className="profile-card__edit"
              type="button"
              onClick={handleEdit}
            >
              Edit Profile
            </button>
          </>
        )}
      </div>
    </section>
  )
}

export default Profile
