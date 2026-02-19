const searchBar = document.getElementById("searchBar");
const cards = document.querySelectorAll(".event-card");

searchBar.addEventListener("keyup", function () {
  const keyword = this.value.toLowerCase();

  cards.forEach((card) => {
    const title = card.querySelector(".event-title").textContent.toLowerCase();
    const info = card.querySelector(".event-info").textContent.toLowerCase();

    if (title.includes(keyword) || info.includes(keyword)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});