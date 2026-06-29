function addTodo() {
    let input = document.getElementById("todoInput");
    let value = input.value.trim();

    if (value === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        ${value}
        <button class="delete" onclick="removeTodo(this)">X</button>
    `;

    document.getElementById("todoList").appendChild(li);

    input.value = "";
}

function removeTodo(button) {
    button.parentElement.remove();
}