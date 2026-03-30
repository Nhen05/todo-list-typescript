import TodoForm from './Components/TodoForm'
import TodoItem from './Components/todoItems'
import { useTodo } from './Hook/useTodo';
function App() {
  const { todos, addTodo, toogleTodo, deleteTodo } = useTodo();
  return (
    <div className='p-3  container'>
      <h2 className=' p-5'>Todo List </h2>
      <TodoForm addTodo={addTodo} />
      <ul className='list-group'>
        {todos.map((todo) => {
          return (
            <TodoItem
              key={todo.id}
              todo={todo}
              toggleTodo={toogleTodo}
              deleteTodo={deleteTodo}
            />
          );
        })}
      </ul>
    </div>
  )
}

export default App
