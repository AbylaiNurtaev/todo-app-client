import { useState } from 'react'

function LoginPage({ onSwitchToRegister, onLoginSuccess, theme, onToggleTheme }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    const trimmedEmail = email.trim()
    const trimmedPassword = password.trim()
    if (!trimmedEmail || !trimmedPassword) {
      setError('Заполните email и пароль')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: trimmedEmail, password: trimmedPassword }),
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.message || 'Ошибка входа')
      }

      localStorage.setItem('token', data.token)
      onLoginSuccess(data.token)
    } catch (submitError) {
      if (submitError?.name === 'TypeError') {
        setError('Сервер недоступен. Запустите backend на порту 5000.')
      } else {
        setError(submitError.message || 'Ошибка входа')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className={`container theme-${theme}`}>
      <section className="todo-card auth-card">
        <div className="header-row">
          <h1>Вход</h1>
          <button type="button" className="theme-btn" onClick={onToggleTheme}>
            {theme === 'light' ? 'Темная тема' : 'Светлая тема'}
          </button>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="input-with-icon">
            <span className="field-icon" aria-hidden="true">
              @
            </span>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label className="input-with-icon">
            <span className="field-icon" aria-hidden="true">
              *
            </span>
            <input
              type="password"
              placeholder="Пароль"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          <button type="submit" disabled={loading}>
            {loading ? 'Входим...' : 'Войти'}
          </button>
        </form>
        {error && <p className="error-text">{error}</p>}
        <p className="auth-switch">
          Нет аккаунта?{' '}
          <button type="button" className="text-btn" onClick={onSwitchToRegister}>
            Зарегистрироваться
          </button>
        </p>
      </section>
    </main>
  )
}

export default LoginPage
