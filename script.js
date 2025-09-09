//Hämta variabler
const username = document.getElementById("username");
const password = document.getElementById("pwd");
const loginBtn = document.getElementById("login");

let view = document.getElementById("loginView");
let adminView = document.getElementById("adminView");

/* Change this to call the login function*/
loginBtn.addEventListener("click", () => {
    login();
});

//Globala Variabler
const adminName = "test"; 
const adminPwd = "1234"; 

//Funktioner

if (localStorage.getItem("username") === adminName) {
    adminPage();
}

function login(){
    if(username.value === adminName && password.value === adminPwd) {
        saveUser();
        adminPage();
    } else {
        console.log("Wrong Username/Password");
        insertErrorMessage();
    }
};

function insertErrorMessage(){
    const errorMessage = document.createElement("p");
    errorMessage.textContent = "Wrong username/password, try again!"; 
    view.appendChild(errorMessage);
};

/* Changes the login view */
function toggleLoginView() {
    if(view.style.display === "none") {
        view.style.display = "block"; 
    } else {
        view.style.display = "none"; 
    }
};

function toggleAdminView() {
    if(adminView.style.display === "none") {
        adminView.style.display = "block"; 
    } 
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
    toggleLoginView();  
    createAdminView();
}; 

function logOut(){
    localStorage.removeItem("username");
    adminView.style.display = "none";
    toggleLoginView();
};

function saveUser(){
    localStorage.setItem("username", username.value);
};

