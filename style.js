const canvas = document.getElementById('game-container').getContext('2d');
const width = canvas.width;
const height = canvas.height;

let snake = [{ x: 50, y: 50 }];
let direction = { x: 1, y: 0 };
let aiEnabled = false;

function drawSnake() {
    canvas.clearRect(0, 0, width, height);
    snake.forEach(segment => {
        canvas.fillStyle = 'black';
        canvas.fillRect(segment.x, segment.y, 20, 20);
    });
}

function moveSnake() {
    const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };
    if (head.x >= width || head.x < 0 || head.y >= height || head.y < 0) {
        alert('Game Over');
        return;
    }

    snake.unshift(head);
    snake = snake.slice(0, snake.length - 1);
}

function drawFood() {
    const foodX = Math.floor(Math.random() * width / 20) * 20;
    const foodY = Math.floor(Math.random() * height / 20) * 20;
    canvas.fillStyle = 'red';
    canvas.fillRect(foodX, foodY, 20, 20);
}

function checkCollision() {
    return snake[0].x === food.x && snake[0].y === food.y;
}

function aiPathfinding() {
    const foodLocation = { x: food.x, y: food.y };
    const headLocation = { x: snake[0].x, y: snake[0].y };

    const dx = Math.abs(headLocation.x - foodLocation.x);
    const dy = Math.abs(headLocation.y - foodLocation.y);

    if (dx > dy) {
        direction.x = Math.sign(dx);
        direction.y = 0;
    } else {
        direction.x = 0;
        direction.y = Math.sign(dy);
    }

    moveSnake();
}

function toggleAI() {
    aiEnabled = !aiEnabled;
    if (aiEnabled) {
        aiPathfinding();
    }
}

function gameLoop() {
    drawSnake();
    drawFood();

    if (checkCollision()) {
        food = { x: Math.floor(Math.random() * width / 20) * 20, y: Math.floor(Math.random() * height / 20) * 20 };
        snake.push({ x: 50, y: 50 });
    }

    moveSnake();
    drawSnake();

    if (aiEnabled) {
        aiPathfinding();
    }

    requestAnimationFrame(gameLoop);
}

drawFood();
gameLoop();
