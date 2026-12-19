// In the js file, you must add the following functionalities:
// Create an empty array : const tasks = [];

// Create a function called addTask(). As soon as the user clicks on the button:
// check that the input is not empty,
// then add it to the array (ie. add the text of the task)
// then add it to the DOM, below the form (in the <div class="listTasks"></div>) .
// Each new task added should have (starting from left to right - check out the image at the top of the page)
// a “X” button. Use font awesome for the “X” button.
// an input type="checkbox". The label of the input is the task added by the user.

const tasks = [];
let nextId = 0;

function addTask() {
    let form = document.querySelector("form");
    let listTasks = document.getElementsByClassName("listTasks")[0];

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        let input = document.getElementsByTagName("input")[0];
        let text = input.value;

        if (text === "") {
            alert("Please write a task!");
        } else {
            // 1. create the task object and save it in the array
            let newTask = {
                task_id: nextId,
                text: text,
                done: false
            };
            tasks.push(newTask);
            nextId++;

            // 2. the <li>, with a data-task-id attribute
            let item = document.createElement("li");
            item.dataset.taskId = newTask.task_id;

            // 3. the X button
            let deleteButton = document.createElement("button");
            let icon = document.createElement("i");
            icon.className = "fa-solid fa-xmark";
            deleteButton.appendChild(icon);
            deleteButton.addEventListener("click", deleteTask);

            // 4. the checkbox
            let checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.id = "task" + newTask.task_id;
            checkbox.addEventListener("change", doneTask);

            // 5. the label
            let label = document.createElement("label");
            label.textContent = text;
            label.htmlFor = checkbox.id;

            // 6. put everything together
            item.appendChild(deleteButton);
            item.appendChild(checkbox);
            item.appendChild(label);
            listTasks.appendChild(item);

            input.value = "";
        }
    });
}

function doneTask(event) {
    let checkbox = event.target;
    let item = checkbox.closest("li");
    let id = Number(item.dataset.taskId);

    let task = tasks.find(function (t) {
        return t.task_id === id;
    });
    task.done = checkbox.checked;

    let label = item.querySelector("label");
    if (task.done) {
        label.style.color = "red";
        label.style.textDecoration = "line-through";
    } else {
        label.style.color = "black";
        label.style.textDecoration = "none";
    }
}

function deleteTask(event) {
    let item = event.target.closest("li");
    let id = Number(item.dataset.taskId);

    let index = tasks.findIndex(function (t) {
        return t.task_id === id;
    });
    tasks.splice(index, 1);

    item.remove();
}

addTask();