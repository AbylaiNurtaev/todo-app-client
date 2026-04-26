function AppView({
  tasks,
  input,
  loading,
  error,
  onInputChange,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onLogout,
  recentlyAddedTaskId,
  onTaskAnimationEnd,
  theme,
  onToggleTheme,
}) {
  const isAddDisabled = !input.trim()
  const handleVoiceInput = () => {
    const SpeechRecognition = window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      alert('Голосовой ввод не поддерживается')
      return
    }

    const recognition = new SpeechRecognition()
    recognition.lang = 'ru-RU'
    recognition.interimResults = false
    recognition.maxAlternatives = 1

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript?.trim() || ''
      if (transcript) {
        onInputChange(transcript)
      }
    }

    recognition.start()
  }

  return (
    <main className={`container theme-${theme}`}>
      <section className="todo-card">
        <div className="header-row">
          <h1>Todo App</h1>
          <div className="header-actions">
            <button
              type="button"
              className="theme-btn"
              onClick={onToggleTheme}
              aria-label="Переключить тему"
            >
              {theme === 'light' ? 'Темная тема' : 'Светлая тема'}
            </button>
            <button type="button" className="logout-btn" onClick={onLogout}>
              Logout
            </button>
          </div>
        </div>

        <div className="task-form">
          <input
            type="text"
            placeholder="Введите задачу"
            value={input}
            onChange={(event) => onInputChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !isAddDisabled) {
                onAddTask()
              }
            }}
          />
          <button type="button" onClick={onAddTask} disabled={isAddDisabled}>
            Добавить
          </button>
          <button type="button" onClick={handleVoiceInput} aria-label="Голосовой ввод">
            🎤
          </button>
        </div>

        {loading && (
          <div className="loader-wrap">
            <span className="loader" />
            <p className="info-text">Загрузка задач...</p>
          </div>
        )}
        {error && <p className="error-text">{error}</p>}

        {!loading && (
          <div className="task-list">
            {tasks.length === 0 && <p className="empty-text">Нет задач</p>}
            {tasks.map((task) => (
              <div
                key={task._id ?? task.id}
                className={`task-item ${task.completed ? 'task-item-completed' : ''} ${(task._id ?? task.id) === recentlyAddedTaskId ? 'task-item-new' : ''}`}
                onAnimationEnd={onTaskAnimationEnd}
              >
                <label className="task-label">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggleTask(task)}
                  />
                  <span
                    className={task.completed ? 'task-title completed' : 'task-title'}
                  >
                    {task.title}
                  </span>
                </label>
                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => onDeleteTask(task._id ?? task.id)}
                  aria-label="Удалить задачу"
                >
                  <span aria-hidden="true">🗑</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default AppView
