document.addEventListener('DOMContentLoaded', () => {
    console.log("Скрипт загружен! Сайт Бананы у Серёжи готов к работе.");
});
// js/script.js
function toggleMenu() {
    const nav = document.querySelector('nav');
    // Переключает класс 'active' у навигации
    nav.classList.toggle('active');
}
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault(); // Отменяем обычный переход
        
        const targetId = this.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth' // Плавная магия
        });
    });
});
const bananaFacts = [
    "Бананы — это технически ягоды!",
    "Бананы помогают бороться со стрессом.",
    "В одном банане около 105 калорий.",
    "Бананы у Серёжи — самые свежие в мире!"
];

function showRandomFact() {
    const randomIndex = Math.floor(Math.random() * bananaFacts.length);
    alert(bananaFacts[randomIndex]);
}