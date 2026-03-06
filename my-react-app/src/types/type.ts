export type Priority = "low" | "medium" | "high";

export interface Todo {
  id: number;
  title: string;
  description: string;
  priority: Priority;
  completed: boolean;
  createdAt: number;
}

// const todoExample: Todo = {
//   id: 1,
//   title: "Hoàn thành báo cáo tuần",
//   description: "Tổng hợp số liệu doanh thu và gửi báo cáo cho quản lý trước 17h",
//   priority: "HIGH", // ví dụ: LOW | MEDIUM | HIGH
//   completed: false,
//   createdAt: Date.now()
// };