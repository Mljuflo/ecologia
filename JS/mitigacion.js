// mitigacion.js - Específico para la página de Mitigación

document.addEventListener('DOMContentLoaded', function() {
    // ============================================
    // GRÁFICA DE EVOLUCIÓN DE EMISIONES GLOBALES
    // ============================================
    const canvas = document.getElementById('graficaMitigacion');
    if (canvas) {
        new Chart(canvas, {
            type: 'line',
            data: {
                labels: ['1990', '2000', '2010', '2020', '2030 (proyección)'],
                datasets: [{
                    label: 'Emisiones (GtCO₂)',
                    data: [22.7, 25.1, 33.1, 34.8, 32.0],
                    borderColor: '#2ecc71',
                    backgroundColor: 'rgba(46, 204, 113, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.3,
                    pointBackgroundColor: '#2ecc71',
                    pointBorderColor: 'white',
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: { 
                        backgroundColor: '#1e293b',
                        callbacks: {
                            label: (ctx) => `${ctx.raw} GtCO₂`
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 20,
                        grid: { color: '#e2e8f0' },
                        title: { display: true, text: 'Gigatoneladas de CO₂' }
                    },
                    x: {
                        grid: { display: false }
                    }
                }
            }
        });
    }

    // ============================================
    // ANIMACIÓN DE NÚMEROS EN ESTADÍSTICAS (si hubiera)
    // ============================================
    // Ejemplo: si hubiera contadores, se podrían animar
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const finalValue = parseInt(stat.textContent.replace(/[^0-9]/g, ''), 10);
        if (!isNaN(finalValue)) {
            let current = 0;
            const increment = Math.ceil(finalValue / 50);
            const timer = setInterval(() => {
                current += increment;
                if (current >= finalValue) {
                    stat.textContent = finalValue;
                    clearInterval(timer);
                } else {
                    stat.textContent = current;
                }
            }, 30);
        }
    });
});