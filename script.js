const grid = document.getElementById('grid');
const scoreEl = document.getElementById('score');
const finalScoreEl = document.getElementById('final-score');
const flipSound = new Audio('flip.mp3');
const winSound = new Audio('win.mp3');

let cardsChosen = [];
let cardsChosenId = [];
let cardsWon = [];
let score = 0;

// Game Data - Lemon & Yellow Emojis
const cardArray = [
    { name: 'lemon', img: '🍋' }, { name: 'lemon', img: '🍋' },
    { name: 'star', img: '⭐' }, { name: 'star', img: '⭐' },
    { name: 'bolt', img: '⚡' }, { name: 'bolt', img: '⚡' },
    { name: 'sun', img: '☀️' }, { name: 'sun', img: '☀️' },
    { name: 'crown', img: '👑' }, { name: 'crown', img: '👑' },
    { name: 'fire', img: '🔥' }, { name: 'fire', img: '🔥' }
];

// Shuffle Cards
cardArray.sort(() => 0.5 - Math.random());

function createBoard() {
    cardArray.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.setAttribute('data-id', index);
        card.innerHTML = `
            <div class="card-front">${item.img}</div>
            <div class="card-back"></div>
        `;
        card.addEventListener('click', flipCard);
        grid.appendChild(card);
    });
}

function flipCard() {
    let cardId = this.getAttribute('data-id');
    
    // Prevent double clicking same card or more than 2 cards
    if(!cardsChosenId.includes(cardId) && cardsChosen.length < 2) {
        // Play flip sound
        flipSound.currentTime = 0;
        flipSound.play();
        
        this.classList.add('flipped');
        cardsChosen.push(cardArray[cardId].name);
        cardsChosenId.push(cardId);

        if (cardsChosen.length === 2) {
            setTimeout(checkForMatch, 700);
        }
    }
}

function checkForMatch() {
    const cards = document.querySelectorAll('.card');
    const optionOneId = cardsChosenId[0];
    const optionTwoId = cardsChosenId[1];

    if (cardsChosen[0] === cardsChosen[1]) {
        // MATCH FOUND!
        score += 20;
        scoreEl.textContent = score;
        cardsWon.push(cardsChosen);
        
        // Remove click listener from matched cards
        cards[optionOneId].removeEventListener('click', flipCard);
        cards[optionTwoId].removeEventListener('click', flipCard);
    } else {
        // NO MATCH - Flip back
        cards[optionOneId].classList.remove('flipped');
        cards[optionTwoId].classList.remove('flipped');
    }

    cardsChosen = [];
    cardsChosenId = [];

    // WIN CONDITION
    if (cardsWon.length === cardArray.length / 2) {
        winSound.play();
        document.getElementById('game-over').classList.remove('hidden');
        finalScoreEl.textContent = score;
    }
}

createBoard();