let todos = ["Einkaufen"];

function init(){
    render();
}

function addTodo(){
    let todoText = document.getElementById("todoInput").value;
    todos.push(todoText);
    document.getElementById("todoInput").value = "";
    save();
    render();
}

function save() {
    fetch("http://127.0.0.1/todos", {
        body: JSON.stringify(todos),
        method: "PUT" //PUT - die Liste wird überschrieben, POST - etwas wird hinzugefügt
    });
}



function render(){
    let todoList = document.getElementById("todoList")
    document.getElementById("todoList").innerHTML = "";
    todos.forEach(todo => todoList.innerHTML += `<li>${todo}</li>`);
}