const nav = document.querySelector(".menu");
const button = document.querySelector("bar");

function menuBar() {
  nav.classList.toggle("active");
}

button.addEventListener("click", menuBar);

alert("👍");
