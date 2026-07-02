// Seleciona todos os elementos com a classe 'card'
const cards = document.querySelectorAll('.card');

// Adiciona um evento de clique para cada um deles
cards.forEach(card => {
    card.addEventListener('click', function() {
        // Altera (liga/desliga) a classe 'is-flipped' ao clicar
        this.classList.toggle('is-flipped');
    });
});