import { useState } from 'react'

function RegisterPage({ onSwitchToLogin, onRegisterSuccess }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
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
        body: JSON.stringify({ email, password }),
      })

      const loginData = await loginResponse.json()
      if (!loginResponse.ok) {
        throw new Error(loginData.message || 'Ошибка входа после регистрации')
      }

      localStorage.setItem('token', loginData.token)
      onRegisterSuccess(loginData.token)
    } catch (submitError) {
      setError(submitError.message || 'Ошибка регистрации')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="container">
      <section className="todo-card auth-card">
        <h1>Register</h1>
        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Loading...' : 'Register'}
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
