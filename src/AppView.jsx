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
}) {
  return (
    <main className="container">
      <section className="todo-card">
        <div className="header-row">
          <h1>Todo App</h1>
          <button type="button" className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>

        <div className="task-form">
          <input
            type="text"
            placeholder="Введите задачу"
            value={input}
            onChange={(event) => onInputChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                onAddTask()
              }
            }}
          />
          <button type="button" onClick={onAddTask}>
            Добавить
          </button>
        </div>

        {loading && <p className="info-text">Загрузка...</p>}
        {error && <p className="error-text">{error}</p>}

        {!loading && (
          <div className="task-list">
            {tasks.map((task) => (
              <div key={task._id ?? task.id} className="task-item">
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
                >
                  Delete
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
