import React from 'react'
import { useState } from 'react' 
import type {toDo} from './App'

export interface ToDoListProps {
    items: toDo[]
}

const ToDoList = ({items}: ToDoListProps) => {
  const [toDo, setToDo] = useState<toDo[]>(items);
  const [cvnew, setCvNew] = useState<toDo>({
     id: toDo?.length + 1, 
     title:" "
  }); 

  const handleClick = (id : number) => {
     const newToDo = toDo.filter(item => item.id !== id); 
     setToDo(newToDo);
  }

  const handleNewToDo = (e : React.ChangeEvent<HTMLInputElement >) => {
     setCvNew({
        ...cvnew, 
        title: e.target.value
     })
  }
  const addCongViec = () => {
      if(cvnew === null) return; 
      if(cvnew.title !== null && cvnew.title !== "") {
        setToDo([...toDo,
                cvnew
            ])
      }
  }
  console.log("Cong viec chuan bi them la : ", cvnew)

  return (
    <div>
       <div className='w-[400px] border border-green-600 h-[300px] flex flex-col jutify-center  px-4 py-2 gap-2' >
          <h2 className=''> Thêm công việc mới</h2> 
        <input 
           className='border'
           type="text"
           name="todo"
           onChange={handleNewToDo}
        />
        <button className='border border-gray-500 px-4 py-1 bg-green-300 w-[50%]' onClick={addCongViec}>
            <span className='font-bold bg-red-700 w-5 h-5 '>+</span> Thêm công việc 
        </button>

       </div>
       <ul>
            Danh sách công việc là
            {toDo && toDo.map((value, index) => (
                <li
                 className={`border w-[50%] my-2 py-2 px-3 hover:bg-red-600 ${
                    value.id % 2 === 0 ? "bg-green-200" : "bg-yellow-100"
                    }`} 
                 onClick={() => handleClick(value.id)}
                 key={value.id}>{value.title}</li>
            ))}
        </ul>
      
    </div>
  )
}

export default ToDoList
