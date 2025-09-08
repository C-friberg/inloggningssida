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
    }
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
    } /* else {
        adminView.style.display = "none"; 
    } */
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


    /* Store the user with the saveUser function */
    /* Create a log out button that calls the logOut function*/
    /* Add an event listener to the button that calls the logout function */
}; 
function logOut(){
    /* Removes stored username and password from localstorage */
    /* Redirects back to the main view */
    localStorage.removeItem("username");
    adminView.style.display = "none";
    toggleLoginView();
};

function saveUser(){
    localStorage.setItem("username", username.value);
};



//Event
/* LOGIN */
/*      1: When login is clicked and admin name/pwd matches, we are directed to the login view  */
/*      2: If admin name/pwd does not match, a error message should be placed */
/* LOGIN VIEW */
/*      1: In the login view, there is a welcome text and a log out button */
/* LOG OUT BUTTON */
/*      1: When clicking the button out localStorage is wiped and user gets redirected to "main view" */