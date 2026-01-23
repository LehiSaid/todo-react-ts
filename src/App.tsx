import { useState } from "react"
import type { Todo } from "./types/Todo"
import TodoItem from "./components/TodoItem"
import "./App.css" 

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [text, setText] = useState("")

  function addTodo() {
    if (!text.trim()) return

    setTodos([
      ...todos,
      { id: Date.now(), text: text, completed: false }
    ])
    setText("")
  }

  function toggleTodo(id: number) {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    )
  }

  function deleteTodo(id: number) {
    setTodos(todos.filter(todo => todo.id !== id))
  }

 return (
  <div className="app">
    <div className="container">
      <h1>To-Do App</h1>

      <div className="todo-form">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Digite uma tarefa"
        />
        <button onClick={addTodo}>Adicionar</button>
      </div>

      <ul>
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        ))}
      </ul>
    </div>
  </div>
)
}