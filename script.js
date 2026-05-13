let input = document.getElementById("todo-input");
let button = document.getElementById("add-todo");
let todoList = document.getElementById("todo-list");

button.addEventListener("click", function() {
    if (input.value === "") {
        return;
    }

    let li = document.createElement("li");
    let taskText = document.createElement("span");
    taskText.innerText = input.value;
    li.appendChild(taskText);

    let deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-btn");
    deleteButton.innerText = "Delete";

    li.appendChild(deleteButton);
    todoList.appendChild(li);

    input.value = "";
    input.focus();

    li.addEventListener("click", function() {
        li.classList.toggle("completed");
    });

    deleteButton.addEventListener("click", function(event) {
        event.stopPropagation();
        li.remove();
    });
});

input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        button.click();
    }
});
