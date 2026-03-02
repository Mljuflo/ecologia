// animaciones.js - Efectos de entrada y hover para tarjetas

document.addEventListener('DOMContentLoaded', function() {
    // Animación de aparición con Intersection Observer
    const cards = document.querySelectorAll('.estrategia-card, .recurso-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.2 });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });

    // Efecto hover mejorado (ya definido en CSS, pero podemos añadir algo extra)
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'all 0.3s ease';
        });
    });
});