# useState 
  + là một hook 
  + Giúp functionnal component lưu trữ state, sử dụng được state. 
  + const [name , setName] = useState()


  const array = ['Easy', 'Frontend']
  const a = array[0]
  const b = array[1]

  const [a,b] = ['easy', 'Frontend']
  a = 'easy' 
  b = 'Frontend' 

  - Giá trị khởi tạo của state
  function useState(initialState){
     return [state, setState]; 
  }
  + Trả về một mảng hai phần tử 
      +  Giá trị 
      +  Hàm giúp cập nhật giá trị cho state 
      +  Hàm khởi tạo giá trị nằm bên trong useState(
        NÓ NẰM TRONG NÀY, NÓ CÓ THỂ LÀ [] hoặc là {}
      ) 

      + Ví dụ: 

    const [color, setColor] = useState(["red","blue"]) 

    const [people, setPeople] = useState({
      name: "Quốc Chung", 
      age: 19
    })



    const [todoList, setTodoList] = useState('love', 'easy', 'frontend');
    function removeTodo(index) {
       const newTodoList = [...todoList]
       
       - Ý nghĩa của hàm này trong mảng react: 
       newTodoList.splice(index, 1) 
       setTodoList(newTodoList); 
    }

   array.splice(start, deleteCount)

   start	Vị trí bắt đầu
   deleteCount	Số phần tử muốn xóa

   splice(index, 1) nghĩa là:
   Xóa 1 phần tử tại vị trí index

              0    1    2     3
   let arr = ["A", "B", "C", "D"];

    arr.splice(1, 1);

    console.log(arr);  ["A", "C", "D"]

- state thay thế khi dùng setState làm thay đổi dữ liệu. 

- Sử dụng dấu ... để clone dữ liệu từ thằng cũ qua , sau đó thêm vào đuôi đằng sau là thằng 
mới, field mới cần thêm vào object thì nó mới không bị thay thế dữ liệu cả cái object đó.
- Lấy thuộc tính cũ qua rồi thêm thuộc tính mới vào thì như thế nó mới giữ được các thuộc 
tính cũ.  
- Thằng initialData chỉ được dùng cho lần render đầu tiên, qua những lần sau nó sẽ bị bỏ rơi. 
- Thằng initialState Callback - Dạng function trả về giá trị nó cũng chỉ chạy duy nhất một lần mà thôi ở lần render đầu tiên. 

     + Nó cũng chỉ được gọi duy nhất đúng một lần đầu, các lần sau nó không được gọi nữa. 
     const [color, setColor] = useState(() => {
       const initialColor = getColorData(); 
       return initalColor;
     })

- useState () sử dụng Replacing chứ không dùng MErgeing như ClassComponent. 

==========================================================================================
DESTRUCTURING : 
     + 


