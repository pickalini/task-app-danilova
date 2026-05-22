import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=10")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Ошибка загрузки задач");
        }

        return response.json();
      })
      .then((data) => {
        const preparedTasks = data.map((task) => ({
          id: task.id,
          text: task.title,
          completed: task.completed,
        }));

        setTasks(preparedTasks);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  function addTask(text) {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
    };

    setTasks((currentTasks) => [newTask, ...currentTasks]);
  }

  function deleteTask(id) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  }

  if (loading) {
    return <p>Загрузка...</p>;
  }

  if (error) {
    return <p>Ошибка: {error}</p>;
  }

  return (
    <main>
      <div style={{ marginBottom: "10px" }}>
        <Link to="/about">Информация о приложении</Link>
      </div>

      <TaskForm addTask={addTask} />

      {tasks.length === 0 ? (
        <p>Задач пока нет</p>
      ) : (
        <TaskList tasks={tasks} deleteTask={deleteTask} />
      )}
    </main>
  );
}

export default TasksPage;
