
const symbols = [
    "★", "♥", "●", "▲",
    "◆", "♣", "☀", "✿"
];


// Récupérer l'élément qui affiche le nombre de coups
const movesDisplay = document.getElementById("moves");

// Récupérer l'élément qui affiche le score
const scoreDisplay = document.getElementById("score");


// Récupérer toutes les cartes
const cards = document.querySelectorAll(".card");

// Créer les paires de symboles
let cardSymbols = [...symbols, ...symbols];

// Nombre de paires trouvées
let matchedPairs = 0;

// Vérifier si la partie est terminée
let gameFinished = false;


/* =========================
   GESTION DES PAIRES
========================= */

// Première carte sélectionnée
let firstCard = null;

// Deuxième carte sélectionnée
let secondCard = null;

// Empêcher les clics pendant la vérification
let lockBoard = false;

// Nombre de coups effectués par le joueur
let moves = 0;

let mismatchTimeout = null;


// Score initial du joueur
let score = 0;

// Pénalité appliquée à chaque coup
const movePenalty = 10;

// Récompense pour chaque paire trouvée
const matchBonus = 100;

// Récupérer les éléments du retour de performance
const performanceDisplay = document.getElementById("performance");

const performanceIcon = document.getElementById("performance-icon");

const performanceTitle = document.getElementById("performance-title");

const performanceDescription = document.getElementById("performance-description");


// Éléments de l'écran de fin
const gameOverDisplay = document.getElementById("game-over");

const finalScoreDisplay = document.getElementById("final-score");

const finalMovesDisplay = document.getElementById("final-moves");

const restartButton = document.getElementById("restart-button");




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

    // Ajouter une paire trouvée
    matchedPairs++;

    // Récompenser le joueur pour la paire trouvée
    updateScore(matchBonus);


    // Réinitialiser la sélection
    resetBoard();

    // Vérifier si toutes les paires sont trouvées
    if (matchedPairs === symbols.length) {

        endGame();

    }
}



/* =========================
   CARTES NON CORRESPONDANTES
========================= */

function unflipCards() {

    // Retirer 10 points pour une paire incorrecte
    updateScore(-movePenalty);

    // Attendre avant de retourner les cartes
    mismatchTimeout = setTimeout(() => {

        firstCard.classList.remove("is-flipped");
        secondCard.classList.remove("is-flipped");

        resetBoard();

        mismatchTimeout = null;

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
   MISE A JOUR DU SCORE
========================= */

function updateScore(points) {

    score += points;

    // Empêcher le score de devenir négatif
    if (score < 0) {
        score = 0;
    }

    // Mettre à jour l'affichage du score
    scoreDisplay.textContent = score;

    // Mettre à jour le retour de performance
    updatePerformance();

}


/* =========================
   RETOUR DE PERFORMANCE
========================= */

function updatePerformance() {

    // Situation initiale
    if (moves === 0) {

        performanceIcon.textContent = "🎮";

        performanceTitle.textContent =
            "Prêt à relever le défi ?";

        performanceDescription.textContent =
            "Trouve les 8 paires et essaie d'obtenir le meilleur score.";

        performanceDisplay.className =
            "performance-card is-start";

    }

    // Score inférieur à 100
    else if (score < 100) {

        performanceIcon.textContent = "🔎";

        performanceTitle.textContent =
            "Continue tes recherches !";

        performanceDescription.textContent =
            "Observe bien les cartes et mémorise les symboles.";

        performanceDisplay.className =
            "performance-card is-start";

    }

    // Score entre 100 et 299
    else if (score < 300) {

        performanceIcon.textContent = "👍";

        performanceTitle.textContent =
            "Bon début !";

        performanceDescription.textContent =
            "Tu commences à trouver tes repères. Continue ainsi !";

        performanceDisplay.className =
            "performance-card is-good";

    }

    // Score entre 300 et 499
    else if (score < 500) {

        performanceIcon.textContent = "🔥";

        performanceTitle.textContent =
            "Très belle progression !";

        performanceDescription.textContent =
            "Tu fais de bonnes associations. Garde ta concentration !";

        performanceDisplay.className =
            "performance-card is-great";

    }

    // Score supérieur ou égal à 500
    else {

        performanceIcon.textContent = "🏆";

        performanceTitle.textContent =
            "Excellent ! Tu maîtrises le jeu !";

        performanceDescription.textContent =
            "Belle performance ! Continue pour atteindre le score maximal.";

        performanceDisplay.className =
            "performance-card is-excellent";

    }

}


/* =========================
   FIN DE PARTIE
========================= */

function endGame() {

    // Indiquer que la partie est terminée
    gameFinished = true;

    // Afficher les statistiques finales
    finalScoreDisplay.textContent = score;
    finalMovesDisplay.textContent = moves;

    // Afficher l'écran de fin
    gameOverDisplay.classList.add("is-visible");

}









/* =========================
   ÉCOUTEURS DE CLIC
========================= */

cards.forEach((card) => {

    card.addEventListener("click", () => {

        // Empêcher de jouer après la fin de la partie
        if (gameFinished) return;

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

        // Ajouter un coup au compteur
        moves++;

        // Mettre à jour l'affichage du compteur
        movesDisplay.textContent = moves;


        // Bloquer temporairement les interactions
        lockBoard = true;

        // Vérifier les deux cartes
        checkForMatch();

    });

});


/* =========================
   INITIALISATION
========================= */

updatePerformance();


/* =========================
   RECOMMENCER LA PARTIE
========================= */

function restartGame() {

    // Annuler un éventuel retournement en attente
    clearTimeout(mismatchTimeout);
    mismatchTimeout = null;

    // Réinitialiser les variables
    moves = 0;
    score = 0;
    matchedPairs = 0;

    firstCard = null;
    secondCard = null;

    lockBoard = false;
    gameFinished = false;

    // Réinitialiser les affichages
    movesDisplay.textContent = moves;
    scoreDisplay.textContent = score;

    // Réinitialiser toutes les cartes
    cards.forEach((card) => {

        card.classList.remove("is-flipped");
        card.classList.remove("is-matched");

    });

    // Créer un nouveau mélange de symboles
    cardSymbols = shuffle([...symbols, ...symbols]);

    // Attribuer les nouveaux symboles
    cards.forEach((card, index) => {

        const back = card.querySelector(".card-back");

        back.textContent = cardSymbols[index];

    });

    // Masquer l'écran de fin
    gameOverDisplay.classList.remove("is-visible");

    // Actualiser le message de performance
    updatePerformance();

}

restartButton.addEventListener("click", restartGame);