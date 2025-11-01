const input = document.querySelector("#todo-input");
const addBtnn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

// Try to load saved todos from localStorage
const saved = localStorage.getItem("todos");
const todos = saved ? JSON.parse(saved) : [];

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
  todos.forEach((todo, index) => {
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
