function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span>{todo.text}</span>
      <button className="btn-delete" onClick={() => onDelete(todo.id)}>
        Удалить
      </button>
    </li>
  );
}

export default TodoItem;
