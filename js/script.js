const supabaseUrl = 'https://wrofnbvvuqakdecxjohp.supabase.co'; 
const supabaseKey = 'sb_publishable_HjdqTTiHDf9m3wIepf3ZRQ_SI_Z638b'; 
const supabase = supabase.createClient(supabaseUrl, supabaseKey);

for(let i=1;i<=31;i++){
document.getElementById("day").innerHTML += `<option>${i}</option>`;
}

const months = [
"January","February","March","April","May","June",
"July","August","September","October","November","December"
];

months.forEach(month=>{
document.getElementById("month").innerHTML += `<option>${month}</option>`;
});

for(let i=2025;i>=1950;i--){
document.getElementById("year").innerHTML += `<option>${i}</option>`;
}

function openSignup(){

document.getElementById("loginPage").classList.add("hidden");
document.getElementById("signupPage").classList.remove("hidden");

}

function createAccount(){

let username = document.getElementById("username").value;
let day = document.getElementById("day").value;
let month = document.getElementById("month").value;
let year = document.getElementById("year").value;
let phoneEmail = document.getElementById("phoneEmail").value;
let password = document.getElementById("password").value;
let confirmPassword = document.getElementById("confirmPassword").value;
let terms = document.getElementById("terms").checked;

let signupError = document.getElementById("signupError");

signupError.innerHTML = "";

if(
username === "" ||
day === "" ||
month === "" ||
year === "" ||
phoneEmail === "" ||
password === "" ||
confirmPassword === ""
){
signupError.innerHTML = "Fill all fields correctly";
return;
}

if(password !== confirmPassword){
signupError.innerHTML = "Passwords do not match";
return;
}

if(!terms){
signupError.innerHTML = "Accept terms and conditions";
return;
}

let user = {
username,
day,
month,
year,
phoneEmail,
password
};

localStorage.setItem(phoneEmail, JSON.stringify(user));

alert("Account created successfully");

document.getElementById("signupPage").classList.add("hidden");
document.getElementById("loginPage").classList.remove("hidden");

}

function login(){

let loginPhone = document.getElementById("loginPhone").value;
let loginPassword = document.getElementById("loginPassword").value;

let errorMessage = document.getElementById("errorMessage");

let storedUser = localStorage.getItem(loginPhone);

if(storedUser === null){

errorMessage.innerHTML = "Incorrect details";
return;

}

let userData = JSON.parse(storedUser);

if(userData.password === loginPassword){

localStorage.setItem("currentUser", loginPhone);

window.location.href = "feed.html";

}else{

errorMessage.innerHTML = "Incorrect details";

}

}
