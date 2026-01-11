let score = 0;
let clickPower = 1;
let level = 1;
let upgradeCost = 10;

const scoreElement = document.getElementById('score');
const powerElement = document.getElementById('power');
const levelElement = document.getElementById('level');
const clickBtn = document.getElementById('clickBtn');
const upgradeBtn = document.getElementById('upgradeBtn');
const resetBtn = document.getElementById('resetBtn');
const character = document.getElementById('character');
const messageElement = document.getElementById('message');

function updateUI() {
    scoreElement.textContent = score;
    powerElement.textContent = clickPower;
    levelElement.textContent = level;
    upgradeBtn.innerHTML = `<i class="fas fa-arrow-up"></i> Улучшить (${upgradeCost} очков)`;
}

function showMessage(text, duration = 2000) {
    messageElement.textContent = text;
    messageElement.style.opacity = '1';

    setTimeout(() => {
        messageElement.style.opacity = '0';
    }, duration);
}

function clickAction() {
    score += clickPower;
    updateUI();

    // Анимация клика
    character.classList.add('pulse');
    setTimeout(() => character.classList.remove('pulse'), 300);

    if (score % 50 === 0) {
        level++;
        showMessage(`🎉 Уровень повышен! Теперь вы ${level} уровня!`);
    }
}

function upgrade() {
    if (score >= upgradeCost) {
        score -= upgradeCost;
        clickPower++;
        upgradeCost = Math.floor(upgradeCost * 1.5);
        showMessage('⚡ Сила клика увеличена!');
        updateUI();
    } else {
        showMessage('❌ Недостаточно очков для улучшения!');
    }
}

function resetGame() {
    if (confirm('Вы уверены, что хотите сбросить прогресс?')) {
        score = 0;
        clickPower = 1;
        level = 1;
        upgradeCost = 10;
        updateUI();
        showMessage('🔄 Игра сброшена!');
    }
}

function shareScore() {
    // В реальном приложении здесь будет отправка данных в бот
    showMessage('📤 Результат отправлен в Telegram!');

    // Отправка данных обратно в бот
    if (window.Telegram && window.Telegram.WebApp) {
        window.Telegram.WebApp.sendData(JSON.stringify({
            score: score,
            level: level,
            action: 'share'
        }));
    }
}

// Обработчики событий
clickBtn.addEventListener('click', clickAction);
character.addEventListener('click', clickAction);
upgradeBtn.addEventListener('click', upgrade);
resetBtn.addEventListener('click', resetGame);

// Инициализация Telegram Web App
if (window.Telegram && window.Telegram.WebApp) {
    Telegram.WebApp.ready();
    Telegram.WebApp.expand();
    Telegram.WebApp.enableClosingConfirmation();
}

// Автоматическое сохранение
setInterval(() => {
    localStorage.setItem('gameScore', score);
    localStorage.setItem('gamePower', clickPower);
    localStorage.setItem('gameLevel', level);
}, 5000);

// Загрузка сохраненной игры
window.onload = function() {
    const savedScore = localStorage.getItem('gameScore');
    const savedPower = localStorage.getItem('gamePower');
    const savedLevel = localStorage.getItem('gameLevel');

    if (savedScore) {
        score = parseInt(savedScore);
        clickPower = parseInt(savedPower) || 1;
        level = parseInt(savedLevel) || 1;
        upgradeCost = 10 * Math.pow(1.5, clickPower - 1);
        updateUI();
        showMessage('🎮 Прогресс загружен!', 1500);
    }
};

updateUI();