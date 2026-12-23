import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  ListChecks,
  Plus,
  Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";

const storageKey = "suraj-portfolio-todos";
const filters = ["All", "Active", "Completed"];

const getSavedTodos = () => {
  try {
    const savedTodos = window.localStorage.getItem(storageKey);
    return savedTodos ? JSON.parse(savedTodos) : [];
  } catch {
    return [];
  }
};

const getVisibleTodos = (todos, filter) => {
  if (filter === "Active") return todos.filter((todo) => !todo.completed);
  if (filter === "Completed") return todos.filter((todo) => todo.completed);
  return todos;
};

const ProjectTodoPage = () => {
  const [todos, setTodos] = useState(getSavedTodos);
  const [input, setInput] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Low");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(todos));
  }, [todos]);

  const remaining = todos.filter((todo) => !todo.completed).length;
  const visibleTodos = getVisibleTodos(todos, filter);

  const addTodo = (event) => {
    event.preventDefault();
    const text = input.trim();
    if (!text) return;

    const newTodo = {
      id: Date.now(),
      text,
      dueDate,
      priority,
      completed: false,
    };

    setTodos((currentTodos) => [newTodo, ...currentTodos]);
    setInput("");
    setDueDate("");
    setPriority("Low");
  };

  const toggleTodo = (todoId) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === todoId
          ? { ...todo, completed: !todo.completed }
          : todo,
      ),
    );
  };

  const deleteTodo = (todoId) => {
    setTodos((currentTodos) =>
      currentTodos.filter((todo) => todo.id !== todoId),
    );
  };

  return (
    <main className="project-app-page todo-app-page">
      <div className="project-app-inner">
        <Link to="/projects" className="project-back-link">
          <ArrowLeft size={15} aria-hidden="true" /> Back to projects
        </Link>

        <header className="project-app-header">
          <div>
            <p className="project-app-label">
              <ListChecks size={15} aria-hidden="true" /> A small project I built
            </p>
            <h1>Task manager</h1>
            <p>Something I made to keep a few tasks, dates, and priorities in one place.</p>
          </div>
          <div className="todo-summary">
            <strong>{remaining}</strong>
            <span>open {remaining === 1 ? "task" : "tasks"}</span>
          </div>
        </header>

        <section className="todo-panel" aria-label="Task manager">
          <form className="todo-form" onSubmit={addTodo}>
            <label className="sr-only" htmlFor="todo-input">Task name</label>
            <input
              id="todo-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="What needs to be done?"
            />

            <label className="sr-only" htmlFor="todo-date">Due date</label>
            <input
              id="todo-date"
              type="date"
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
            />

            <label className="sr-only" htmlFor="todo-priority">Priority</label>
            <select
              id="todo-priority"
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <button className="project-app-button" type="submit">
              <Plus size={16} aria-hidden="true" /> Add task
            </button>
          </form>

          <div className="todo-toolbar">
            <div className="todo-filters" role="group" aria-label="Filter tasks">
              {filters.map((filterName) => (
                <button
                  key={filterName}
                  type="button"
                  className={filter === filterName ? "is-active" : ""}
                  onClick={() => setFilter(filterName)}
                >
                  {filterName}
                </button>
              ))}
            </div>
            <span>{todos.length} total</span>
          </div>

          <div className="todo-list" aria-live="polite">
            {visibleTodos.length === 0 ? (
              <div className="todo-empty">
                <Check size={24} aria-hidden="true" />
                <strong>
                  {todos.length ? "Nothing in this view" : "Your list is clear"}
                </strong>
                <span>Add a task above to get started.</span>
              </div>
            ) : (
              visibleTodos.map((todo) => (
                <article
                  className={`todo-item${todo.completed ? " is-complete" : ""}`}
                  key={todo.id}
                >
                  <button
                    className="todo-check"
                    type="button"
                    aria-label={`${todo.completed ? "Mark" : "Complete"} ${todo.text}`}
                    aria-pressed={todo.completed}
                    onClick={() => toggleTodo(todo.id)}
                  >
                    {todo.completed && <Check size={14} aria-hidden="true" />}
                  </button>

                  <div className="todo-item-copy">
                    <strong>{todo.text}</strong>
                    <span>
                      {todo.dueDate ? (
                        <>
                          <CalendarDays size={12} aria-hidden="true" />
                          {todo.dueDate}
                        </>
                      ) : (
                        "No due date"
                      )}
                    </span>
                  </div>

                  <span className={`todo-priority priority-${todo.priority.toLowerCase()}`}>
                    {todo.priority}
                  </span>
                  <button
                    className="todo-delete"
                    type="button"
                    aria-label={`Delete ${todo.text}`}
                    onClick={() => deleteTodo(todo.id)}
                  >
                    <Trash2 size={16} aria-hidden="true" />
                  </button>
                </article>
              ))
            )}
          </div>
        </section>
      </div>
    </main>
  );
};

export default ProjectTodoPage;
