let darkModeIcon = document.getElementById("darkModeIcon");
let lightModeIcon = document.getElementById("lightModeIcon");

darkModeIcon.addEventListener("click", () => {
  document.body.style.background = "black";
  document.body.style.color = "white";
  lightModeIcon.classList.remove("d-none");
  darkModeIcon.classList.add("d-none");
});

lightModeIcon.addEventListener("click", () => {
  document.body.style.background = "white";
  document.body.style.color = "black";
  darkModeIcon.classList.remove("d-none");
  lightModeIcon.classList.add("d-none");
});
