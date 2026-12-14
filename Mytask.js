let taskTbody = document.getElementById("taskTableBody");

let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

taskTbody.innerHTML = savedTasks
  .map(function (item, index) {
    return `
    <tr>
      <td>${item.Name}</td>
      <td>${item.Priority}</td>
      <td>${item.status}</td>
      <td>${item.dueDate}</td>
      <td>
               <button type="button" class="EditBtn" data-index="${index}">Edit</button>
              <button type="button" class="DeleteBtn" data-index="${index}">Delete</button>
      </td>
    </tr>
  `;
  })
  .join("");

// Ab buttons select karo
let Edit = taskTbody.querySelectorAll(".EditBtn");
let Deletee = taskTbody.querySelectorAll(".DeleteBtn");

// Edit.forEach(function (event) {
//   btn.addEventListener("click", function () {
//      alert('Hello Edit Btn')
//     let index = event.target.dataset.index;
//     console.log(index);
//   });
// });

// Deletee.forEach(function (event) {
//   btn.addEventListener("click", function () {
//     alert('Hello Delete Btn')
//     let index = event.target.dataset.index;
//     console.log(index);
//   });
// });

Edit.forEach(function (btn) {
  btn.addEventListener("click", function (event) {
    let index = event.target.dataset.index;
    // alert("Edit button clicked: " + index);
    console.log(index);
  });
});

Deletee.forEach(function (btn) {
  btn.addEventListener("click", function (event) {
    let index = event.target.dataset.index;

    savedTasks.splice(index, 1);

    console.log(savedTasks);
    localStorage.setItem("tasks", JSON.stringify(savedTasks));
    alert("Delete button clicked: " + index);

    displayTasks();
    console.log(index);
  });
});




function displayTasks() {
  taskTbody.innerHTML = savedTasks
    .map(function (item, index) {
      return `
        <tr>
          <td>${item.Name}</td>
          <td>${item.Priority}</td>
          <td>${item.status}</td>
          <td>${item.dueDate}</td>
          <td>
            <button type="button" class="EditBtn" data-index="${index}">Edit</button>
            <button type="button" class="DeleteBtn" data-index="${index}">Delete</button>
          </td>
        </tr>
      `;
    })
    .join("");
}


displayTasks();