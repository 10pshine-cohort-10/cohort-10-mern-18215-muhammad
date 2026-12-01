import { useState } from 'react'
import './Signup.css'

function Signup({ onSignup, onSwitch }) {
  const [passwordError, setPasswordError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    if (formData.get('password') !== formData.get('confirmPassword')) {
      setPasswordError('Passwords do not match.')
      return
    }

    setPasswordError('')
    onSignup({
      name: formData.get('name').trim(),
      email: formData.get('email').trim(),
    })
  }

  function handleSwitch(event) {
    event.preventDefault()
    onSwitch()
  }

  return (
    <main className="signup-page">
      <section className="signup-card" aria-labelledby="signup-heading">
        <div className="signup-card__brand">
          <span className="signup-card__brand-mark" aria-hidden="true">
            N
          </span>
          <span>Notes App</span>
        </div>
        <h1 className="signup-card__title" id="signup-heading">
          Create your account
        </h1>
        <form className="signup-form" onSubmit={handleSubmit}>
          <label className="signup-form__field">
            Name
            <input type="text" name="name" autoComplete="name" required />
          </label>
          <label className="signup-form__field">
            Email
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
            />
          </label>
          <label className="signup-form__field">
            Password
            <input
              type="password"
              name="password"
              autoComplete="new-password"
              minLength={6}
              required
              onChange={() => setPasswordError('')}
            />
          </label>
          <label className="signup-form__field">
            Confirm Password
            <input
              type="password"
              name="confirmPassword"
              autoComplete="new-password"
              minLength={6}
              aria-describedby={passwordError ? 'signup-password-error' : undefined}
              required
              onChange={() => setPasswordError('')}
            />
          </label>
          {passwordError && (
            <p className="signup-form__error" id="signup-password-error" role="alert">
              {passwordError}
            </p>
          )}
          <button className="signup-form__submit" type="submit">
            Signup
          </button>
        </form>
        <p className="signup-card__switch">
          Already have an account?{' '}
          <a href="#login" onClick={handleSwitch}>
            Login
          </a>
        </p>
      </section>
    </main>
  )
}

export default Signup
