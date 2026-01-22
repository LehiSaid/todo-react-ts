import type { Todo } from "../types/Todo"

type Props = {
  todo: Todo
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

export default function TodoItem({ todo, onToggle, onDelete }: Props) {
  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <span onClick={() => onToggle(todo.id)}>
        {todo.text}
      </span>

      <button onClick={() => onDelete(todo.id)}>
        X
      </button>
    </li>
  )
}

