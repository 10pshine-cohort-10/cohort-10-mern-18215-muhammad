import './Login.css'

function Login({ onLogin, onSwitch }) {
  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    onLogin(formData.get('email').trim())
  }

  function handleSwitch(event) {
    event.preventDefault()
    onSwitch()
  }

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-heading">
        <div className="login-card__brand">
          <span className="login-card__brand-mark" aria-hidden="true">
            N
          </span>
          <span>Notes App</span>
        </div>
        <h1 className="login-card__title" id="login-heading">
          Login
        </h1>
        <form className="login-form" onSubmit={handleSubmit}>
          <label className="login-form__field">
            Email
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
            />
          </label>
          <label className="login-form__field">
            Password
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              required
            />
          </label>
          <button className="login-form__submit" type="submit">
            Login
          </button>
        </form>
        <p className="login-card__switch">
          Don&apos;t have an account?{' '}
          <a href="#signup" onClick={handleSwitch}>
            Sign up
          </a>
        </p>
      </section>
    </main>
  )
}

export default Login
