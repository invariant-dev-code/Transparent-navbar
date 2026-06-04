window.addEventListener("scroll", function () {
  const nav = document.getElementById("nav");
  if (!nav) return;

  if (window.scrollY > 1000) {
    nav.style.backgroundColor = "#d4ceb0";
  } else {
    nav.style.backgroundColor = "";
  }
});
