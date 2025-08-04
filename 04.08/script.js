
class Game {
    /**
     * Inicializa uma nova instância do jogo
     * @param {number} optionsCount - Número de opções de cores a serem exibidas (padrão: 4)
     */
    constructor(optionsCount = 4) {
        this.optionsCount = optionsCount; // Quantidade de opções de cores
        this.colors = []; // Array para armazenar as cores da rodada atual
        this.correctColor = null; // Correta cor a ser adivinhada
        this.score = 0; // Pontuação do jogador
        this.round = 1; // Rodada atual
        this.isRoundActive = true; // Controla se a rodada está ativa para interação
    }

    /**
     * Gera uma cor hexadecimal aleatória
     * @returns {string} Cor no formato "#RRGGBB"
     */
    generateRandomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    /**
     * Inicia uma nova rodada do jogo
     * Gera novas cores aleatórias e define a cor correta
     */
    startNewRound() {
        this.colors = []; // Limpa o array de cores
        this.isRoundActive = true; // Ativa a rodada para interação

        // Gera as cores aleatórias
        for (let i = 0; i < this.optionsCount; i++) {
            this.colors.push(this.generateRandomColor());
        }

        // Escolhe uma cor aleatória como a correta
        const randomIndex = Math.floor(Math.random() * this.optionsCount);
        this.correctColor = this.colors[randomIndex];
    }
}

// Seleção dos elementos do DOM
const colorCodeDisplay = document.getElementById('color-code');
const optionsContainer = document.getElementById('options-container');
const scoreDisplay = document.getElementById('score');
const roundDisplay = document.getElementById('round');
const feedbackMessage = document.getElementById('feedback-message');
const resetButton = document.getElementById('reset-button');

// Cria uma nova instância do jogo
const game = new Game();

/**
 * Renderiza o jogo na tela, atualizando todos os elementos visuais
 */
function renderGame() {
    // Atualiza o placar
    scoreDisplay.textContent = game.score;
    roundDisplay.textContent = game.round;

    // Exibe o código da cor correta (sem revelar a cor)
    colorCodeDisplay.textContent = game.correctColor ? game.correctColor : '#??????';

    // Limpa as opções anteriores
    optionsContainer.innerHTML = '';

    // Cria as novas opções de cores
    game.colors.forEach(color => {
        const colorOption = document.createElement('div');
        colorOption.className = 'color-option';
        colorOption.style.backgroundColor = color;
        colorOption.dataset.color = color; // Armazena o código da cor no elemento
        optionsContainer.appendChild(colorOption);
    });
}

/**
 * Manipula o clique em uma opção de cor
 * @param {Event} event - O evento de clique
 */
function handleColorClick(event) {
    // Verifica se o clique foi em uma opção de cor e se a rodada está ativa
    if (!game.isRoundActive || !event.target.classList.contains('color-option')) {
        return;
    }

    const selectedColor = event.target.dataset.color;
    
    // Verifica se a cor selecionada está correta
    if (selectedColor === game.correctColor) {
        game.score++; // Incrementa a pontuação
        feedbackMessage.textContent = 'Correto!';
        feedbackMessage.style.color = '#28a745';
        event.target.classList.add('correct'); // Destaca a opção correta
        
        // Destaca todas as opções incorretas (bônus)
        document.querySelectorAll('.color-option').forEach(option => {
            if (option.dataset.color !== game.correctColor) {
                option.classList.add('wrong');
            }
        });
    } else {
        feedbackMessage.textContent = 'Incorreto!';
        feedbackMessage.style.color = '#dc3545';
        event.target.classList.add('wrong'); // Destaca a opção errada
        
        // Destaca a opção correta (feedback visual)
        document.querySelectorAll('.color-option').forEach(option => {
            if (option.dataset.color === game.correctColor) {
                option.classList.add('correct');
            }
        });
    }

    // Finaliza a rodada
    game.isRoundActive = false;
    resetButton.classList.add('visible'); // Mostra o botão de próxima rodada
    colorCodeDisplay.textContent = game.correctColor; // Revela a cor correta
}

/**
 * Manipula o clique no botão de próxima rodada
 */
function handleResetClick() {
    game.round++; // Incrementa a rodada
    game.startNewRound(); // Prepara uma nova rodada
    renderGame(); // Atualiza a tela
    
    // Limpa o feedback e esconde o botão
    feedbackMessage.textContent = '';
    resetButton.classList.remove('visible');
}

// Adiciona os event listeners
optionsContainer.addEventListener('click', handleColorClick);
resetButton.addEventListener('click', handleResetClick);

// Inicializa o jogo quando a página carrega
window.addEventListener('DOMContentLoaded', () => {
    game.startNewRound();
    renderGame();
});