import { useState } from "react"
import { useTodo } from "../context/TodoContext"

function TodoForm() {
  const [todo, setTodo] = useState("")
  const { addTodo } = useTodo()

  const add = (e) => {
    e.preventDefault()
    if (!todo) return
    addTodo({ todo, completed: false })
    setTodo("")
  }

  return (
    <form onSubmit={add} className="flex">
      <input
  type="text"
  placeholder="Write Todo..."
  className="w-full border rounded-lg px-3 py-1.5 outline-none bg-white text-black"
  value={todo}
  onChange={(e) => setTodo(e.target.value)}
/>
      <button type="submit" className="rounded-lg px-3 py-1 bg-green-600 text-white shrink-0">
        Add
      </button>
    </form>
  )
}

export default TodoForm