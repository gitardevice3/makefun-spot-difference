// Spot the Difference — entry point. The game ships as a single offline index.html.
export const game = { title: "Spot the Difference", levels: 10, differencesPerLevel: 3, offline: true };
console.log(`${game.title}: open index.html to play (${game.levels} levels)`);
