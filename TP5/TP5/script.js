const todoList = document.getElementById("todo-list");
const todoDone = document.getElementById("todo-done");
const todoForm = document.getElementById("todoForm");
let todosFull = [];
let todosList = [];
let todosDone = [];

function switchListToDone(id) {
  const todo = todosList.filter(todo => {
    if (todo.id === Number(id)) {
      todo.completed = true;
      return todo;
    }
  });
  todosList = todosList.filter(todo => todo.id !== Number(id));
  todosDone = [...todosDone, todo[0]];
  todosFull = [
    ...todosList,
    ...todosDone
  ];
  createTodoList(todosList);
  createTodoDone(todosDone);
}

function switchDoneToList(id) {
  const todo = todosDone.filter(todo => {
    if (todo.id === Number(id)) {
      todo.completed = false;
      return todo;
    }
  });
  todosDone = todosDone.filter(todo => todo.id !== Number(id));
  todosList = [...todosList, todo[0]];
  todosFull = [
    ...todosList,
    ...todosDone
  ];
  createTodoDone(todosDone);
  createTodoList(todosList);
}

function createTodoList(todosList) {
  todoList.innerHTML = "";
  todosList.forEach(todo => {
    const li = document.createElement("li");
    li.textContent = todo.title;
    li.dataset.id = todo.id;
    li.classList.remove("done");
    const doneBtn = document.createElement("button");
    doneBtn.textContent = "Terminer";
    doneBtn.addEventListener("click", () => switchListToDone(todo.id));
    li.appendChild(doneBtn);
    todoList.appendChild(li);
  });
}

function createTodoDone(todosDone) {
  todoDone.innerHTML = "";
  todosDone.forEach(todo => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = todo.title;
    span.classList.add("done");
    li.appendChild(span);
    li.dataset.id = todo.id;
    const reactivateBtn = document.createElement("button");
    reactivateBtn.textContent = "Réactiver";
    reactivateBtn.addEventListener("click", () => switchDoneToList(todo.id));
    li.appendChild(reactivateBtn);
    todoDone.appendChild(li);
  });
}

async function fetchTodos() {
  await fetch("https://jsonplaceholder.typicode.com/todos?_limit=10")
    .then(result => result.ok && result.json())
    .then(datas => {
      todosFull = [...datas];
      return todosFull;
    })
    .then(todos => {
      todosList = [...todos.filter(todo => !todo.completed)];
      todosDone = [...todos.filter(todo => todo.completed)];

      if(localStorage.getItem("personnal-todos")){
        const personnalTodos = JSON.parse(localStorage.getItem("personnal-todos"));
        todosList = [...todosList, ...personnalTodos.filter(todo => !todo.completed)];
        todosDone = [...todosDone, ...personnalTodos.filter(todo => todo.completed)];
      }

      createTodoList(todosList);
      createTodoDone(todosDone);


    })
    .catch(err => console.error(err));
}

fetchTodos();

todoForm.addEventListener("submit", e => {
  e.preventDefault();
  const todoValue = document.querySelector("#todo").value.trim();
  const newTodo = {
    userId: 42,
    id: todosFull.length,
    title: todoValue,
    completed: false
  };
  todosList = [
    ...todosList,
    newTodo
  ];
  createTodoList(todosList);

  if (!localStorage.getItem("personnal-todos")) {
    localStorage.setItem("personnal-todos", JSON.stringify([newTodo]));
  }else{
    const personnalTodos = JSON.parse(localStorage.getItem("personnal-todos"));
    localStorage.setItem("personnal-todos", JSON.stringify([...personnalTodos, newTodo]));
  }
  e.stopPropagation();
});

document.querySelector("#deletePersonnalTodos").addEventListener("click", () => {
  if(localStorage.getItem("personnal-todos")){
    localStorage.removeItem("personnal-todos");
  }
});