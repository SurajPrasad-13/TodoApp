const input = document.querySelector("#todo-input");
const addBtnn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

// Try to load saved todos from localStorage
const saved = localStorage.getItem("todos");
const todos = saved ? JSON.parse(saved).reverse() : [];

function saveTodos() {
  // save current todos array to localStorage
  localStorage.setItem("todos", JSON.stringify(todos));
}

// create a dom node for a todo object and append it to the list
function createTodoNode(todo, index) {
  const li = document.createElement("li");

  // checkBox
  const checkBox = document.createElement("input");
  checkBox.type = "checkbox";
  checkBox.checked = !!todo.completed;
  checkBox.addEventListener("change", () => {
    todo.completed = checkBox.checked;
    textSpan.style.textDecoration = todo.completed ? "line-through" : "";

    saveTodos();
  });

  // Text of the todo
  const textSpan = document.createElement("span");
  textSpan.textContent = todo.text;
  textSpan.style.margin = "2px 8px";
  if (todo.completed) {
    textSpan.style.textDecoration = "line-through";
  }

  // Add double-click event listener to edit todo
  textSpan.addEventListener("dblclick", () => {
    const newText = prompt("Edit todo", todo.text);
    if (newText !== null) {
      todo.text = newText.trim();
      textSpan.textContent = todo.text;
      saveTodos();
    }
  });
  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.addEventListener("click", () => {
    todos.splice(index, 1);
    render();
    saveTodos();
  });
  li.appendChild(checkBox);
  li.appendChild(textSpan);
  li.appendChild(delBtn);
  return li;
}

// Render the whole todo list from todos array
function render() {
  list.innerHTML = "";

  // recreate each item
  todos.reverse().forEach((todo, index) => {
    const node = createTodoNode(todo, index);
    list.appendChild(node);
  });
}

function addTodo() {
  const text = input.value.trim();
  if (!text) {
    return;
  }
  // Push a new Todo Object
  todos.push({ text: text, completed: false });
  input.value = "";
  render();
  saveTodos();
}

addBtnn.addEventListener("click", addTodo);
input.addEventListener("keydown", (e) => {
  if (e.key == "Enter") {
    addTodo();
  }
});
render();



// Another logic for todo App
      // const input = document.querySelector("#todo-input");
      // const addBtn = document.querySelector("#addBtn");
      // const todoList = document.querySelector(".todo-list");
      // const taskCount = document.querySelector("#task-count");
      // const clearAllBtn = document.querySelector("#clear-all");
      // const dateTime = document.querySelector("#date-time");
      
      // const saved = localStorage.getItem("todos");
      // const todos = saved ? JSON.parse(saved) : [];
      // console.log(todos);
      
      // // Add function
      // function AddTask() {
      //   const task = input.value.trim();
      //   if (!task) {
      //     return;
      //   }
      //   todos.push({ text: task, completed: false });
      //   input.value = "";
      //   saveTodo();
      //   render()
      // }

      // // save function
      // function saveTodo() {
      //   localStorage.setItem("todos", JSON.stringify(todos));
      // }
      // addBtn.addEventListener("click", AddTask);
      // clearAllBtn.addEventListener("click", () => {
      //   if (confirm("Are you sure you want to clear all tasks?")) {
      //     todos.length = 0;
      //     saveTodo();
      //     render();
      //   }
      // });

      // function createNode(task, index) {
      //   const li = document.createElement("li");

      //   const checkBox = document.createElement("input");
      //   checkBox.type = "checkbox";
      //   checkBox.checked = !!task.completed;
      //   checkBox.addEventListener('click', ()=>{
      //       task.completed = !task.completed
      //       saveTodo()
      //       render()
      //   })

      //   const textSpan = document.createElement("span");
      //   textSpan.textContent = task.text;
      //   textSpan.style.margin = '2px 10px'
      //   if (task.completed) {
      //     textSpan.style.textDecoration = "line-through";
      //   }

      //   const delBtn = document.createElement("button");
      //   delBtn.textContent = "Delete";
      //   delBtn.classList.add("delBtn");
      //   delBtn.addEventListener("click", () => {
      //     if (confirm("Are you sure you want to delete this task?")) {
      //       todos.splice(index, 1);
      //       // render()
      //       saveTodo()
      //       render()
      //     }
      //   });

      //   const editBtn = document.createElement("button");
      //   editBtn.textContent = "Edit";
      //   editBtn.classList.add("editBtn");
      //   editBtn.addEventListener("click", () => {
      //       const newText = prompt("Edit task:", task.text);
      //       if (newText !== null) {
      //           task.text = newText;
      //           saveTodo();
      //           render();
      //       }
      //   });

      //   li.appendChild(checkBox);
      //   li.appendChild(textSpan);
      //   li.appendChild(delBtn);
      //   li.appendChild(editBtn);
      //   return li
      //   // document.write(li);
      // }

      // function render(){
      //   todoList.innerHTML = ''
      //   todos.forEach((task,index)=>{
      //   const node =  createNode(task,index)
      //   todoList.appendChild(node)
      //   })
      //   const completedTasks = todos.filter(task => task.completed).length;
      //   if (todos.length === 0) {
      //     taskCount.textContent = "You have no tasks.";
      //   } else {
      //     taskCount.textContent = `You have ${todos.length} tasks (${completedTasks} completed).`;
      //   }
      // }
      // function updateTime() {
      //   const now = new Date();
      //   dateTime.textContent = now.toLocaleString();
      // }
      // updateTime();
      // setInterval(updateTime, 1000);
      // input.addEventListener('keydown',(e)=>{
      //   if(e.key == 'Enter'){
      //     AddTask()
      //   }
      // })
      // render()
