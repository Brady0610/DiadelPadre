let currentSet = 0;
const totalSets = 8; // Portada (0) + 7 sets dobles de páginas interiores

const book = document.getElementById('album-book');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const stickerBtn = document.getElementById('open-envelope-btn');

function updatePage() {
    // 1. Alternar visibilidad de las páginas por sets
    document.querySelectorAll('.book-page-set').forEach(set => {
        set.classList.remove('active-set');
    });

    const activeSet = document.getElementById(`set-${currentSet}`);
    if (activeSet) {
        activeSet.classList.add('active-set');
    }

    // 2. Controlar estructura visual (si es portada, quitar el fondo de libro)
    if (currentSet === 0) {
        book.classList.add('cover-active');
    } else {
        book.classList.remove('cover-active');
    }

    // 3. Habilitar y deshabilitar botones de navegación
    prevBtn.disabled = (currentSet === 0);
    nextBtn.disabled = (currentSet === totalSets - 1);
}

// Eventos de Navegación
nextBtn.addEventListener('click', () => {
    if (currentSet < totalSets - 1) {
        currentSet++;
        updatePage();
    }
});

prevBtn.addEventListener('click', () => {
    if (currentSet > 0) {
        currentSet--;
        updatePage();
    }
});

// Lógica para Pegar Figuritas de la página activa
stickerBtn.addEventListener('click', function() {
    const activeSet = document.getElementById(`set-${currentSet}`);
    if (!activeSet) return;
    
    const slots = activeSet.querySelectorAll('.sticker-slot');
    
    slots.forEach(slot => {
        if (!slot.querySelector('.sticker-photo')) {
            const imgUrl = slot.getAttribute('data-sticker');
            const placeholder = slot.querySelector('.sticker-placeholder');
            
            const imgElement = document.createElement('img');
            imgElement.src = imgUrl;
            imgElement.classList.add('sticker-photo');
            imgElement.alt = "Foto Recuerdo";
            
            // Estilo de marco dorado fijo al pegar la foto
            slot.style.border = "2px solid var(--gold)";
            slot.style.background = "transparent";
            
            if (placeholder) placeholder.remove();
            slot.insertBefore(imgElement, slot.firstChild);
        }
    });
});

// Inicializar Álbum al cargar
updatePage();