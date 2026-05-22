function TaskItem({ task, deleteTask }) {
  return (
    <li className="task-card">
      <div className="task-info">
        <span className="task-text">{task.text}</span>

        <span
          className={
            task.completed
              ? "task-status completed"
              : "task-status not-completed"
          }
        >
          {task.completed ? "Выполнено" : "Не выполнено"}
        </span>
      </div>

      <button className="delete-btn" onClick={() => deleteTask(task.id)}>
        <svg
          className="trash-icon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M9 3H15L16 5H21V7H3V5H8L9 3Z" fill="currentColor" />
          <path
            d="M6 7H18L17 20C16.95 20.55 16.72 21.05 16.36 21.41C16 21.77 15.5 22 14.95 22H9.05C8.5 22 8 21.77 7.64 21.41C7.28 21.05 7.05 20.55 7 20L6 7Z"
            fill="currentColor"
          />
          <path
            d="M10 10V18"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M14 10V18"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
        <span>Удалить</span>
      </button>
    </li>
  );
}

export default TaskItem;
