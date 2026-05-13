const btn = document.getElementById("themeToggle");

btn.addEventListener("click", () => {

document.body.classList.toggle("dark");

btn.textContent = document.body.classList.contains("dark") 
? "☀️" 
: "🌙";

});

function openMenu(){
document.getElementById("nav-links").classList.add("active");
}

function closeMenu(){
document.getElementById("nav-links").classList.remove("active");
}