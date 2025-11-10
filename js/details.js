export class Details {
  constructor(ui) {
    this.ui = ui;
  }

 async getGameDetails(id) {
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
      `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`,
      options
    );

    const data = await response.json();
    this.ui.displayGameDetails(data);
  } catch (error) {
    console.error(" Error fetching details:", error);
  } finally {
    this.ui.hideLoader();
  }
}

}
