// 游戏配置
const CONFIG = {
    gameWidth: 800,
    gameHeight: 600,
    playerSize: 50,
    triggerSize: 50,
    moveDistance: 50
};

// 游戏状态
const gameState = {
    playerX: 0,
    playerY: 0,
    triggerX: 400,
    triggerY: 300,
    triggerActive: true
};

// 获取DOM元素
const player = document.getElementById('player');
const trigger = document.getElementById('trigger');

// 初始化触发对象位置
function initTrigger() {
    trigger.style.left = gameState.triggerX + 'px';
    trigger.style.top = gameState.triggerY + 'px';
}

// 更新玩家位置
function updatePlayerPosition() {
    player.style.left = gameState.playerX + 'px';
    player.style.top = gameState.playerY + 'px';
}

// 碰撞检测
function checkCollision() {
    if (!gameState.triggerActive) return false;

    const playerRight = gameState.playerX + CONFIG.playerSize;
    const playerBottom = gameState.playerY + CONFIG.playerSize;
    const triggerRight = gameState.triggerX + CONFIG.triggerSize;
    const triggerBottom = gameState.triggerY + CONFIG.triggerSize;

    // 检测是否有重叠
    const overlap = !(
        playerRight <= gameState.triggerX ||
        gameState.playerX >= triggerRight ||
        playerBottom <= gameState.triggerY ||
        gameState.playerY >= triggerBottom
    );

    if (overlap) {
        triggerEvent();
    }

    return overlap;
}

// 触发事件
function triggerEvent() {
    gameState.triggerActive = false;
    trigger.style.display = 'none';
    alert('你触发了事件！');
}

// 移动玩家
function movePlayer(dx, dy) {
    const newX = gameState.playerX + dx;
    const newY = gameState.playerY + dy;

    // 边界检测
    const maxX = CONFIG.gameWidth - CONFIG.playerSize;
    const maxY = CONFIG.gameHeight - CONFIG.playerSize;

    if (newX >= 0 && newX <= maxX) {
        gameState.playerX = newX;
    }
    if (newY >= 0 && newY <= maxY) {
        gameState.playerY = newY;
    }

    updatePlayerPosition();
    checkCollision();
}

// 键盘事件监听
document.addEventListener('keydown', function(event) {
    switch(event.key) {
        case 'ArrowUp':
            event.preventDefault();
            movePlayer(0, -CONFIG.moveDistance);
            break;
        case 'ArrowDown':
            event.preventDefault();
            movePlayer(0, CONFIG.moveDistance);
            break;
        case 'ArrowLeft':
            event.preventDefault();
            movePlayer(-CONFIG.moveDistance, 0);
            break;
        case 'ArrowRight':
            event.preventDefault();
            movePlayer(CONFIG.moveDistance, 0);
            break;
    }
});

// 初始化游戏
function init() {
    initTrigger();
    updatePlayerPosition();
}

// 启动游戏
init();
