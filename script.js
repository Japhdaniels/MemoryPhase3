
const symbols = [
    "★", "♥", "●", "▲",
    "◆", "♣", "☀", "✿"
];


// Récupérer toutes les cartes
const cards = document.querySelectorAll(".card");

// Créer les paires de symboles
let cardSymbols = [...symbols, ...symbols];


/* =========================
   GESTION DES PAIRES
========================= */

// Première carte sélectionnée
let firstCard = null;

// Deuxième carte sélectionnée
let secondCard = null;

// Empêcher les clics pendant la vérification
let lockBoard = false;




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



/* =========================
   RETOURNEMENT DES CARTES
========================= */

// Fonction de retournement
function flipCard(card) {
    card.classList.add("is-flipped");
}


/* =========================
   VÉRIFICATION DES PAIRES
========================= */

function checkForMatch() {

    if (!firstCard || !secondCard) return;
    
    // Récupérer les symboles des deux cartes
    const firstSymbol = firstCard.querySelector(".card-back").textContent;
    const secondSymbol = secondCard.querySelector(".card-back").textContent;

    // Vérifier si les symboles sont identiques
    if (firstSymbol === secondSymbol) {

        // Les cartes forment une paire
        disableMatchedCards();

    } else {

        // Les cartes ne correspondent pas
        unflipCards();

    }
}



/* =========================
   CARTES CORRESPONDANTES
========================= */

function disableMatchedCards() {

    // Marquer les deux cartes comme trouvées
    firstCard.classList.add("is-matched");
    secondCard.classList.add("is-matched");

    // Réinitialiser la sélection
    resetBoard();

}



/* =========================
   CARTES NON CORRESPONDANTES
========================= */

function unflipCards() {

    // Attendre avant de retourner les cartes
    setTimeout(() => {

        // Retourner les deux cartes
        firstCard.classList.remove("is-flipped");
        secondCard.classList.remove("is-flipped");

        // Réinitialiser la sélection
        resetBoard();

    }, 900);

}



/* =========================
   RÉINITIALISATION DU PLATEAU
========================= */

function resetBoard() {

    firstCard = null;
    secondCard = null;

    lockBoard = false;

}








/* =========================
   ÉCOUTEURS DE CLIC
========================= */

cards.forEach((card) => {

    card.addEventListener("click", () => {

        // Empêcher les clics pendant la vérification
        if (lockBoard) return;

        // Empêcher de sélectionner deux fois la même carte
        if (card === firstCard) return;

        // Empêcher de sélectionner une paire déjà trouvée
        if (card.classList.contains("is-matched")) return;

        // Retourner la carte sélectionnée
        flipCard(card);

        // Si aucune première carte n'est sélectionnée
        if (firstCard === null) {

            firstCard = card;

            return;
        }

        // Enregistrer la deuxième carte
        secondCard = card;

        // Bloquer temporairement les interactions
        lockBoard = true;

        // Vérifier les deux cartes
        checkForMatch();

    });

});

