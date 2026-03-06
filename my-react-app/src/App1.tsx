import React, {useEffect} from 'react'
import { useState} from 'react'


export interface MauSac {
   index : number, 
   color : string
}

const App1 = () => {
  const [color, setColor] = useState("pink")

  const [selectColorChange, setSelectColorChange] = useState("")
   useEffect(() => {
  const mauSac = localStorage.getItem("mau_hien_tai");
  if (mauSac) {
    setSelectColorChange(mauSac);
  }
}, []);
  const [optionValue, setOptionValue] = useState<MauSac[]> (
    [{index: 1,color: 'pink' }, 
      {index: 2,color: 'green' }, 
      {index : 3,color:  "yellow"},
      {index: 4, color: "black"}, 
      {index: 5, color: "blue"}
    ]
  )
    function randomInt(a: number, b: number) {
    return Math.floor(Math.random() * (b - a + 1)) + a;
    }
    const handleButton = () => {
    const randomIndex = randomInt(0, optionValue.length - 1);
    const newColor = optionValue[randomIndex].color;

    setSelectColorChange(newColor);
    localStorage.setItem("mau_hien_tai", newColor);
    };
        
  
  return (
    <div> 
        <h2> Bài tập chuyển đổi màu </h2>
        <div className="flex w-[600px] h-[600px] mt-4 gap-10">

  <div
    className="w-[40%] h-[40%] border"
    style={{ backgroundColor: color }}
  ></div>

  <button
    className="border border-green-700 px-3 py-1 rounded-full bg-gray-200 hover:bg-gray-700 h-8"
    onClick={handleButton}
  >
    Chuyển
  </button>

  <div
    className="w-[40%] h-[40%] border"
    style={{ backgroundColor: selectColorChange }}
  ></div>

</div>
    </div>
  )
}

export default App1
