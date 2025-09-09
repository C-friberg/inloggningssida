//Hämta variabler
/* const username = document.getElementById("username");
const password = document.getElementById("pwd");
const loginBtn = document.getElementById("login"); */

let view = document.getElementById("loginView");
let adminView = document.getElementById("adminView");

createLogin();

//Globala Variabler
const adminName = "test"; 
const adminPwd = "1234"; 

//Funktioner

if (localStorage.getItem("username") === adminName) {
    adminPage();
}

function login(userName, password){
    if(userName.value === adminName && password.value === adminPwd) {
        saveUser();
        adminPage();
    } else {
        console.log("Wrong Username/Password");
        insertErrorMessage();
    }
};

function insertErrorMessage(){
    const errorMessage = document.createElement("p");
    errorMessage.id="errorMsg";
    errorMessage.textContent = "Wrong username/password, try again!"; 
    view.appendChild(errorMessage);
};

function createLogin() {
    const userName = document.createElement("input");
    userName.type = "text";
    userName.id = "username";
    userName.placeholder = "Username";
    const password = document.createElement("input");
    password.type = "password";
    password.id = "pwd";
    password.placeholder = "Password";
    const loginBtn = document.createElement("button");
    loginBtn.id="login";
    loginBtn.textContent="Logga in";
    loginBtn.addEventListener("click", () => login(userName, password));
    view.appendChild(userName);
    view.appendChild(password);
    view.appendChild(loginBtn);
};
function createAdmin() {
    const heading = document.createElement("h1"); 
    heading.id = "title"
    heading.textContent = "Välkommen in!"; 
    const logOutBtn = document.createElement("button"); 
    logOutBtn.textContent = "Logga ut";
    logOutBtn.id="exit";
    view.appendChild(heading);
    view.appendChild(logOutBtn);
    logOutBtn.addEventListener("click", () => logOut());

};
function deleteLogin() {
    const deleteUsername = document.getElementById("username");
    const deletePassword = document.getElementById("pwd");
    const deleteButton = document.getElementById("login");
    const deleteErrorMessage = document.getElementById("errorMsg");
    if(deleteErrorMessage){
        deleteErrorMessage.remove();
    };
    deleteUsername.remove();
    deletePassword.remove();
    deleteButton.remove();
};
function deleteAdmin() {
    const deleteHeading = document.getElementById("title");
    const deleteButton = document.getElementById("exit");
    deleteHeading.remove();
    deleteButton.remove();
};

function createAdminView() {
    const title = document.createElement("h1");
    title.textContent = "Välkommen in!"; 
    adminView.appendChild(title); 
    const logOutBtn = document.createElement("button");
    logOutBtn.textContent = "Logga ut";
    adminView.appendChild(logOutBtn);
    logOutBtn.addEventListener("click", () => logOut());
};

function adminPage(){
    console.log("Hello! Welcome to the admin page")
    deleteLogin();  
    createAdmin();
}; 

function logOut(){
    localStorage.removeItem("username");
    deleteAdmin();
    createLogin();
};

function saveUser(){
    localStorage.setItem("username", username.value);
};

