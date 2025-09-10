import { Trash2 } from "lucide-react";
import {Todo} from "../types/todo";

interface TodoItemsProps {
    todos: Todo;
    onCompletedChange : (id: number, completed: boolean) => void;
    onDelete: (id: number) => void

}

function TodoItems({todos, onCompletedChange, onDelete}: TodoItemsProps) {
    return <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 bg-white p-4 border-1 rounded-md w-full hover:bg-gray-200 cursor-pointer overflow-y-auto">
            <input 
                type="checkbox" 
                className="scale-125"
                checked={todos.completed}
                onChange={(e) => onCompletedChange(todos.id, e.target.checked)}
            />
            <span 
                className={todos.completed ? "line-through text-gray-400" : ""}>
                    {todos.title}</span>
        </label>
        <button className="p-2" onClick={() => onDelete(todos.id)}>
            <Trash2 size={20} className="ml-4 text-red-500 hover:text-red-700" />    
        </button>
    </div>;
}

export default TodoItems;