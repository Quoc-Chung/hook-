import React from 'react'
import type {Priority, Todo} from '../types/type'

export interface TodoProps {
    addTodo: (Todo : {
       title: string, 
       description: string, 
       priority:Priority,
       completed: boolean
    }) => void; 
}

const TodoFilter = ({addTodo} : TodoProps) => {
  
  return (
    <div>
      
    </div>
  )
}

export default TodoFilter
