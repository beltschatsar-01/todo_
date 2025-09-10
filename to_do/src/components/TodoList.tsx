import React from 'react'
import TodoItems from './TodoItems'
import { Todo } from '../types/todo'

interface TodoListProps {
    todoss: Todo[]
    onCompletedChange: (id: number, completed: boolean) => void
    onDelete: (id: number) => void
}

export default function TodoList({todoss, onCompletedChange, onDelete}: TodoListProps) {
    const todosSorted = todoss.sort((a, b) => {
        if (a.completed === b.completed) {
            return b.id - a.id;
        }
        return a.completed ? 1 : -1;
    });

  return (
    <>
        <div className="space-y-2 ">
            {
                todosSorted.map((todo) => (
                    <TodoItems 
                        key={todo.id}
                        todos={todo} 
                        onCompletedChange={onCompletedChange} 
                        onDelete={onDelete}
                    />
            ))
            }
        </div>
        <div>
            {todoss.length === 0 && <p className="text-center text-sm text-gray-500">No tasks, add a task</p>}
        </div>
    </>
    
  )
}
