import type { Todo } from "../Types/Todo";

interface Props{
    todo:Todo;
    toggleTodo:(id:number)=>void;
    deleteTodo:(id:number)=>void;

}

// Component hiển thị 1 todo
const TodoItem = ({ todo, toggleTodo, deleteTodo }: Props) => {
  return (
    <li className="list-group-item">
      {/* hiển thị nội dung todo */}
      <span
        onClick={() => toggleTodo(todo.id)} // click để toggle trạng thái
        style={{
          textDecoration: todo.completed ? "line-through" : "none", // nếu done thì gạch ngang
          cursor: "pointer",
        }}
      >
        {todo.text}
      </span>
      {/* nút xoá */}
      <button onClick={() => deleteTodo(todo.id)}>X</button>
      
    </li>
  );
};

export default TodoItem;