const inputBox = document.getElementById("inputBox");
const addBtn = document.getElementById("addBtn");
const tdl = document.getElementById("tdl");

let editTdl = null;
const addToDo = () => {
    const inputText = inputBox.value.trim();
    if (inputText.length == 0) {
        alert("Please fill the task field");
        return
    }
    if (addBtn.value === "Edit") {
        editTdl.target.previousElementSibling.innerHTML = inputText;
        editLocalTodos(inputText);
        addBtn.value = "Add";
        inputBox.value = "";
        return;
    }
    const li = document.createElement('li');
    const p = document.createElement('p');
    p.innerHTML = inputText;
    li.appendChild(p);

    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.classList.add("btn", "edit");
    li.appendChild(editBtn);

    const delBtn = document.createElement("button");
    delBtn.innerText = "Remove";
    delBtn.classList.add("btn", "del");
    li.appendChild(delBtn);


    tdl.appendChild(li);
    saveLocalToDos(inputText);

    inputBox.value = "";

}
const updateToDo = (e) => {
    if (e.target.innerHTML === "Remove") {
        tdl.removeChild(e.target.parentElement);
        delLocalTodos(e.target.parentElement);
    }
    if (e.target.innerHTML === "Edit") {
        inputBox.value = e.target.previousElementSibling.innerHTML;
        inputBox.focus();
        addBtn.value = "Edit";
        editTdl = e;
    }
}
const saveLocalToDos = (saveTodo) => {
    let todos;
    if (localStorage.getItem("todos") === null) {
        todos = [];
    }
    else {
        todos = JSON.parse(localStorage.getItem("todos"));
    }
    todos.push(saveTodo);
    localStorage.setItem("todos", JSON.stringify(todos));

}
const getLocalToDos = () => {
    let todos;
    if (localStorage.getItem("todos") === null) {
        todos = [];
    }
    else {
        todos = JSON.parse(localStorage.getItem("todos"));
        todos.forEach(todo => {
            const li = document.createElement('li');
            const p = document.createElement('p');
            p.innerHTML = todo;
            li.appendChild(p);

            const editBtn = document.createElement("button");
            editBtn.innerText = "Edit";
            editBtn.classList.add("btn", "edit");
            li.appendChild(editBtn);

            const delBtn = document.createElement("button");
            delBtn.innerText = "Remove";
            delBtn.classList.add("btn", "del");
            li.appendChild(delBtn);


            tdl.appendChild(li);
        })
    }
}
const delLocalTodos=(todo)=>{
    let todos;
    if (localStorage.getItem("todos") === null) {
        todos = [];
    }
    else {
        todos = JSON.parse(localStorage.getItem("todos"));
    }
    let todoText=todo.children[0].innerHTML;
    let todoIndex=todos.indexOf(todoText);
    if(todoIndex>-1){
        todos.splice(todoIndex,1);
        localStorage.setItem("todos",JSON.stringify(todos));
    }
}
const editLocalTodos=(todo)=>{
    let todos=JSON.parse(localStorage.getItem("todos"));
    let todoIndex=todo.indexOf(todo);
    todos[todoIndex]=inputBox.value;
    localStorage.setItem("todos",JSON.stringify(todos));
}
document.addEventListener('DOMContentLoaded',getLocalToDos);
addBtn.addEventListener('click', addToDo);
tdl.addEventListener('click', updateToDo)
