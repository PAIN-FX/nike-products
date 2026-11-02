const msg=document.getElementById("popMessage");
const btn=document.getElementById("loginBtn");
const signupPopMessage=document.getElementById("signupPopMessage");

// login
const loginButton=document.getElementById("loginButton");
const loginSignupButton=document.getElementById("loginSignupButton");

// signup
const signupButton=document.getElementById("signupButton");
const signupLoginButton=document.getElementById("signupLoginButton");


const signupCont=document.getElementById("signupCont");
const signinCont=document.getElementById("signinCont");



let email="muna@gmail.com";
let password="1234";

btn.onclick=()=>{

    let idEmail=document.getElementById("idEmail").value;
    let idpassword=document.getElementById("idPassword").value;

    if(idEmail===email && idpassword===password){
        window.location.href="/home.html";
    }else{
        msg.textContent=`incorrect Email or Password`;
    }

};


// login--signup
loginSignupButton.addEventListener("click",()=>{
    signupCont.classList.add("appear");
    signinCont.classList.add("disappear");

});

// signup--login
signupLoginButton.addEventListener("click",()=>{
    signupCont.classList.remove("appear");
    signinCont.classList.remove("disappear");

});