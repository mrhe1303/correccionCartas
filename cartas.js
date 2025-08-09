// Cambié los nombres de las variables a petición de los compañeros

window.onload = function() {
  
  const suits = ["heart", "spade", "club", "diamond"];

  const values = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "K", "Q", "J", "A"];


  const suitsSymbols = {

    heart: "♥",
    spade: "♠",
    club: "♣",
    diamond: "♦"

  };

  const randomSuitIndex = Math.floor(Math.random() * suits.length);
  const randomValueIndex = Math.floor(Math.random() * values.length);

  const randomSuit = suits[randomSuitIndex];
  const randomValue = values[randomValueIndex];

  const cardContainer = document.querySelector(".card");

  cardContainer.className = "card " + randomSuit;

  document.querySelector(".number").textContent = randomValue;

  document.querySelector(".symbol1").textContent = suitsSymbols[randomSuit];
  document.querySelector(".symbol2").textContent = suitsSymbols[randomSuit];

  console.log(`Generar carta: ${randomValue} de ${randomSuit}es`);

};
