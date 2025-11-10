export class Games {
  constructor(ui) {
    this.ui = ui;
  }

 async getGames(category) {
  try {
    this.ui.showLoader(); 

    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "0fcce21917mshc584893d5fb04d3p14f1b5jsn0e18f9784635",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };

    const response = await fetch(
      `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`,
      options
    );

    const data = await response.json();
    this.ui.displayGames(data);
  } catch (error) {
    console.error(" Error fetching games:", error);
  } finally {
    this.ui.hideLoader();
  }
}

}
