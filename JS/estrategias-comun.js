// estrategias-comun.js - Funcionalidad común para páginas de estrategias

document.addEventListener('DOMContentLoaded', function() {
    // ============================================
    // NAVEGACIÓN POR PESTAÑAS (menú lateral)
    // ============================================
    const menuItems = document.querySelectorAll('.menu-item');
    const sections = document.querySelectorAll('.content-section');

    if (menuItems.length && sections.length) {
        function switchSection(targetId) {
            // Ocultar todas las secciones
            sections.forEach(s => s.classList.remove('active'));
            // Desactivar todos los items del menú
            menuItems.forEach(item => item.classList.remove('active'));

            // Mostrar la sección objetivo
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
            }

            // Activar el ítem del menú correspondiente
            const activeLink = document.querySelector(`.menu-item[href="#${targetId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }

            // Scroll suave hacia el inicio del contenido (opcional)
            const content = document.querySelector('.estrategia-content');
            if (content) {
                content.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }

        // Asignar eventos a los items del menú
        menuItems.forEach(item => {
            item.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                switchSection(targetId);
                // Actualizar URL sin recargar (hash)
                history.pushState(null, null, `#${targetId}`);
            });
        });

        // Activar sección según hash de la URL al cargar
        if (window.location.hash) {
            const targetId = window.location.hash.substring(1);
            if (document.getElementById(targetId)) {
                switchSection(targetId);
            } else {
                // Si no existe, activar la primera
                if (sections.length > 0) {
                    switchSection(sections[0].id);
                }
            }
        } else {
            // Activar primera sección por defecto
            if (sections.length > 0) {
                switchSection(sections[0].id);
            }
        }

        // Escuchar cambios en el hash (cuando el usuario use atrás/adelante)
        window.addEventListener('hashchange', function() {
            if (window.location.hash) {
                const targetId = window.location.hash.substring(1);
                if (document.getElementById(targetId)) {
                    switchSection(targetId);
                }
            }
        });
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
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ============================================
    // ANIMACIÓN DE APARICIÓN AL HACER SCROLL (opcional)
    // ============================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Aplicar a elementos que queremos animar (tarjetas, secciones)
    document.querySelectorAll('.estrategia-card, .info-card, .img-placeholder').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});