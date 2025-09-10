import { useEffect, useState } from "react"
import AddTodoForm from "./components/AddTodoForm"
import { todos } from "./data/todo"
import TodoList from "./components/TodoList"
import TodoSummary from "./components/TodoSummary"

function App() {
    const [todoss, setTodos] = useState(todos)
    useEffect(() => {
      localStorage.setItem("todos", JSON.stringify(todoss))
    }, [todoss])
    function onCompletedChange(id: number, completed: boolean) {
        setTodos((prevTodos) => 
            prevTodos.map((todo) => 
                todo.id === id ? {...todo, completed} : todo
            )
        )
    }
    function addTodo(title: string) {
        setTodos((prevTodos) => [
            {
                id: Date.now(),
                title,
                completed: false
            },
            ...prevTodos
        ])
    }
    function DeleteTodo(id: number) {
        setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id))
    }
    function deleteAllCompleted() {
        setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed))
    }
  return (
    <main className="py-10 h-screen space-y-5">
      <h1 className="font-bold text-3xl text-center">
        To Do App
      </h1>
      <div className="max-w-lg mx-auto bg-slate-200 p-6 rounded-md shadow-md space-y-5">
        <AddTodoForm 
            onSubmit={addTodo}
        />
        <TodoList 
          todoss={todoss} 
          onCompletedChange={onCompletedChange} 
          onDelete={DeleteTodo} 
        />
      </div>
      <TodoSummary 
        todos={todoss} 
        deleteAllCompleted={deleteAllCompleted}
      />
    </main>
  )
}

export default App