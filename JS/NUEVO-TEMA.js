// ===================================
// NUEVO-TEMA.JS - SISTEMA DE CREACIÓN DE TEMAS
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const nuevoTemaForm = document.getElementById('nuevoTemaForm');
    const previewSection = document.getElementById('previewSection');
    const previewCloseBtn = document.getElementById('previewCloseBtn');
    const previewBtn = document.getElementById('previewBtn');
    const saveDraftBtn = document.getElementById('saveDraftBtn');
    const publishBtn = document.getElementById('publishBtn');
    const successModal = document.getElementById('successModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const viewTopicBtn = document.getElementById('viewTopicBtn');
    const newTopicBtn = document.getElementById('newTopicBtn');
    const goToForumBtn = document.getElementById('goToForumBtn');
    
    // Elementos del formulario
    const categoriaCards = document.querySelectorAll('.categoria-card');
    const tituloInput = document.getElementById('tituloTema');
    const tituloCounter = document.getElementById('tituloCounter');
    const contenidoInput = document.getElementById('contenidoTema');
    const caracteresCounter = document.getElementById('caracteresCounter');
    const palabrasCounter = document.getElementById('palabrasCounter');
    const tagInput = document.getElementById('tagInput');
    const tagAddBtn = document.querySelector('.tag-add-btn');
    const tagsContainer = document.getElementById('tagsContainer');
    const tagSuggestions = document.querySelectorAll('.tag-suggestion');
    const plantillaBtns = document.querySelectorAll('.plantilla-btn');
    
    // Variables de estado
    let selectedTags = [];
    let temaDraft = null;
    
    // ===================================
    // INICIALIZACIÓN
    // ===================================
    
    // Inicializar contadores
    updateTituloCounter();
    updateContenidoCounters();
    
    // ===================================
    // FUNCIONALIDAD DE CATEGORÍAS
    // ===================================
    
    categoriaCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remover selección de todas las categorías
            categoriaCards.forEach(c => {
                c.querySelector('input[type="radio"]').checked = false;
            });
            
            // Seleccionar esta categoría
            this.querySelector('input[type="radio"]').checked = true;
            
            // Efecto visual de selección
            categoriaCards.forEach(c => {
                c.classList.remove('selected');
            });
            this.classList.add('selected');
        });
    });
    
    // ===================================
    // CONTADORES DE CARACTERES Y PALABRAS
    // ===================================
    
    // Contador de título
    tituloInput.addEventListener('input', updateTituloCounter);
    
    function updateTituloCounter() {
        const length = tituloInput.value.length;
        tituloCounter.textContent = length;
        
        // Cambiar color según longitud
        if (length > 100) {
            tituloCounter.style.color = '#ff4757';
        } else if (length > 80) {
            tituloCounter.style.color = '#ffa502';
        } else {
            tituloCounter.style.color = '#ffdd00';
        }
    }
    
    // Contadores de contenido
    contenidoInput.addEventListener('input', updateContenidoCounters);
    
    function updateContenidoCounters() {
        const text = contenidoInput.value;
        const caracteres = text.length;
        const palabras = countWords(text);
        
        // Actualizar contadores
        caracteresCounter.textContent = caracteres;
        palabrasCounter.textContent = palabras;
        
        // Cambiar color según límites
        if (caracteres > 1800) {
            caracteresCounter.style.color = '#ff4757';
        } else if (caracteres > 1500) {
            caracteresCounter.style.color = '#ffa502';
        } else {
            caracteresCounter.style.color = '#ffdd00';
        }
        
        if (palabras > 250) {
            palabrasCounter.style.color = '#ff4757';
            contenidoInput.style.border = '2px solid rgba(255, 71, 87, 0.5)';
        } else if (palabras > 200) {
            palabrasCounter.style.color = '#ffa502';
            contenidoInput.style.border = '2px solid rgba(255, 165, 2, 0.5)';
        } else {
            palabrasCounter.style.color = '#2ecc71';
            contenidoInput.style.border = 'none';
        }
    }
    
    function countWords(text) {
        if (!text.trim()) return 0;
        return text.trim().split(/\s+/).length;
    }
    
    // ===================================
    // SISTEMA DE ETIQUETAS (TAGS)
    // ===================================
    
    // Añadir etiqueta al hacer clic en el botón +
    tagAddBtn.addEventListener('click', addTag);
    
    // Añadir etiqueta al presionar Enter
    tagInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            addTag();
        }
    });
    
    // Sugerencias de etiquetas
    tagSuggestions.forEach(suggestion => {
        suggestion.addEventListener('click', function() {
            const tag = this.getAttribute('data-tag');
            if (!selectedTags.includes(tag)) {
                addTagToArray(tag);
                renderTags();
            }
        });
    });
    
    function addTag() {
        const tag = tagInput.value.trim().toLowerCase();
        
        if (tag && tag.length > 0 && !selectedTags.includes(tag)) {
            addTagToArray(tag);
            tagInput.value = '';
            renderTags();
        }
    }
    
    function addTagToArray(tag) {
        if (selectedTags.length < 5) {
            selectedTags.push(tag);
        } else {
            showNotification('Máximo 5 etiquetas permitidas', 'warning');
        }
    }
    
    function renderTags() {
        tagsContainer.innerHTML = '';
        
        selectedTags.forEach(tag => {
            const tagElement = document.createElement('div');
            tagElement.className = 'tag-item';
            tagElement.innerHTML = `
                ${tag}
                <button type="button" class="tag-remove" data-tag="${tag}">
                    <i class="fas fa-times"></i>
                </button>
            `;
            
            tagsContainer.appendChild(tagElement);
        });
        
        // Añadir event listeners a los botones de eliminar
        document.querySelectorAll('.tag-remove').forEach(btn => {
            btn.addEventListener('click', function() {
                const tagToRemove = this.getAttribute('data-tag');
                selectedTags = selectedTags.filter(tag => tag !== tagToRemove);
                renderTags();
            });
        });
    }
    
    // ===================================
    // PLANTILLAS DE EJEMPLO
    // ===================================
    
    plantillaBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const plantilla = this.getAttribute('data-plantilla');
            aplicarPlantilla(plantilla);
        });
    });
    
    function aplicarPlantilla(tipo) {
        let contenido = '';
        let titulo = '';
        
        switch(tipo) {
            case 'pregunta':
                titulo = '¿Cómo puedo...? Necesito ayuda con...';
                contenido = `Hola comunidad,

Estoy interesado/a en [tema específico] y tengo algunas preguntas:

1. ¿Cuál es la mejor manera de empezar?
2. ¿Qué recursos recomiendan para aprender más?
3. ¿Alguien tiene experiencia con esto que pueda compartir?

Agradezco cualquier consejo o sugerencia que puedan darme.`;
                break;
                
            case 'discusion':
                titulo = 'Discusión: [Tema importante a debatir]';
                contenido = `Quiero abrir una discusión sobre [tema].

Considero que es importante porque:
- [Razón 1]
- [Razón 2]
- [Razón 3]

Me gustaría conocer sus opiniones sobre:
1. ¿Qué piensan al respecto?
2. ¿Han tenido experiencias relacionadas?
3. ¿Qué soluciones o alternativas proponen?

Espero que podamos tener una conversación constructiva y enriquecedora.`;
                break;
                
            case 'recurso':
                titulo = 'Recurso útil: [Nombre del recurso/técnica]';
                contenido = `Comparto con ustedes este recurso que he encontrado muy útil para [propósito].

**Descripción:**
[Breve descripción del recurso]

**Cómo lo uso:**
[Explicación de cómo aplicarlo]

**Beneficios que he observado:**
- [Beneficio 1]
- [Beneficio 2]
- [Beneficio 3]

**Recomendaciones:**
[Consejos para quienes quieran probarlo]

¿Alguien más ha usado algo similar? ¿Tienen otras recomendaciones?`;
                break;
        }
        
        // Aplicar plantilla
        if (tituloInput.value === '') {
            tituloInput.value = titulo;
        }
        
        if (contenidoInput.value === '') {
            contenidoInput.value = contenido;
        } else {
            contenidoInput.value += '\n\n' + contenido;
        }
        
        // Actualizar contadores
        updateTituloCounter();
        updateContenidoCounters();
        
        // Mostrar notificación
        showNotification(`Plantilla de ${tipo} aplicada`, 'success');
    }
    
    // ===================================
    // BARRA DE HERRAMIENTAS DEL EDITOR
    // ===================================
    
    document.querySelectorAll('.toolbar-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            aplicarFormato(action);
        });
    });
    
    function aplicarFormato(action) {
        const textarea = contenidoInput;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const selectedText = textarea.value.substring(start, end);
        let formattedText = '';
        
        switch(action) {
            case 'bold':
                formattedText = `**${selectedText}**`;
                break;
            case 'italic':
                formattedText = `*${selectedText}*`;
                break;
            case 'link':
                formattedText = `[${selectedText}](https://ejemplo.com)`;
                break;
            case 'list':
                formattedText = `• ${selectedText}`;
                break;
            case 'image':
                formattedText = `![${selectedText}](https://ejemplo.com/imagen.jpg)`;
                break;
            case 'help':
                showNotification('Formato básico: **negrita**, *cursiva*, [enlace](url)', 'info');
                return;
        }
        
        // Insertar texto formateado
        textarea.value = textarea.value.substring(0, start) + 
                        formattedText + 
                        textarea.value.substring(end);
        
        // Actualizar cursor y contadores
        textarea.selectionStart = textarea.selectionEnd = start + formattedText.length;
        textarea.focus();
        updateContenidoCounters();
    }
    
    // ===================================
    // VISTA PREVIA
    // ===================================
    
    previewBtn.addEventListener('click', function() {
        if (validarFormulario(true)) {
            generarVistaPrevia();
            previewSection.classList.add('show');
            window.scrollTo({
                top: previewSection.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
    
    previewCloseBtn.addEventListener('click', function() {
        previewSection.classList.remove('show');
    });
    
    function generarVistaPrevia() {
        const previewContent = document.querySelector('.preview-content');
        const categoriaSeleccionada = document.querySelector('input[name="categoria"]:checked');
        const titulo = tituloInput.value;
        const contenido = contenidoInput.value;
        
        if (!categoriaSeleccionada || !titulo || !contenido) {
            previewContent.innerHTML = '<p style="color: #ff4757; text-align: center;">Completa el formulario primero para ver la vista previa</p>';
            return;
        }
        
        const categoria = categoriaSeleccionada.value;
        const categoriaNombres = {
            'clima': 'Cambio Climático',
            'naturaleza': 'Naturaleza y Ecosistemas',
            'ciclos': 'Ciclos Naturales',
            'comunidad': 'Acción Comunitaria',
            'tecnologia': 'Tecnología Verde',
            'educacion': 'Educación Ambiental',
            'otros': 'Otros Temas'
        };
        
        let previewHTML = `
            <div class="preview-meta">
                <span class="preview-category ${categoria}">${categoriaNombres[categoria]}</span>
                <span class="preview-author">
                    <i class="fas fa-user"></i> Por [Tu nombre]
                </span>
            </div>
            
            <h2>${titulo}</h2>
            
            <div class="preview-text">
        `;
        
        // Procesar formato básico
        let contenidoFormateado = contenido
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank">$1</a>')
            .replace(/!\[(.*?)\]\((.*?)\)/g, '<img src="$2" alt="$1" style="max-width: 100%; border-radius: 8px; margin: 10px 0;">')
            .replace(/• (.*?)(\n|$)/g, '<li>$1</li>')
            .replace(/(\d+)\. (.*?)(\n|$)/g, '<li>$2</li>')
            .replace(/<li>.*?<\/li>/gs, '<ul>$&</ul>')
            .replace(/<\/ul>\s*<ul>/g, '')
            .replace(/\n\n/g, '</p><p>')
            .replace(/\n/g, '<br>');
        
        previewHTML += `<p>${contenidoFormateado}</p>`;
        
        // Añadir etiquetas si existen
        if (selectedTags.length > 0) {
            previewHTML += `
                <div class="preview-tags">
                    ${selectedTags.map(tag => `<span class="preview-tag">#${tag}</span>`).join('')}
                </div>
            `;
        }
        
        previewHTML += `</div>`;
        previewContent.innerHTML = previewHTML;
    }
    
    // ===================================
    // GUARDAR BORRADOR
    // ===================================
    
    saveDraftBtn.addEventListener('click', function() {
        if (validarFormulario(false)) {
            guardarBorrador();
        }
    });
    
    function guardarBorrador() {
        const datos = obtenerDatosFormulario();
        
        // Guardar en localStorage
        localStorage.setItem('temaBorrador', JSON.stringify({
            ...datos,
            fecha: new Date().toISOString(),
            tipo: 'borrador'
        }));
        
        // Actualizar estado del botón
        saveDraftBtn.innerHTML = '<i class="fas fa-check"></i><span>Borrador Guardado</span>';
        saveDraftBtn.style.background = 'linear-gradient(135deg, #2ecc71, #27ae60)';
        
        setTimeout(() => {
            saveDraftBtn.innerHTML = '<i class="fas fa-save"></i><span>Guardar Borrador</span>';
            saveDraftBtn.style.background = '';
        }, 2000);
        
        showNotification('Borrador guardado exitosamente', 'success');
    }
    
    // ===================================
    // PUBLICAR TEMA
    // ===================================
    
    nuevoTemaForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validarFormulario()) {
            publicarTema();
        }
    });
    
    function publicarTema() {
        // Mostrar loader
        const originalHTML = publishBtn.innerHTML;
        publishBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Publicando...</span>';
        publishBtn.disabled = true;
        
        // Simular tiempo de publicación
        setTimeout(() => {
            // Restaurar botón
            publishBtn.innerHTML = originalHTML;
            publishBtn.disabled = false;
            
            // Obtener datos del formulario
            const datos = obtenerDatosFormulario();
            
            // Mostrar modal de éxito
            mostrarModalExito(datos);
            
            // Limpiar formulario
            limpiarFormulario();
            
            // Limpiar borrador
            localStorage.removeItem('temaBorrador');
            
        }, 1500);
    }
    
    function obtenerDatosFormulario() {
        const categoria = document.querySelector('input[name="categoria"]:checked').value;
        const titulo = tituloInput.value;
        const contenido = contenidoInput.value;
        const palabras = countWords(contenido);
        
        return {
            categoria: categoria,
            titulo: titulo,
            contenido: contenido,
            palabras: palabras,
            etiquetas: selectedTags,
            fecha: new Date().toLocaleDateString('es-ES', {
                day: '2-digit',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            })
        };
    }
    
    function mostrarModalExito(datos) {
        // Actualizar información en el modal
        document.getElementById('modalCategoria').textContent = 
            obtenerNombreCategoria(datos.categoria);
        document.getElementById('modalTitulo').textContent = datos.titulo;
        document.getElementById('modalPalabras').textContent = `${datos.palabras} palabras`;
        document.getElementById('modalFecha').textContent = datos.fecha;
        
        // Mostrar modal
        successModal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
    
    function obtenerNombreCategoria(codigo) {
        const categorias = {
            'clima': 'Cambio Climático',
            'naturaleza': 'Naturaleza y Ecosistemas',
            'ciclos': 'Ciclos Naturales',
            'comunidad': 'Acción Comunitaria',
            'tecnologia': 'Tecnología Verde',
            'educacion': 'Educación Ambiental',
            'otros': 'Otros Temas'
        };
        return categorias[codigo] || 'Sin categoría';
    }
    
    // ===================================
    // FUNCIONALIDAD DEL MODAL
    // ===================================
    
    // Cerrar modal
    modalCloseBtn.addEventListener('click', cerrarModal);
    
    // Cerrar modal al hacer clic fuera
    successModal.addEventListener('click', function(e) {
        if (e.target === this) {
            cerrarModal();
        }
    });
    
    // Cerrar modal con Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && successModal.classList.contains('show')) {
            cerrarModal();
        }
    });
    
    // Botón: Ver Tema Publicado
    viewTopicBtn.addEventListener('click', function() {
        cerrarModal();
        // En un caso real, redirigiría al tema publicado
        // Por ahora, redirigimos al foro
        setTimeout(() => {
            window.location.href = 'foro.html';
        }, 300);
    });
    
    // Botón: Crear Otro Tema
    newTopicBtn.addEventListener('click', function() {
        cerrarModal();
        // Recargar la página para nuevo tema
        setTimeout(() => {
            window.location.reload();
        }, 300);
    });
    
    // Botón: Ir al Foro
    goToForumBtn.addEventListener('click', function() {
        cerrarModal();
        setTimeout(() => {
            window.location.href = 'foro.html';
        }, 300);
    });
    
    function cerrarModal() {
        successModal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
    
    // ===================================
    // COMPARTIR EN REDES SOCIALES
    // ===================================
    
    document.querySelectorAll('.share-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const platform = this.classList[1]; // facebook, twitter, etc.
            compartirEnRedes(platform);
        });
    });
    
    function compartirEnRedes(plataforma) {
        const titulo = encodeURIComponent(tituloInput.value || 'Nuevo tema en KUNAP');
        const url = encodeURIComponent(window.location.href);
        let shareUrl = '';
        
        switch(plataforma) {
            case 'facebook':
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
                break;
            case 'twitter':
                shareUrl = `https://twitter.com/intent/tweet?text=${titulo}&url=${url}`;
                break;
            case 'whatsapp':
                shareUrl = `https://wa.me/?text=${titulo} ${url}`;
                break;
            case 'link':
                navigator.clipboard.writeText(window.location.href)
                    .then(() => showNotification('Enlace copiado al portapapeles', 'success'))
                    .catch(() => showNotification('Error al copiar enlace', 'error'));
                return;
        }
        
        window.open(shareUrl, '_blank', 'width=600,height=400');
    }
    
    // ===================================
    // VALIDACIÓN DE FORMULARIO
    // ===================================
    
    function validarFormulario(paraPreview = false) {
        // Validar categoría
        const categoria = document.querySelector('input[name="categoria"]:checked');
        if (!categoria) {
            showNotification('Selecciona una categoría para tu tema', 'error');
            scrollToElement('.categorias-grid');
            return false;
        }
        
        // Validar título
        const titulo = tituloInput.value.trim();
        if (!titulo) {
            showNotification('El título es obligatorio', 'error');
            tituloInput.focus();
            return false;
        }
        
        if (titulo.length < 10) {
            showNotification('El título debe tener al menos 10 caracteres', 'error');
            tituloInput.focus();
            return false;
        }
        
        // Validar contenido
        const contenido = contenidoInput.value.trim();
        if (!contenido) {
            showNotification('El contenido es obligatorio', 'error');
            contenidoInput.focus();
            return false;
        }
        
        const palabras = countWords(contenido);
        if (palabras < 20 && !paraPreview) {
            showNotification('El contenido debe tener al menos 20 palabras', 'error');
            contenidoInput.focus();
            return false;
        }
        
        if (palabras > 300 && !paraPreview) {
            showNotification('El contenido no puede exceder 300 palabras', 'error');
            contenidoInput.focus();
            return false;
        }
        
        return true;
    }
    
    // ===================================
    // FUNCIONES AUXILIARES
    // ===================================
    
    function scrollToElement(selector) {
        const element = document.querySelector(selector);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }
    }
    
    function limpiarFormulario() {
        // Deseleccionar categoría
        categoriaCards.forEach(card => {
            card.querySelector('input[type="radio"]').checked = false;
            card.classList.remove('selected');
        });
        
        // Limpiar inputs
        tituloInput.value = '';
        contenidoInput.value = '';
        tagInput.value = '';
        
        // Limpiar etiquetas
        selectedTags = [];
        renderTags();
        
        // Resetear checkboxes
        document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
            if (cb.name === 'notificaciones') {
                cb.checked = true;
            } else {
                cb.checked = false;
            }
        });
        
        // Resetear radios de privacidad
        document.querySelector('input[name="privacidad"][value="publico"]').checked = true;
        
        // Actualizar contadores
        updateTituloCounter();
        updateContenidoCounters();
    }
    
    function showNotification(mensaje, tipo = 'info') {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.className = `notification ${tipo}`;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 30px;
            background: ${tipo === 'error' ? 'rgba(255, 71, 87, 0.9)' : 
                         tipo === 'warning' ? 'rgba(255, 165, 2, 0.9)' : 
                         tipo === 'success' ? 'rgba(46, 204, 113, 0.9)' : 
                         'rgba(52, 152, 219, 0.9)'};
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            z-index: 100001;
            display: flex;
            align-items: center;
            gap: 12px;
            font-weight: 500;
            backdrop-filter: blur(10px);
            animation: slideIn 0.3s ease;
            max-width: 400px;
        `;
        
        const icon = tipo === 'error' ? 'exclamation-circle' :
                    tipo === 'warning' ? 'exclamation-triangle' :
                    tipo === 'success' ? 'check-circle' : 'info-circle';
        
        notification.innerHTML = `
            <i class="fas fa-${icon}"></i>
            <span>${mensaje}</span>
        `;
        
        document.body.appendChild(notification);
        
        // Auto-eliminar después de 5 segundos
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
        
        // Añadir estilos de animación si no existen
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    // ===================================
    // CARGAR BORRADOR AL INICIAR (SI EXISTE)
    // ===================================
    
    function cargarBorrador() {
        const borrador = localStorage.getItem('temaBorrador');
        
        if (borrador) {
            try {
                const datos = JSON.parse(borrador);
                
                // Preguntar al usuario si quiere cargar el borrador
                if (confirm('¿Deseas cargar el borrador guardado?')) {
                    // Seleccionar categoría
                    const categoriaRadio = document.querySelector(`input[name="categoria"][value="${datos.categoria}"]`);
                    if (categoriaRadio) {
                        categoriaRadio.checked = true;
                        categoriaRadio.parentElement.classList.add('selected');
                    }
                    
                    // Cargar título y contenido
                    tituloInput.value = datos.titulo || '';
                    contenidoInput.value = datos.contenido || '';
                    
                    // Cargar etiquetas
                    selectedTags = datos.etiquetas || [];
                    renderTags();
                    
                    // Actualizar contadores
                    updateTituloCounter();
                    updateContenidoCounters();
                    
                    showNotification('Borrador cargado exitosamente', 'success');
                }
            } catch (error) {
                console.error('Error al cargar borrador:', error);
            }
        }
    }
    
    // Cargar borrador al iniciar
    cargarBorrador();
    
    // ===================================
    // PREVENIR CIERRE CON BORRADOR NO GUARDADO
    // ===================================
    
    window.addEventListener('beforeunload', function(e) {
        const tieneDatos = tituloInput.value || contenidoInput.value || selectedTags.length > 0;
        const tieneBorradorGuardado = localStorage.getItem('temaBorrador');
        
        if (tieneDatos && !tieneBorradorGuardado) {
            e.preventDefault();
            e.returnValue = 'Tienes cambios sin guardar. ¿Seguro que quieres salir?';
            return e.returnValue;
        }
    });
});