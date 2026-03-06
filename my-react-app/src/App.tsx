import './App.css'
import type {Todo} from './types/type';
import { useCallback, useState } from 'react';
import TodoForm from './TodoForm';

function App() {
    const [todos, setTodos] = useState<Todo[]>([]);

    const addTodo = useCallback((todo: Omit<Todo,"id" | "createAt">) =>{
        const newTodo : Todo = {
            ...todo, 
            id: Date.now(), 
            createdAt:Date.now()
        };
        setTodos(prev => [...prev, newTodo]); 
    }, [])
   return (
    <div className='p-6 max-w-3xl mx-auto'>
        <h1 className="text-2xl font-bold mb-4"> Task Management Pro </h1>
        <TodoForm addTodo={addTodo} />  
    </div>
   )
  
}

export default App;