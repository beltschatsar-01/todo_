import { Todo } from "@/types/todo"

interface TodoSummaryProps {
    todos: Todo[];
    deleteAllCompleted: () => void;
}

export default function TodoSummary({
    todos,
    deleteAllCompleted
}: TodoSummaryProps) {
    const completedTodos = todos.filter(todo => todo.completed);

  return (
    <div className="text-center space-y-2">
        <p className="text-sm font-medium text-gray-500 p-y-2">
            {completedTodos.length} of {todos.length} tasks completed
        </p>
        {completedTodos.length > 0 && (
            <button 
                className="text-sm text-red-500 font-medium hover:underline p-y-2"
                onClick={deleteAllCompleted}
            >
                Delete all completed tasks 
            </button>
        )}
    </div>
  )
}

