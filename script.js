let homeBoard = document.getElementById('home-board');
let guestBoard = document.getElementById('guest-board');
let newGameBtn = document.getElementById('new-game-btn');

let homeScore = 0;
let guestScore = 0;

homeBoard.innerText = String(homeScore).padStart(2, '0');
guestBoard.innerText = String(guestScore).padStart(2, '0');

function pointsAdd(number, side) {
    if (side === 'home') {
        homeScore += number;
        homeBoard.innerText = String(homeScore).padStart(2, '0');
    }

    if (side === 'guest') {
        guestScore += number;
        guestBoard.innerText = String(guestScore).padStart(2, '0');
    }
}


newGameBtn.addEventListener('click', () => {
    homeScore = 0;
    guestScore = 0;

    homeBoard.innerText = String(homeScore).padStart(2, '0');
    guestBoard.innerText = String(guestScore).padStart(2, '0');
});