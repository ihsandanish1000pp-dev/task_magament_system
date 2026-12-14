let Addtask = document.getElementById("taskForm");
let TaskInput = document.getElementById("taskName");
let TaskDescription = document.getElementById("taskDescription");
let Taskpriority = document.getElementById("priority");
let Taskstatus = document.getElementById("status");
let TaskdueDate = document.getElementById("dueDate");

Addtask.addEventListener("submit", function (event) {
  event.preventDefault();
  console.log(TaskInput.value);
  console.log(TaskDescription.value);
  console.log(Taskpriority.value);
  console.log(Taskstatus.value);
  console.log(TaskdueDate.value);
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
