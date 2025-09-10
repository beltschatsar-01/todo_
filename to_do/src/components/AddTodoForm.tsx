import { useState } from "react"

interface AddTodoFormProps {
    onSubmit: (title: string) => void
}

export default function AddTodoForm({onSubmit}: AddTodoFormProps) {
    const [inputValue, setInputValue] = useState("")

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        if (!inputValue) return
        // Call a function to add the new todo
        onSubmit(inputValue)
        setInputValue("")
    }

  return (
    <form className="flex" onSubmit={handleSubmit}>
        <input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Add a new todo"
            className="rounded-md grow border focus:outline-none focus:ring-2 focus:ring-blue-200 text-gray-600 p-1 py-1"
        />
        <button 
            type="submit"
            className="w-16 bg-blue-500 text-white px-4 py-1 rounded-md hover:bg-blue-600 ml-2"
        >
            Add
        </button>
    </form>
  )
}
