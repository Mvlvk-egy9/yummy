const sideBar1 = document.getElementById("sideBar1");
const sideBar2 = document.getElementById("sideBar2");
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
btn1.addEventListener("click" , () => {
    sideBar1.classList.replace("d-block","d-none");  
    sideBar2.classList.replace("d-none","d-block");   
    sideBar2.style.animation = "slide 0.5s forwards"; 
});
btn2.addEventListener("click" , () => {
    sideBar2.classList.replace("d-block","d-none");   
    sideBar1.classList.replace("d-none","d-block");   
    sideBar1.style.animation = "slide 0.5s forwards"; 
});





document.addEventListener("DOMContentLoaded", function () {
    const isHomePage = location.pathname.endsWith("index.html") || location.pathname === "/" || location.pathname === "";
    if (isHomePage) {
        const sideBar1 = document.getElementById("sideBar1");
        const sideBar2 = document.getElementById("sideBar2");
        if (sideBar1 && sideBar2) {
            sideBar1.classList.replace("d-none", "d-block");
            sideBar2.classList.add("d-none");
        }
    }
});