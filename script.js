// alert('Wellcome to task Managemet System')

let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
console.log(savedTasks);

// let TaskBody = document.getElementById("recentTasksBody");
let recentTasksBody = document.getElementById("recentTasksBody");

let totalTasks = savedTasks.length;

let pendingTasks = savedTasks.filter(function (item) {
  return item.status === "Pending";
});

let progressTasks = savedTasks.filter(function (item) {
  return item.status === "In Progress";
});

let completedTasks = savedTasks.filter(function (item) {
  return item.status === "Completed";
});

document.getElementById("totalTasks").textContent = totalTasks;
document.getElementById("pendingTasks").textContent = pendingTasks.length;
document.getElementById("progressTasks").textContent = progressTasks.length;
document.getElementById("completedTasks").textContent = completedTasks.length;

console.log("Total Tasks:", totalTasks);
console.log("Pending Tasks:", pendingTasks.length);
console.log("In Progress:", progressTasks.length);
console.log("Completed Tasks:", completedTasks.length);



 
let recentTasks = savedTasks.slice(-5).reverse();

recentTasksBody.innerHTML = recentTasks.map(function(item) {
    return `
        <tr>
            <td>${item.Name}</td>
            <td>${item.Priority}</td>
            <td>${item.status}</td>
            <td>${item.dueDate}</td>
        </tr>
    `;
}).join("");
