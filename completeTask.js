// alert("Hello complete Task page")

let completeTask = document.getElementById("completedTableBody");
let completeCount = document.getElementById("completedCount");
// let complationStatus = document.getElementById("completionStatus");
let complationStatus = document.getElementById("completionStatus");

let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

let completeTasks = savedTasks.filter(function (item) {
  return item.status === "Completed";
});

console.log(completeTasks);
console.log(completeTasks);

completeTask.innerHTML = completeTasks
  .map(function (item) {
    return `
    <tr>
      <td>${item.Name}</td>
      <td>${item.Priority}</td>
      <td>${item.status}</td>
      <td>${item.dueDate}</td>
    </tr>
  `;
  })
  .join("");

completeCount.textContent = completeTasks.length;

let totalTasks = savedTasks.length;

let percentage =
  totalTasks === 0 ? 0 : (completeTasks.length / totalTasks) * 100;
complationStatus.textContent = percentage.toFixed(2) + "%";

console.log("Total Tasks:", savedTasks.length);
console.log("Completed Tasks:", completeTasks.length);
console.log("Percentage:", percentage);
