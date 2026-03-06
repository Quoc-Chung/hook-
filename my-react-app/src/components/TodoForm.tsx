import React from 'react'
import type {Priority, Todo} from '../types/type';
import { useState , useRef} from 'react';

interface Props{
    addTodo: (todo: Omit<Todo, "id" | "createAt">) => void;
}

const TodoForm = ({addTodo}: Props) => {
  const [title, setTitle] = useState(""); 
  const [description, setDescription] = useState(""); 
  const [priority, setPriority] = useState<Priority>("low"); 
  const inputRef = useRef<HTMLInputElement>(null);
 

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); 
    addTodo({
      title: title.trim(),
      description,
      priority,
      completed:false
    })
    setTitle("");
    setDescription("");
    setPriority("low");
    inputRef.current?.focus();
  }
  return (
    <div>
      <form onSubmit={handleSubmit} className="mb-4 space-y=2"> 
      <input 
        ref={inputRef}
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder='Nhập title'
        className='border p-2 w-full'
      />

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder='Nhập mô tả'
        className='border p-2 w-full'
      />

      <select 
        className='border p-2 w-full'
        value={priority}
        onChange={(e) => setPriority(e.target.value as Priority)}
      > 
         <option
            value="low"
         > 
         LOW
         </option>
         <option 
            value="medium"
          > 
          MEDIUM

         </option>
         <option
           value="high"
         >
          HIGH
         </option>
      </select>

      <button type="submit" className='bg-blue-500 text-white px-4 py-2'>
         Add Task
      </button>
      </form>
      
    </div>
  )
}

export default TodoForm
