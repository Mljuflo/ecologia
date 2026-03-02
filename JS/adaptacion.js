// adaptacion.js - Específico para la página de Adaptación

document.addEventListener('DOMContentLoaded', function() {
    // ============================================
    // GRÁFICA DE INVERSIÓN GLOBAL EN ADAPTACIÓN
    // ============================================
    const canvas = document.getElementById('graficaAdaptacion');
    if (canvas) {
        new Chart(canvas, {
            type: 'bar',
            data: {
                labels: ['2015', '2017', '2019', '2021', '2023'],
                datasets: [{
                    label: 'Inversión (miles de millones USD)',
                    data: [22, 25, 30, 35, 42],
                    backgroundColor: 'rgba(46, 204, 113, 0.6)',
                    borderColor: '#2ecc71',
                    borderWidth: 1,
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: { backgroundColor: '#1e293b' }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: '#e2e8f0' }
                    },
                    x: {
                        grid: { display: false }
                    }
                }
            }
        });
    }

    // ============================================
    // OTRAS FUNCIONALIDADES ESPECÍFICAS DE ADAPTACIÓN
    // ============================================
    // Ejemplo: resaltar datos importantes al hacer clic
    const datosClave = document.querySelectorAll('.clima-list li');
    datosClave.forEach(item => {
        item.addEventListener('click', function() {
            this.style.backgroundColor = 'rgba(46, 204, 113, 0.1)';
            setTimeout(() => {
                this.style.backgroundColor = '';
            }, 300);
        });
    });
});