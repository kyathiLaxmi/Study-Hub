let signup = false;

function toggle(){
  signup = !signup;

  document.getElementById("signinForm").style.display =
    signup ? "none" : "block";

  document.getElementById("signupForm").style.display =
    signup ? "block" : "none";

  document.getElementById("title").innerText =
    signup ? "Welcome Back!" : "Hello, Welcome!";

  document.getElementById("text").innerText =
    signup ? "Already registered?" : "Don't have an account?";

  document.querySelector(".panel button").innerText =
    signup ? "SIGN IN" : "SIGN UP";
}

/* REGISTER */
function register(){
  const n = document.getElementById("su_name").value.trim();
  const e = document.getElementById("su_email").value.trim();
  const p = document.getElementById("su_pass").value.trim();

  if(n === "" || e === "" || p === ""){
    alert("All fields are mandatory");
    return;
  }

  if(localStorage.getItem(e)){
    alert("User already registered with this email");
    return;
  }

  localStorage.setItem(e, JSON.stringify({
    name: n,
    password: p
  }));

  alert("Registration successful");
  toggle();
}

/* LOGIN */
function login(){
  const e = document.getElementById("loginEmail").value.trim();
  const p = document.getElementById("loginPass").value.trim();

  const user = JSON.parse(localStorage.getItem(e));

  if(!user){
    alert("User not registered");
    return;
  }

  if(user.password !== p){
    alert("Wrong password");
    return;
  }

  localStorage.setItem("loggedUser", user.name);
  window.location.href = "home.html";
}
