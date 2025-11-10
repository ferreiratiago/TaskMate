import { useEffect, useState } from "react";
import "./App.css";
import { fetchTodos } from "./api/todos";
import type { Todo } from "./types/todo";

const formatDate = (isoDate: string) => {
  const date = new Date(isoDate);
  return date.toLocaleString();
};

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    const loadTodos = async () => {
      const data = await fetchTodos();
      setTodos(data);
    };

    loadTodos();
  }, []);

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">TaskMate</h1>
        <p className="subtitle">A minimal todo list.</p>
      </header>

      <main className="main">
        <section className="panel">
          <ul className="todo-list">
            {todos.map((todo) => (
              <li key={todo.id} className="todo-item">
                <span className="todo-title">{todo.title}</span>
                <div className="todo-meta">
                  <time dateTime={todo.createdAt}>
                    Added {formatDate(todo.createdAt)}
                  </time>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App;
