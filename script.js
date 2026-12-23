
const symbols = [
    "★", "♥", "●", "▲",
    "◆", "♣", "☀", "✿"
];


// Récupérer toutes les cartes
const cards = document.querySelectorAll(".card");

// Créer les paires de symboles
let cardSymbols = [...symbols, ...symbols];

// Mélanger les symboles
function shuffle(array) {

    for (let i = array.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}

// Mélanger les symboles
cardSymbols = shuffle(cardSymbols);

// Attribuer un symbole à chaque carte
cards.forEach((card, index) => {

    const back = card.querySelector(".card-back");

    back.textContent = cardSymbols[index];

});
