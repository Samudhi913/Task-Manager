const addtaskbtn = document.getElementById("addtaskbtn")
const taskInput = document.getElementById("taskInput");
const tasklist = document.getElementById("tasks");

addtaskbtn.addEventListener("click", function() {
    const task = taskInput.value;

    if (task === "") return;

    const li= document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const span = document.createElement("span");
    span.textContent = task;

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML= '<i class="fa-regular fa-trash-can"></i>';
    checkbox.addEventListener("change", function() {
        span.classList.toggle("done");
    });

    deleteBtn.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    tasklist.appendChild(li);
    taskInput.value = "";
})