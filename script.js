//Hämta variabler
const username = document.getElementById("username");
const password = document.getElementById("pwd");
const loginBtn = document.getElementById("login");

loginBtn.addEventListener("click", () => {
    succesfulLogin();
});

//Globala Variabler
const adminName = "test"; 
const adminPwd = "1234"; 

//Funktioner
function login() {};

function succesfulLogin(){
    if(username.value === adminName && password.value === adminPwd) {
        console.log("Welcome");
    } else {
        console.log("Wrong Username/Password");
    }
}; 

function adminPage(){}; 
function unsuccessfulLogin(){}; 
function logOut(){};
function saveUser(){};

//Event
/* LOGIN */
/*      1: When login is clicked and admin name/pwd matches, we are directed to the login view  */
/*      2: If admin name/pwd does not match, a error message should be placed */
/* LOGIN VIEW */
/*      1: In the login view, there is a welcome text and a log out button */
/* LOG OUT BUTTON */
/*      1: When clicking the button out localStorage is wiped and user gets redirected to "main view" */