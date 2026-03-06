import React, { useRef } from "react";

const TodoForm: React.FC = () => {

  // 👇 khai báo rõ kiểu của ref
  const titleRef = useRef<HTMLInputElement>(null);
  const descRef = useRef<HTMLInputElement>(null);

  // 👇 đúng kiểu event cho onKeyDown
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      descRef.current?.focus(); 
    }
  };

  return (
    <div>
      <input
        ref={titleRef}
        type="text"
        placeholder="Nhập tiêu đề..."
        onKeyDown={handleKeyDown}
      />

      <br /><br />

      <input
        ref={descRef}
        type="text"
        placeholder="Nhập mô tả..."
      />

      <button>
        Nhập công việc
      </button>
    </div>
  );
};

export default TodoForm;