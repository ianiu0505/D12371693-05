const gameBoard = document.getElementById('game-board');
const movesElement = document.getElementById('moves');

// --- 設定區：請把這裡換成你圖片的實際檔名 ---
// 這裡只需要填入 10 張圖片的路徑 (對應 20 個格子)
const myImages = [
    './game images/0ec1139dce51e51a491e36c7d8d25d82.jpg',
    './game images/1286754abf9ded48b1d11c2d8e9b7052.jpg',
    './game images/16576ac537934a1c31227886cbdb1669.jpg',
    './game images/2c9bdbd2f2796e7a206b35b40cc80f9c.jpg',
    './game images/837e7d1d0e8435fce68364408c81ce50.jpg',
    './game images/8e24501acf9bf727c5fe24af0855c99d.jpg',
    './game images/b1c44020eef8a56dd5a34fe430c4fdb5.jpg',
    './game images/Clash of Clans.jpg',
    './game images/e642efef3d612de2cac768894625b84a.jpg',
    './game images/c649ae8923688ae11a2165a367fbb6e3.jpg',
];

let cards = [];
let flippedCards = [];
let moves = 0;
let lockBoard = false; // 增加一個鎖定狀態，防止連點

function startGame() {
    gameBoard.innerHTML = '';
    moves = 0;
    movesElement.innerText = `步數: ${moves}`;
    flippedCards = [];
    lockBoard = false;

    // 1. 複製一份圖片陣列來湊成對 (10張變成20張)
    const cardValues = [...myImages, ...myImages];
    
    // 2. 洗牌
    for (let i = cardValues.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cardValues[i], cardValues[j]] = [cardValues[j], cardValues[i]];
    }

    // 3. 生成卡片 (這次裡面包的是 img 標籤)
    cardValues.forEach(imgSrc => {
        const card = document.createElement('div');
        card.classList.add('card');
        
        // 注意：這裡的 card-front 裡面改成 <img src="...">
        card.innerHTML = `
            <div class="card-front">
                <img src="${imgSrc}" alt="memory card">
            </div>
            <div class="card-back"></div>
        `;
        
        card.addEventListener('click', () => flipCard(card));
        gameBoard.appendChild(card);
    });
}

function flipCard(card) {
    // 鎖定狀態下、翻超過兩張、或是點擊已經翻開的卡片時不做反應
    if (lockBoard) return;
    if (card === flippedCards[0]) return; // 防止點擊同一張卡兩次
    if (card.classList.contains('flipped') || card.classList.contains('matched')) return;

    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        moves++;
        movesElement.innerText = `步數: ${moves}`;
        checkForMatch();
    }
}

function checkForMatch() {
    const [card1, card2] = flippedCards;
    
    // 比對圖片的路徑 src 是否相同
    const img1 = card1.querySelector('img').src;
    const img2 = card2.querySelector('img').src;

    if (img1 === img2) {
        disableCards();
    } else {
        unflipCards();
    }
}

function disableCards() {
    flippedCards[0].classList.add('matched');
    flippedCards[1].classList.add('matched');
    flippedCards = [];
}

function unflipCards() {
    lockBoard = true; // 鎖定盤面，防止在翻回去的過程中玩家亂點
    setTimeout(() => {
        flippedCards[0].classList.remove('flipped');
        flippedCards[1].classList.remove('flipped');
        flippedCards = [];
        lockBoard = false; // 解除鎖定
    }, 1000);
}

// 啟動遊戲
startGame();