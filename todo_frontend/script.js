let todos = [];

function init(){
    loadTodos();
}


async function loadTodos() {
    const url = "http://localhost:3000/todos";
    let resp = await fetch(url);
    todos = await resp.json();
    render();
}


function addTodo(){
    let todoText = document.getElementById("todoInput").value;
    todos.push({
        id: String(Date.now()), // Erstellt eine einfache, eindeutige ID
        todo: todoText
    });
    document.getElementById("todoInput").value = "";
    addToServer(todoText);
    render();
}


function addToServer(todoText) {
    fetch("http://localhost:3000/todos", {
        body: JSON.stringify({"title": todoText}),
        method: "POST", //PUT - die Liste wird überschrieben, POST - etwas wird hinzugefügt
        headers: {
            "Content-Type": "application/json; charset=UTF-8" // damit sagt man welche DAtentyp gesendet wird
        }
    });
}


function render(){
    let todoList = document.getElementById("todoList")
    document.getElementById("todoList").innerHTML = "";
    todos.forEach(todo => todoList.innerHTML += `<li>${todo.title}</li>`);
}