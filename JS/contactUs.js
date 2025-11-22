const phoneInput = document.getElementById("yourPhone");
const passwordInput = document.getElementById("yourPassword");
const emailInput = document.getElementById("yourEmail");
const nameInput = document.getElementById("yourName");
const rePasswordInput = document.getElementById("rePassowrd");
const numberInput = document.getElementById("yourNumber");
const phoneAlert = document.getElementById("phoneAlert");
const passwordAlert = document.getElementById("passwordAlert");
const emailAlert = document.getElementById("emailAlert");
const btn = document.getElementById("btn-sub");
phoneInput.addEventListener("input", () => {
    const phoneRegex = /^\d{10}$/;
    if(!phoneRegex.test(phoneInput.value)){
        phoneAlert.classList.remove("d-none");
    } else {
        phoneAlert.classList.add("d-none");
    }
});
passwordInput.addEventListener("input", () => {
    const passRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    if(!passRegex.test(passwordInput.value)){
        passwordAlert.classList.remove("d-none");
    } else {
        passwordAlert.classList.add("d-none");
    }
});
emailInput.addEventListener("input", () => {
    const emailRegex = /^\S+@\S+\.\S+$/;
    if(!emailRegex.test(emailInput.value)){
        emailAlert.classList.remove("d-none");
    } else {
        emailAlert.classList.add("d-none");
    }
});
btn.addEventListener("click" ,() => {
    phoneInput.value="";
    emailInput.value="";
    passwordInput.value="";
    nameInput.value="";
    numberInput.value="";
    rePasswordInput.value="";
});