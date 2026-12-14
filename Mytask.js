// alert('Hello Wellcome My Task Page')

let taskTbody = document.getElementById("taskTableBody");

let savedTasks = JSON.parse(localStorage.getItem("tasks"));

console.log(savedTasks);

taskTbody.innerHTML = savedTasks.map(function (item) {
  return `
    
        <tr>
             <td> ${item.Name} </td>
             <td> ${item.Priority}</td>
             <td> ${item.status}</td>
             <td>${item.dueDate}</td>
             <td>
                <button type="button">Edit</button>
                <button type="button">Delete</button>
             </td>
        </tr>
    
    `;
}).join("");
