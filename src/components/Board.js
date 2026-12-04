const API_URL = "http://192.168.3.20:3000/api/games";

async function getGames() {
  const response = await fetch(API_URL);
  return response.json();
}

async function postGames(game) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(game),
  });
  return response.json();
}

async function deleteGames(id) {
  const response = await fetch(API_URL + "/" + id, {
    method: "DELETE",
  });
  return response.json();
}

export { getGames, postGames, deleteGames };
