import { createElement, useCallback, useEffect, useState } from 'react'
import './App.css'
import AppView from './AppView.jsx'
import LoginPage from './LoginPage.jsx'
import RegisterPage from './RegisterPage.jsx'

function App() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [token, setToken] = useState(() => localStorage.getItem('token') || '')
  const [authMode, setAuthMode] = useState('login')

  const fetchTasks = useCallback(async () => {
    if (!token) {
      setTasks([])
      setLoading(false)
      return
    }

    try {
      setError('')
      setLoading(true)
      const res = await fetch('http://localhost:5000/api/tasks', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (res.status === 401) {
        localStorage.removeItem('token')
        setToken('')
        setAuthMode('login')
        throw new Error('Сессия истекла, войдите снова')
      }

      const data = await res.json()
      setTasks(data)
    } catch (loadError) {
      setError(loadError.message || 'Ошибка загрузки задач')
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    fetchTasks()
  }, [fetchTasks])

  const handleDeleteTask = async (id) => {
    if (!id) {
      setError('Некорректный идентификатор задачи')
      return
    }

    try {
      const res = await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!res.ok) {
        throw new Error('Не удалось удалить задачу')
      }

      await res.json()
      await fetchTasks()
    } catch (err) {
      setError(err.message || 'Ошибка удаления задачи')
    }
  }

  const addTask = async () => {
    const trimmedInput = input.trim()
    if (!trimmedInput) return

    try {
      setError('')
      console.log('Sending:', input)
      const response = await fetch('http://localhost:5000/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: trimmedInput,
        }),
      })

      if (!response.ok) {
        throw new Error('Не удалось добавить задачу')
      }

      await response.json()
      await fetchTasks()
      setInput('')
    } catch (addError) {
      console.log('POST /api/tasks error:', addError)
      setError(addError.message || 'Ошибка при добавлении задачи')
    }
  }

  const handleToggleTask = async (task) => {
    try {
      setError('')
      const id = task._id
      const newValue = Boolean(!task.completed)
      const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          completed: newValue,
        }),
      })

      if (!response.ok) {
        throw new Error('Не удалось обновить задачу')
      }

      await response.json()
      await fetchTasks()
    } catch (toggleError) {
      console.log('PUT /api/tasks/:id error:', toggleError)
      setError(toggleError.message || 'Ошибка при обновлении задачи')
    }
  }

  const handleAuthSuccess = (newToken) => {
    setToken(newToken)
    setAuthMode('login')
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setToken('')
    setTasks([])
    setInput('')
    setAuthMode('login')
  }

  if (!token) {
    if (authMode === 'register') {
      return createElement(RegisterPage, {
        onSwitchToLogin: () => setAuthMode('login'),
        onRegisterSuccess: handleAuthSuccess,
      })
    }

    return createElement(LoginPage, {
      onSwitchToRegister: () => setAuthMode('register'),
      onLoginSuccess: handleAuthSuccess,
    })
  }

  return createElement(AppView, {
    tasks,
    input,
    loading,
    error,
    onInputChange: setInput,
    onAddTask: addTask,
    onToggleTask: handleToggleTask,
    onDeleteTask: handleDeleteTask,
    onLogout: handleLogout,
  })
}

export default App
