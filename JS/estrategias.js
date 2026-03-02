// estrategias.js - Funcionalidad común para páginas de estrategias (adaptación, resiliencia, mitigación)

document.addEventListener('DOMContentLoaded', function() {
    // ============================================
    // NAVEGACIÓN POR PESTAÑAS (MENÚ LATERAL)
    // ============================================
    const menuItems = document.querySelectorAll('.menu-item');
    const sections = document.querySelectorAll('.content-section');

    if (menuItems.length && sections.length) {
        function switchSection(targetId) {
            sections.forEach(s => s.classList.remove('active'));
            menuItems.forEach(item => item.classList.remove('active'));

            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
            }

            const activeMenuItem = document.querySelector(`.menu-item[href="#${targetId}"]`);
            if (activeMenuItem) {
                activeMenuItem.classList.add('active');
            }

            // Opcional: guardar en hash
            window.location.hash = targetId;
        }

        menuItems.forEach(item => {
            item.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                switchSection(targetId);
            });
        });

        // Cargar sección inicial según hash o primera
        if (window.location.hash) {
            const hash = window.location.hash.substring(1);
            if (document.getElementById(hash)) {
                switchSection(hash);
            } else {
                switchSection(sections[0].id);
            }
        } else {
            switchSection(sections[0].id);
        }
    }

    // ============================================
    // SCROLL SUAVE PARA ENLACES INTERNOS (opcional)
    // ============================================
    const internalLinks = document.querySelectorAll('a[href^="#"]:not(.menu-item)');
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ============================================
    // INICIALIZACIÓN DE GRÁFICAS (si las hay)
    // ============================================
    // Las gráficas ya están inicializadas inline con sus scripts,
    // pero podríamos agruparlas aquí si se desea.
    // Por ahora, dejamos los scripts inline.
});