const inputBox=document.getElementById("inputBox");
const addBtn=document.getElementById("addBtn");
const tdl=document.getElementById("tdl");

let editTdl=null;
const addToDo = ()=>{
    const inputText = inputBox.value.trim();
    if(inputText.length==0){
        alert("Please fill the task field");
        return
    }
    if(addBtn.value==="Edit"){
        editTdl.target.previousElementSibling.innerHTML=inputText;
        addBtn.value="Add";
        inputBox.value="";
        return;
    }
    const li=document.createElement('li');
    const p=document.createElement('p');
    p.innerHTML=inputText;
    li.appendChild(p);
    
    const editBtn=document.createElement("button");
    editBtn.innerText="Edit";
    editBtn.classList.add("btn","edit");
    li.appendChild(editBtn);

    const delBtn=document.createElement("button");
    delBtn.innerText="Remove";
    delBtn.classList.add("btn","del");
    li.appendChild(delBtn);
    

    tdl.appendChild(li);
    inputBox.value="";
}
const updateToDo = (e)=>{
    if(e.target.innerHTML==="Remove"){
        tdl.removeChild(e.target.parentElement);
    }
    if(e.target.innerHTML==="Edit"){
        inputBox.value=e.target.previousElementSibling.innerHTML;
        inputBox.focus();
        addBtn.value="Edit";
        editTdl=e; 
    }
}
addBtn.addEventListener('click',addToDo);
tdl.addEventListener('click',updateToDo)
