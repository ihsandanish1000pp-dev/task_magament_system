// alert('Hello wellcome to Settings Page')

// ===============================
// Profile Settings
// ===============================

let settingsForm = document.querySelector("form");

let userName = document.getElementById("userName");
let userEmail = document.getElementById("userEmail");
let userPassword = document.getElementById("userPassword");

// Page load hone par saved profile show karo
let savedProfile = JSON.parse(localStorage.getItem("profile")) || {};

userName.value = savedProfile.name || "";
userEmail.value = savedProfile.email || "";

// Form Submit
settingsForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let profile = {
    name: userName.value,
    email: userEmail.value,
    password: userPassword.value,
  };

  localStorage.setItem("profile", JSON.stringify(profile));

  alert("Profile Settings Saved Successfully!");

  userPassword.value = "";
});

// ===============================
// Email Notifications
// ===============================

let notifications = document.getElementById("notifications");

notifications.checked = localStorage.getItem("notifications") === "true";

notifications.addEventListener("change", function () {
  localStorage.setItem("notifications", notifications.checked);

  alert(
    notifications.checked ? "Notifications Enabled" : "Notifications Disabled",
  );
});

// ===============================
// Dark Mode
// ===============================

let darkMode = document.getElementById("darkMode");

// Saved Dark Mode setting
darkMode.checked = localStorage.getItem("darkMode") === "true";

// Dark Mode function
function applyDarkMode() {
  if (darkMode.checked) {
    document.body.classList.add("dark-mode");
  } else {
    document.body.classList.remove("dark-mode");
  }
}

// Page load par Dark Mode apply karo
applyDarkMode();

// Checkbox change
darkMode.addEventListener("change", function () {
  localStorage.setItem("darkMode", darkMode.checked);

  applyDarkMode();
});
