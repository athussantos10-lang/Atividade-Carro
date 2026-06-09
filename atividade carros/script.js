// Select DOM elements
const carWhite = document.getElementById('white');
const carRed = document.getElementById('red');
const btnBranco = document.getElementById('branco');
const btnVermelho = document.getElementById('vermelho');
const result = document.getElementById('result');
const btnResetar = document.getElementById('resetar');
const btnAcelerar = document.getElementById('acelerar');
const btnDesacelerar = document.getElementById('desacelerar');

// App state
let selectedCar = null; // 'white' or 'red'
let whiteCarPos = 60;   // initial top position in px
let redCarPos = 60;     // initial top position in px

const TOP_LIMIT = 10;   // top limit of the track
const BOTTOM_LIMIT = 60; // bottom limit (initial position)
const STEP = 10;        // movement step in pixels

// Function to show/hide control buttons
function toggleControls(show) {
    const displayStyle = show ? 'block' : 'none';
    btnResetar.style.display = displayStyle;
    btnAcelerar.style.display = displayStyle;
    btnDesacelerar.style.display = displayStyle;
}

// Function to update the style of the text result element
function updateResultStyle(isWhite) {
    if (isWhite) {
        result.style.color = 'black';
    } else {
        result.style.color = ''; // reset to inherit or default
    }
}

// Function to select a car
function selectCar(car) {
    selectedCar = car;
    
    if (car === 'white') {
        result.textContent = 'Branco';
        document.body.style.backgroundColor = 'white';
        document.body.style.color = 'black';
        updateResultStyle(true);
    } else if (car === 'red') {
        result.textContent = 'Vermelho';
        document.body.style.backgroundColor = 'red';
        document.body.style.color = 'white';
        updateResultStyle(false);
    }
    
    toggleControls(true);
}

// Function to reset the application
function resetApp() {
    selectedCar = null;
    whiteCarPos = 60;
    redCarPos = 60;
    
    // Reset car positions in DOM
    carWhite.style.top = '60px';
    carRed.style.top = '60px';
    
    // Reset background and text
    document.body.style.backgroundColor = 'black';
    document.body.style.color = 'white';
    
    // Reset result text and color
    result.textContent = '?';
    result.style.color = '';
    
    // Hide controls
    toggleControls(false);
}

// Function to accelerate (move up)
function accelerate() {
    if (!selectedCar) {
        alert('Selecione primeiro um dos carros.');
        return;
    }
    
    if (selectedCar === 'white') {
        whiteCarPos = TOP_LIMIT;
        carWhite.style.top = `${whiteCarPos}px`;
    } else if (selectedCar === 'red') {
        redCarPos = TOP_LIMIT;
        carRed.style.top = `${redCarPos}px`;
    }
}

// Function to decelerate (move down)
function decelerate() {
    if (!selectedCar) {
        alert('Selecione primeiro um dos carros.');
        return;
    }
    
    if (selectedCar === 'white') {
        whiteCarPos = BOTTOM_LIMIT;
        carWhite.style.top = `${whiteCarPos}px`;
    } else if (selectedCar === 'red') {
        redCarPos = BOTTOM_LIMIT;
        carRed.style.top = `${redCarPos}px`;
    }
}

// Function to move up step-by-step (for keypress)
function stepUp() {
    if (!selectedCar) {
        alert('Selecione primeiro um dos carros.');
        return;
    }
    
    if (selectedCar === 'white') {
        whiteCarPos = Math.max(TOP_LIMIT, whiteCarPos - STEP);
        carWhite.style.top = `${whiteCarPos}px`;
    } else if (selectedCar === 'red') {
        redCarPos = Math.max(TOP_LIMIT, redCarPos - STEP);
        carRed.style.top = `${redCarPos}px`;
    }
}

// Function to move down step-by-step (for keypress)
function stepDown() {
    if (!selectedCar) {
        alert('Selecione primeiro um dos carros.');
        return;
    }
    
    if (selectedCar === 'white') {
        whiteCarPos = Math.min(BOTTOM_LIMIT, whiteCarPos + STEP);
        carWhite.style.top = `${whiteCarPos}px`;
    } else if (selectedCar === 'red') {
        redCarPos = Math.min(BOTTOM_LIMIT, redCarPos + STEP);
        carRed.style.top = `${redCarPos}px`;
    }
}

// Event Listeners for selecting cars
carWhite.addEventListener('click', () => selectCar('white'));
btnBranco.addEventListener('click', () => selectCar('white'));

carRed.addEventListener('click', () => selectCar('red'));
btnVermelho.addEventListener('click', () => selectCar('red'));

// Event Listeners for controls
btnResetar.addEventListener('click', resetApp);
btnAcelerar.addEventListener('click', accelerate);
btnDesacelerar.addEventListener('click', decelerate);

// Keyboard Event Listener
window.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp') {
        event.preventDefault(); // prevent scrolling
        stepUp();
    } else if (event.key === 'ArrowDown') {
        event.preventDefault(); // prevent scrolling
        stepDown();
    }
});
