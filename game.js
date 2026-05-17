// 游戏配置
const CONFIG = {
    gameWidth: 250,
    gameHeight: 250,
    playerSize: 50,
    triggerSize: 50,
    moveDistance: 50,
    gridSize: 50,
    localStorageKey: 'gameHistory'  // localStorage key
};

// 16个事件数据（基础分值）- 魔法少女主题
const EVENTS = [
    { id: 1, name: "发现魔法金币", description: "✨ 你在地上发现了一枚闪闪发光的魔法金币！", score: 20, icon: "💰", colorClass: "trigger-color-1", monologue: "嘻嘻~又找到金币了呢，今天的运气真不错！" },
    { id: 2, name: "找到魔力宝石", description: "💎 哇！这是一颗稀有的蓝宝石，蕴含着强大的魔力！", score: 30, icon: "💠", colorClass: "trigger-color-2", monologue: "好漂亮的宝石...感觉里面的魔力在呼唤我！" },
    { id: 3, name: "遇到魔法精灵", description: "🧚 一位友善的魔法精灵分享了有用的秘密！", score: 10, icon: "🧚", colorClass: "trigger-color-3", monologue: "谢谢你告诉我这些~我们一起努力吧！" },
    { id: 4, name: "发现魔法之门", description: "🚪 墙后隐藏着一扇神秘的魔法之门！", score: 15, icon: "🌸", colorClass: "trigger-color-4", monologue: "这扇门...感觉通向某个未知的地方呢..." },
    { id: 5, name: "找到古老地图", description: "🗺️ 这张魔法地图标注了地牢的结构！", score: 25, icon: "📜", colorClass: "trigger-color-5", monologue: "有了这个地图，就不会迷路啦！嗯...让我仔细看看..." },
    { id: 6, name: "发现魔法宝箱", description: "🎁 一个装满魔法财宝的箱子！", score: 40, icon: "👑", colorClass: "trigger-color-6", monologue: "哇！宝箱！不知道里面有什么惊喜呢~" },
    { id: 7, name: "解开魔法谜题", description: "🌟 你破解了墙上的魔法符文谜题！", score: 20, icon: "✨", colorClass: "trigger-color-7", monologue: "这种谜题难不倒我！毕竟我是优等生嘛~" },
    { id: 8, name: "找到魔法药水", description: "⚗️ 一瓶粉色的魔力恢复药水！", score: 15, icon: "🧴", colorClass: "trigger-color-8", monologue: "粉色的是草莓味的吧？一定是的！咕噜咕噜..." },
    { id: 9, name: "发现隐藏房间", description: "🏰 你发现了一个隐藏的魔法藏宝室！", score: 30, icon: "🌟", colorClass: "trigger-color-9", monologue: "居然有隐藏房间！好厉害的感觉！像是冒险故事一样！" },
    { id: 10, name: "击败暗影兽", description: "🦊 你用魔法赶走了一只挡路的暗影兽！", score: 25, icon: "🌙", colorClass: "trigger-color-10", monologue: "哼~想挡我的路没门！魔法少女是不会退缩的！" },
    { id: 11, name: "踩中魔法陷阱", description: "⚡ 哎呀！你踩中了一个黑暗魔法陷阱！", score: -10, icon: "⚡", colorClass: "trigger-color-11", monologue: "呜...好痛！要小心一点才行...不能再大意了！" },
    { id: 12, name: "遇到暗影盗贼", description: "🦊 一个暗影盗贼抢走了你的一些魔法水晶！", score: -15, icon: "🐺", colorClass: "trigger-color-12", monologue: "呀！我的水晶！太过分了！...不过我一定要拿回来！" },
    { id: 13, name: "被暗影箭击中", description: "🏹 墙上射出一支暗影毒箭！", score: -20, icon: "💀", colorClass: "trigger-color-13", monologue: "好险！差一点点就...呼...我要更加警惕才行！" },
    { id: 14, name: "迷失在幻境", description: "🌫️ 这里的魔法幻境让你有些困惑...", score: -10, icon: "🌀", colorClass: "trigger-color-14", monologue: "这是哪里...我好像迷路了...别怕，相信自己一定能走出去的！" },
    { id: 15, name: "触发黑暗诅咒", description: "🔮 你触发了古老的黑暗诅咒！", score: -25, icon: "🌑", colorClass: "trigger-color-15", monologue: "呜...被诅咒了...身体变得好沉重...但我绝不会放弃的！" },
    { id: 16, name: "遇到暗影 BOSS", description: "👑 一只强大的暗影魔兽挡住了去路！", score: -30, icon: "🐉", colorClass: "trigger-color-16", monologue: "这、这么强大的暗影...！但是...但是我一定要战胜你！大家都在看着我呢！" }
];

// 游戏状态
const gameState = {
    // 本次游戏数据
    currentLevel: 1,
    totalScore: 0,
    levelScores: [],  // 各关卡积分明细
    playerX: 0,
    playerY: 0,
    triggers: [],
    currentLevelScore: 0,  // 当前关卡积分

    // 对话框状态
    isDialogOpen: false,
    isLevelCompleteOpen: false,
    isSettlementOpen: false
};

// 历史数据
let historyScore = 0;

// 获取DOM元素
const player = document.getElementById('player');
const gameArea = document.getElementById('game-area');
const scoreDisplay = document.getElementById('score');

// 事件对话框元素
const eventDialog = document.getElementById('event-dialog');
const dialogIcon = document.getElementById('dialog-icon');
const dialogTitle = document.getElementById('dialog-title');
const dialogDescription = document.getElementById('dialog-description');
const dialogScore = document.getElementById('dialog-score');
const dialogButton = document.getElementById('dialog-button');

// 关卡完成对话框元素
const levelCompleteDialog = document.getElementById('level-complete-dialog');
const levelCompleteMessage = document.getElementById('level-complete-message');
const nextLevelButton = document.getElementById('next-level-button');
const exitGameButton = document.getElementById('exit-game-button');

// 结算页面元素
const settlementPage = document.getElementById('settlement-page');
const finalScore = document.getElementById('final-score');
const finalLevels = document.getElementById('final-levels');
const historyScoreDisplay = document.getElementById('history-score');
const restartButton = document.getElementById('restart-button');

// 独白区域元素
const monologueBox = document.getElementById('monologue-box');
const monologueText = document.getElementById('monologue-text');

// 表情列表
const expressions = {
    happy: "( ✧ω✧ )",
    excited: "( ☆▽☆ )",
    calm: "( ◡‿◡ )",
    worried: "( ◉‿◉ )",
    sad: "( ◡︿◡ )",
    surprised: "( ◉▽◉ )",
    determined: "( ➤ω➤ )",
    love: "( ◕‿◕ )"
};

let currentExpression = 'happy';

// ============ 工具函数 ============

// 计算当前关卡倍率
function getLevelMultiplier() {
    return 1.0 + (gameState.currentLevel - 1) * 0.1;
}

// 应用倍率计算实际积分
function calculateScore(baseScore) {
    const multiplier = getLevelMultiplier();
    return Math.round(baseScore * multiplier);
}

// 生成随机位置（对齐网格）
function generateRandomPosition() {
    const maxX = CONFIG.gameWidth / CONFIG.gridSize;
    const maxY = CONFIG.gameHeight / CONFIG.gridSize;
    const x = Math.floor(Math.random() * maxX) * CONFIG.gridSize;
    const y = Math.floor(Math.random() * maxY) * CONFIG.gridSize;
    return { x, y };
}

// 检查位置是否与玩家或其他触发对象重叠
function isPositionOccupied(x, y, existingTriggers) {
    if (x < CONFIG.playerSize && y < CONFIG.playerSize) {
        return true;
    }
    for (const trigger of existingTriggers) {
        if (trigger.x === x && trigger.y === y) {
            return true;
        }
    }
    return false;
}

// ============ localStorage 操作 ============

// 从 localStorage 读取历史积分
function loadHistoryScore() {
    try {
        const data = localStorage.getItem(CONFIG.localStorageKey);
        if (data) {
            const parsed = JSON.parse(data);
            historyScore = parsed.totalScore || 0;
        }
    } catch (e) {
        console.error('读取历史积分失败:', e);
        historyScore = 0;
    }
}

// 保存历史积分到 localStorage
function saveHistoryScore() {
    try {
        const data = {
            totalScore: historyScore
        };
        localStorage.setItem(CONFIG.localStorageKey, JSON.stringify(data));
    } catch (e) {
        console.error('保存历史积分失败:', e);
    }
}

// ============ 游戏初始化 ============

// 初始化触发对象
function initTriggers() {
    const oldTriggers = document.querySelectorAll('.trigger');
    oldTriggers.forEach(t => t.remove());
    gameState.triggers = [];
    gameState.currentLevelScore = 0;

    EVENTS.forEach((eventData, index) => {
        let position;
        let attempts = 0;
        const maxAttempts = 100;

        do {
            position = generateRandomPosition();
            attempts++;
        } while (isPositionOccupied(position.x, position.y, gameState.triggers) && attempts < maxAttempts);

        const triggerElement = document.createElement('div');
        triggerElement.className = `trigger ${eventData.colorClass}`;
        triggerElement.style.left = position.x + 'px';
        triggerElement.style.top = position.y + 'px';
        triggerElement.id = `trigger-${index}`;
        gameArea.appendChild(triggerElement);

        gameState.triggers.push({
            id: index,
            x: position.x,
            y: position.y,
            event: eventData,
            element: triggerElement,
            active: true
        });
    });
}

// 重置游戏到第1关
function resetGame() {
    // 关闭所有对话框
    eventDialog.classList.remove('active');
    levelCompleteDialog.classList.remove('active');
    settlementPage.classList.remove('active');

    // 重置对话框状态
    gameState.isDialogOpen = false;
    gameState.isLevelCompleteOpen = false;
    gameState.isSettlementOpen = false;

    // 清除花朵
    clearFlowers();

    gameState.currentLevel = 1;
    gameState.totalScore = 0;
    gameState.levelScores = [];
    gameState.playerX = 0;
    gameState.playerY = 0;
    gameState.currentLevelScore = 0;

    updatePlayerPosition();
    updateScore();
    initTriggers();
}

// 初始化游戏
function init() {
    loadHistoryScore();
    resetGame();

    // 显示默认表情
    updateExpression('happy');

    // 显示初始独白
    setTimeout(() => {
        showMonologue("好，我要开始冒险啦！大家一起加油吧~ ✨");
    }, 500);
}

// ============ 更新函数 ============

// 更新玩家位置
function updatePlayerPosition() {
    player.style.left = gameState.playerX + 'px';
    player.style.top = gameState.playerY + 'px';
}

// 更新积分显示
function updateScore() {
    scoreDisplay.textContent = gameState.totalScore;

    // 根据积分更新表情
    if (gameState.totalScore >= 100) {
        updateExpression('excited'); // 超开心
    } else if (gameState.totalScore >= 50) {
        updateExpression('happy'); // 开心
    } else if (gameState.totalScore >= 0) {
        updateExpression('calm'); // 平静
    } else if (gameState.totalScore >= -30) {
        updateExpression('worried'); // 担心
    } else {
        updateExpression('sad'); // 难过
    }
}

// ============ 对话框函数 ============

// 显示事件对话框
function showEventDialog(eventData, actualScore) {
    gameState.isDialogOpen = true;

    dialogIcon.textContent = eventData.icon;
    dialogTitle.textContent = eventData.name;
    dialogDescription.textContent = eventData.description;

    if (actualScore > 0) {
        dialogScore.textContent = `积分 +${actualScore}`;
        dialogScore.className = 'dialog-score positive';
    } else {
        dialogScore.textContent = `积分 ${actualScore}`;
        dialogScore.className = 'dialog-score negative';
    }

    eventDialog.classList.add('active');
}

// 显示浮动文字（新版）
function showFloatingText(eventData, actualScore) {
    // 创建浮动文字元素
    const floatingText = document.createElement('div');
    floatingText.className = 'floating-text';

    // 设置内容
    const scoreText = actualScore >= 0 ? `+${actualScore}` : `${actualScore}`;
    floatingText.innerHTML = `${eventData.icon} ${scoreText}`;

    // 设置位置（在玩家位置）
    floatingText.style.left = gameState.playerX + 'px';
    floatingText.style.top = gameState.playerY + 'px';

    // 根据玩家位置调整飘动方向
    // 如果在游戏区域上半部分，向下飘；否则向上飘
    if (gameState.playerY < 100) {
        floatingText.style.setProperty('--float-y', '20px');
        floatingText.classList.add('float-down');
    } else {
        floatingText.style.setProperty('--float-y', '-20px');
        floatingText.classList.add('float-up');
    }

    // 根据积分正负设置颜色
    if (actualScore >= 0) {
        floatingText.style.color = '#7fff00';
        floatingText.style.textShadow = '0 0 5px #7fff00, 0 0 10px #7fff00';
    } else {
        floatingText.style.color = '#ff6b6b';
        floatingText.style.textShadow = '0 0 5px #ff6b6b, 0 0 10px #ff6b6b';
    }

    // 添加到游戏区域
    gameArea.appendChild(floatingText);

    // 1秒后移除
    setTimeout(() => {
        floatingText.remove();
    }, 1000);
}

// 关闭事件对话框
function closeEventDialog() {
    eventDialog.classList.remove('active');
    gameState.isDialogOpen = false;

    // 检查关卡是否完成
    checkLevelComplete();
}

// 显示关卡完成对话框
function showLevelCompleteDialog() {
    gameState.isLevelCompleteOpen = true;

    levelCompleteMessage.innerHTML = `
        第 <span>${gameState.currentLevel}</span> 关完成<br>
        本关积分: <span>${gameState.currentLevelScore >= 0 ? '+' : ''}${gameState.currentLevelScore}</span><br>
        当前总积分: <span>${gameState.totalScore}</span>
    `;

    levelCompleteDialog.classList.add('active');
}

// 进入下一关
function nextLevel() {
    levelCompleteDialog.classList.remove('active');
    gameState.isLevelCompleteOpen = false;

    // 清除花朵
    clearFlowers();

    gameState.currentLevel++;
    gameState.currentLevelScore = 0;
    gameState.playerX = 0;
    gameState.playerY = 0;

    updatePlayerPosition();
    initTriggers();
}

// 清除所有花朵
function clearFlowers() {
    if (gameState.flowers && gameState.flowers.length > 0) {
        gameState.flowers.forEach(flower => {
            flower.classList.remove('bloom-sync');
            flower.remove();
        });
        gameState.flowers = [];
    }
}

// 触发花朵同步绽放特效
function triggerFlowerBloomEffect(callback) {
    if (!gameState.flowers || gameState.flowers.length === 0) {
        callback();
        return;
    }

    // 添加游戏区域光晕效果
    gameArea.classList.add('flower-celebration');

    // 移除所有花朵的绽放动画类
    gameState.flowers.forEach(flower => {
        flower.classList.remove('bloom-sync');
        // 强制重绘
        void flower.offsetWidth;
    });

    // 添加同步绽放动画类
    setTimeout(() => {
        gameState.flowers.forEach(flower => {
            flower.classList.add('bloom-sync');
        });

        // 2秒后执行回调（显示对话框）
        setTimeout(() => {
            // 移除游戏区域光晕
            gameArea.classList.remove('flower-celebration');
            if (callback) callback();
        }, 2000);
    }, 50);
}

// 显示结算页面
function showSettlementPage() {
    gameState.isSettlementOpen = true;

    // 累加本次积分到历史
    historyScore += gameState.totalScore;
    saveHistoryScore();

    finalScore.textContent = gameState.totalScore;
    finalLevels.textContent = gameState.currentLevel;
    historyScoreDisplay.textContent = historyScore;

    settlementPage.classList.add('active');
}

// ============ 游戏逻辑 ============

// 检查关卡是否完成
function checkLevelComplete() {
    const allTriggered = gameState.triggers.every(t => !t.active);
    if (allTriggered) {
        // 检查是否所有格子都有花朵
        if (checkAllFlowers()) {
            // 触发花朵同步绽放特效
            triggerFlowerBloomEffect(() => {
                showLevelCompleteDialog();
            });
        } else {
            showLevelCompleteDialog();
        }
    }
}

// 跳过关卡
function skipLevel() {
    if (gameState.isDialogOpen || gameState.isLevelCompleteOpen || gameState.isSettlementOpen) {
        return;
    }

    // 记录当前关卡积分
    gameState.levelScores.push(gameState.currentLevelScore);
    showLevelCompleteDialog();
}

// 碰撞检测
function checkCollision() {
    if (gameState.isDialogOpen) return;

    const playerRight = gameState.playerX + CONFIG.playerSize;
    const playerBottom = gameState.playerY + CONFIG.playerSize;

    for (const trigger of gameState.triggers) {
        if (!trigger.active) continue;

        const triggerRight = trigger.x + CONFIG.triggerSize;
        const triggerBottom = trigger.y + CONFIG.triggerSize;

        const overlap = !(
            playerRight <= trigger.x ||
            gameState.playerX >= triggerRight ||
            playerBottom <= trigger.y ||
            gameState.playerY >= triggerBottom
        );

        if (overlap) {
            triggerEvent(trigger);
            break;
        }
    }
}

// 触发事件
function triggerEvent(trigger) {
    trigger.active = false;
    trigger.element.style.display = 'none';

    // 计算实际积分（应用倍率）
    const actualScore = calculateScore(trigger.event.score);
    gameState.totalScore += actualScore;
    gameState.currentLevelScore += actualScore;

    updateScore();
    showFloatingText(trigger.event, actualScore);

    // 显示角色内心独白
    showMonologue(trigger.event.monologue);

    // 不设置 isDialogOpen = true，因为浮动文字不会阻止玩家继续移动

    // 短暂延迟后检查关卡完成
    setTimeout(() => {
        checkLevelComplete();
    }, 50);
}

// 显示角色内心独白
function showMonologue(text) {
    // 切换到文字模式
    monologueText.classList.remove('expression-mode');
    monologueText.classList.add('text-mode');
    monologueText.classList.add('monologue-appear');

    // 显示独白文字
    monologueText.textContent = text;

    // 3秒后切换回表情模式
    setTimeout(() => {
        monologueText.classList.remove('monologue-appear');
        monologueText.classList.remove('text-mode');
        monologueText.classList.add('expression-mode');
        monologueText.textContent = expressions[currentExpression];
    }, 3000);
}

// 更新默认表情
function updateExpression(type) {
    if (expressions[type]) {
        currentExpression = type;

        // 如果当前是表情模式，直接更新表情
        if (monologueText.classList.contains('expression-mode')) {
            monologueText.textContent = expressions[type];
        }
    }
}

// 移动玩家
function movePlayer(dx, dy) {
    if (gameState.isDialogOpen || gameState.isLevelCompleteOpen || gameState.isSettlementOpen) {
        return;
    }

    // 记录移动前的位置
    const oldX = gameState.playerX;
    const oldY = gameState.playerY;

    const newX = gameState.playerX + dx;
    const newY = gameState.playerY + dy;

    const maxX = CONFIG.gameWidth - CONFIG.playerSize;
    const maxY = CONFIG.gameHeight - CONFIG.playerSize;

    // 检查位置是否真的发生了变化
    let positionChanged = false;

    if (newX >= 0 && newX <= maxX && newX !== oldX) {
        gameState.playerX = newX;
        positionChanged = true;
    }
    if (newY >= 0 && newY <= maxY && newY !== oldY) {
        gameState.playerY = newY;
        positionChanged = true;
    }

    // 只有位置真正变化时才继续
    if (positionChanged) {
        updatePlayerPosition();

        // 添加移动拖尾特效
        player.classList.add('moving');
        setTimeout(() => {
            player.classList.remove('moving');
        }, 300);

        // 在旧位置（角色刚离开的地方）生成花朵和花瓣
        createFlowerFootprint(oldX, oldY);
        createFallingPetals(oldX, oldY);

        checkCollision();
    }
}

// 创建花朵足迹
function createFlowerFootprint(x, y) {
    const flower = document.createElement('div');
    flower.className = 'flower';

    // 记录花朵的格子坐标
    flower.dataset.gridX = x;
    flower.dataset.gridY = y;

    // 随机选择花朵颜色
    const colors = ['pink', 'purple', 'white'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    flower.classList.add(randomColor);

    // 设置位置（在指定位置中心）
    flower.style.left = (x + 15) + 'px';
    flower.style.top = (y + 15) + 'px';

    // 随机旋转角度
    const rotation = Math.random() * 360;
    flower.style.transform = `rotate(${rotation}deg)`;

    // 添加到游戏区域
    gameArea.appendChild(flower);

    // 保存花朵元素引用，以便关卡清除时使用
    if (!gameState.flowers) {
        gameState.flowers = [];
    }
    gameState.flowers.push(flower);
}

// 检查是否所有格子都有花朵
function checkAllFlowers() {
    // 5x5 = 25个格子
    const totalGrids = 25;
    const flowerCount = gameState.flowers ? gameState.flowers.length : 0;

    return flowerCount >= totalGrids;
}

// 创建飘落花瓣
function createFallingPetals(x, y) {
    // 随机生成1-3片花瓣
    const petalCount = Math.floor(Math.random() * 3) + 1;

    for (let i = 0; i < petalCount; i++) {
        setTimeout(() => {
            const petal = document.createElement('div');
            petal.className = 'petal';

            // 随机位置（在指定位置周围）
            const offsetX = (Math.random() - 0.5) * 40;
            const offsetY = (Math.random() - 0.5) * 40;
            petal.style.left = (x + 20 + offsetX) + 'px';
            petal.style.top = (y + 20 + offsetY) + 'px';

            // 随机大小
            const scale = 0.5 + Math.random() * 0.5;
            petal.style.transform = `scale(${scale})`;

            // 随机颜色
            const colors = ['#ff69b4', '#ff1493', '#ffd9ff', '#9370db'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            petal.style.background = `radial-gradient(ellipse at center, ${randomColor} 0%, #ff1493 100%)`;

            // 添加到游戏区域
            gameArea.appendChild(petal);

            // 2秒后移除花瓣
            setTimeout(() => {
                petal.remove();
            }, 2000);
        }, i * 100);
    }
}

// ============ 事件监听 ============

// 键盘事件监听
document.addEventListener('keydown', function(event) {
    // 结算页面按任意键重新开始
    if (gameState.isSettlementOpen) {
        event.preventDefault();
        settlementPage.classList.remove('active');
        gameState.isSettlementOpen = false;
        resetGame();
        return;
    }

    // 关卡完成对话框
    if (gameState.isLevelCompleteOpen) {
        return; // 必须点击按钮
    }

    // 事件对话框 - 浮动文字模式下不需要手动关闭，玩家可以继续移动
    // 保留这个检查以防需要切换回对话框模式
    if (gameState.isDialogOpen) {
        return;
    }

    // 跳关 - Tab键
    if (event.key === 'Tab') {
        event.preventDefault();
        skipLevel();
        return;
    }

    // 正常移动控制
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

// 事件对话框按钮
dialogButton.addEventListener('click', closeEventDialog);

// 关卡完成对话框按钮
nextLevelButton.addEventListener('click', nextLevel);
exitGameButton.addEventListener('click', showSettlementPage);

// 结算页面按钮
restartButton.addEventListener('click', function() {
    settlementPage.classList.remove('active');
    gameState.isSettlementOpen = false;
    resetGame();
});

// 启动游戏
init();
