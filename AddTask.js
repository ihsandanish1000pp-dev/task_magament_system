

let Addtask = document.getElementById("taskForm");
let TaskInput = document.getElementById("taskName");
let TaskDescription = document.getElementById("taskDescription");
let Taskpriority = document.getElementById("priority");
let Taskstatus = document.getElementById("status");
let TaskdueDate = document.getElementById("dueDate");
let ListTask = document.getElementById("TaskList");
let tasks = [];
Addtask.addEventListener("submit", function (event) {
  event.preventDefault();
  let task = {
    Name: TaskInput.value,
    Description: TaskDescription.value,
    Priority: Taskpriority.value,
    status: Taskstatus.value,
    status: "Completed",
    dueDate: TaskdueDate.value,
  };

  console.log(task);
  tasks.push(task);
  let tasksd = JSON.parse(localStorage.getItem("tasks")) || [];

  tasksd.push(task);

  localStorage.setItem("tasks", JSON.stringify(tasksd));

  ListTask.innerHTML = tasks
    .map(function (item) {
      return `
        
         <div class = 'task-card' >
            <h3> ${item.Name} </h3>
            <p>${item.Description}</p>
            <p>${item.Priority}</p>
            <p>${item.status}</p>
            <p>${item.dueDate}</p>
         </div>
     
     `;
    })
    .join("");
});

TaskInput.addEventListener("click", function () {
  console.log(TaskInput.value);
});

TaskDescription.addEventListener("click", function () {
  console.log(TaskDescription.value);
});

Taskpriority.addEventListener("click", function () {
  console.log(Taskpriority.value);
});

Taskstatus.addEventListener("click", function () {
  console.log(Taskstatus.value);
});

TaskdueDate.addEventListener("click", function () {
  console.log(TaskdueDate.value);
});

// ListTask.innerHTML = `

//    <div class ='task-card'>
//          <h3> ${task.Name}  </h3>
//    </div>

// `
