import { useState } from 'react'

function RegisterPage({ onSwitchToLogin, onRegisterSuccess, theme, onToggleTheme }) {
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
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: trimmedEmail, password: trimmedPassword }),
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.message || 'Ошибка регистрации')
      }

      const loginResponse = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: trimmedEmail, password: trimmedPassword }),
      })

      const loginData = await loginResponse.json()
      if (!loginResponse.ok) {
        throw new Error(loginData.message || 'Ошибка входа после регистрации')
      }

      localStorage.setItem('token', loginData.token)
      onRegisterSuccess(loginData.token)
    } catch (submitError) {
      if (submitError?.name === 'TypeError') {
        setError('Сервер недоступен. Запустите backend на порту 5000.')
      } else {
        setError(submitError.message || 'Ошибка регистрации')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className={`container theme-${theme}`}>
      <section className="todo-card auth-card">
        <div className="header-row">
          <h1>Регистрация</h1>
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
            {loading ? 'Создаем аккаунт...' : 'Зарегистрироваться'}
          </button>
        </form>
        {error && <p className="error-text">{error}</p>}
        <p className="auth-switch">
          Уже есть аккаунт?{' '}
          <button type="button" className="text-btn" onClick={onSwitchToLogin}>
            Войти
          </button>
        </p>
      </section>
    </main>
  )
}

export default RegisterPage
