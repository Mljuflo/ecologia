// resiliencia.js - Específico para la página de Resiliencia

document.addEventListener('DOMContentLoaded', function() {
    // ============================================
    // GRÁFICA RADAR DE RESILIENCIA POR REGIÓN
    // ============================================
    const canvas = document.getElementById('graficaResiliencia');
    if (canvas) {
        new Chart(canvas, {
            type: 'radar',
            data: {
                labels: ['Social', 'Económica', 'Ambiental', 'Infraestructura', 'Gobernanza'],
                datasets: [
                    {
                        label: 'América Latina',
                        data: [70, 55, 65, 50, 60],
                        backgroundColor: 'rgba(241, 196, 15, 0.2)',
                        borderColor: '#f1c40f',
                        pointBackgroundColor: '#f1c40f',
                        borderWidth: 2
                    },
                    {
                        label: 'Asia',
                        data: [65, 70, 55, 70, 55],
                        backgroundColor: 'rgba(46, 204, 113, 0.2)',
                        borderColor: '#2ecc71',
                        pointBackgroundColor: '#2ecc71',
                        borderWidth: 2
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom' },
                    tooltip: { backgroundColor: '#1e293b' }
                },
                scales: {
                    r: {
                        angleLines: { color: '#e2e8f0' },
                        grid: { color: '#e2e8f0' },
                        pointLabels: { font: { size: 12 } },
                        ticks: { backdropColor: 'transparent' }
                    }
                }
            }
        });
    }

    // ============================================
    // INTERACCIÓN CON TARJETAS DE PILARES
    // ============================================
    const pilarCards = document.querySelectorAll('.cards-grid .estrategia-card');
    pilarCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 20px 30px rgba(0,0,0,0.1)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
        });
    });
});