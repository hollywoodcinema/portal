// USERS
const USERS = {
  HCSTC: { password: "hcstc23", admin: false },
  ADMIN: { password: "admin23", admin: true }
};

// ELEMENTS
const loginDiv = document.getElementById("login");
const portalDiv = document.getElementById("portal");
const empIdInput = document.getElementById("empId");
const empPwInput = document.getElementById("empPw");
const errorP = document.getElementById("error");
const adminPanelDiv = document.getElementById("adminPanel");
const appsDiv = document.getElementById("apps");
const fileInput = document.getElementById("fileInput");

let isAdmin = false;
let apps = [];

// LOGIN
document.getElementById("loginBtn").addEventListener("click", () => {
  const id = empIdInput.value.trim().toUpperCase();
  const pw = empPwInput.value.trim();
  if (USERS[id] && USERS[id].password === pw) {
    isAdmin = USERS[id].admin;
    loginDiv.classList.add("hidden");
    portalDiv.classList.remove("hidden");
    if (isAdmin) adminPanelDiv.classList.remove("hidden");
    renderApps();
  } else {
    errorP.textContent = "Invalid ID or password.";
  }
});

// LOGOUT
document.getElementById("logoutBtn").addEventListener("click", () => location.reload());

// RENDER APPS
function renderApps() {
  appsDiv.innerHTML = "";
  apps.forEach((app, i) => {
    appsDiv.innerHTML += `
      <div class="app">
        <img src="${app.logo}" alt="logo">
        <strong>${app.name}</strong>
        <a href="${app.url}" target="_blank">Open</a>
        ${isAdmin ? `<button class="small" onclick="editApp(${i})">Edit</button>
                     <button class="small" onclick="deleteApp(${i})">Delete</button>` : ""}
      </div>`;
  });
}

// ADD APP
document.getElementById("addAppBtn").addEventListener("click", () => {
  const name = prompt("App name:");
  const url = prompt("App URL:");
  if (!name || !url) return;

  fileInput.onchange = () => {
    const file = fileInput.files[0];
    if (!file) return;
    const imgURL = URL.createObjectURL(file);
    apps.push({ name, url, logo: imgURL });
    renderApps();
    fileInput.value = "";
  };
  fileInput.click();
});

// EDIT APP
function editApp(i) {
  const name = prompt("App name:", apps[i].name);
  const url = prompt("App URL:", apps[i].url);
  if (name && url) {
    apps[i].name = name;
    apps[i].url = url;
    renderApps();
  }
}

// DELETE APP
function deleteApp(i) {
  if (confirm("Delete this app?")) {
    apps.splice(i, 1);
    renderApps();
  }
}
