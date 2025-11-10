import { Games } from "./games.js";
import { Details } from "./details.js";
import { UI } from "./ui.js";

const ui = new UI();
const games = new Games(ui);
const details = new Details(ui);


games.getGames("mmorpg");

const categoryLinks = document.querySelectorAll(".category");

categoryLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    categoryLinks.forEach((l) => l.classList.remove("active"));

    link.classList.add("active");

    const category = link.dataset.category;
    games.getGames(category);
  });
});


// document.getElementById("backBtn").addEventListener("click", () => {
//   ui.showSection("games");
// });

window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});
