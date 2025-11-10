import { Details } from "./details.js";

export class UI {
  constructor() {
    this.gamesContainer = document.getElementById("games-container");
    this.detailsContainer = document.getElementById("details-container");
    this.details = new Details(this);
  }

  displayGames(games) {
    this.gamesContainer.innerHTML = "";

    games.forEach((game) => {
      const col = document.createElement("div");
      col.classList.add("col-md-4", "col-lg-3");

      col.innerHTML = `
        <div class="card bg-black text-light h-100 shadow-sm border-0">
          <img src="${game.thumbnail}" class="card-img-top" alt="${game.title}">
          <div class="card-body">
            <h5 class="card-title">${game.title}</h5>
            <p class="card-text text-secondary small">${game.short_description.slice(0, 60)}...</p>
            
          </div>
          <button class="btn btn-outline-warning w-50 mx-auto mb-4 view-btn rounded-pill stretched-link">View Details</button>
        </div>
      `;

      col.querySelector(".view-btn").addEventListener("click", () => {
        this.showSection("details");
        this.details.getGameDetails(game.id);
      });

      this.gamesContainer.appendChild(col);
    });
  }

 displayGameDetails(game) {
  this.detailsContainer.innerHTML = `
    <div class="container position-relative">
      <button id="closeDetails" class="btn btn-outline-light position-absolute top-0 end-0 mt-2 me-2 rounded-circle p-2">
        <i class="fa-solid fa-xmark"></i>
      </button>
      <h2 class="fw-bold mb-5">Details Game</h2>
      <div class="row g-4 p-4 rounded-4 bg-secondary bg-opacity-10 border border-secondary shadow-lg">
        <div class="col-md-5">
          <img
            src="${game.thumbnail}"
            class="img-fluid rounded-4 shadow"
            alt="${game.title}"
          />
        </div>
        <div class="col-md-7">
          <h3 class="fw-bold mb-3">
            Title: <span class="text-info">${game.title}</span>
          </h3>
          <ul class="list-unstyled mb-4">
            <li class="mb-2">
              <strong>Category:</strong>
              <span class="badge bg-info text-dark">${game.genre}</span>
            </li>
            <li class="mb-2">
              <strong>Platform:</strong>
              <span class="badge bg-primary">${game.platform}</span>
            </li>
            <li>
              <strong>Status:</strong>
              <span class="badge bg-success">${game.status}</span>
            </li>
          </ul>

          <p class="text-secondary lh-lg">${game.description}</p>

          <a
            href="${game.game_url}"
            target="_blank"
            class="btn btn-outline-warning fw-semibold px-4 py-2 mt-3"
          >
            Show Game
          </a>
        </div>
      </div>
    </div>
  `;


  document.getElementById("closeDetails").addEventListener("click", () => {
    document.getElementById("details-section").classList.add("d-none");
    document.getElementById("games-section").classList.remove("d-none");
  });
}



  showSection(sectionName) {
    const gamesSec = document.getElementById("games-section");
    const detailsSec = document.getElementById("details-section");

    if (sectionName === "games") {
      gamesSec.classList.remove("d-none");
      detailsSec.classList.add("d-none");
    } else {
      gamesSec.classList.add("d-none");
      detailsSec.classList.remove("d-none");
    }
  }

  showLoader() {
    document.getElementById("loader").classList.remove("d-none");
  }

  hideLoader() {
    document.getElementById("loader").classList.add("d-none");
  }
}
