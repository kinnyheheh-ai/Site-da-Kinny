document.addEventListener('DOMContentLoaded', () => {
    const galleryGrid = document.getElementById('gallery-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeLightbox = document.querySelector('.close-lightbox');

    // Carregar dados
    const data = window.DataManager ? window.DataManager.getData() : { portfolio: [] };
    const portfolioItems = data.portfolio;

    // Renderizar Itens
    function renderGallery() {
        galleryGrid.innerHTML = '';

        portfolioItems.forEach(item => {
            const el = document.createElement('div');
            el.className = 'gallery-item';
            el.setAttribute('data-category', item.category);

            // Verifica se é imagem real ou placeholder
            let contentHtml = '';
            if (item.image && (item.image.includes('.jpg') || item.image.includes('.png'))) {
                contentHtml = `<img src="${item.image}" alt="${item.title}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'">
                               <div style="width:100%; height:100%; background:#f0f0f0; display:none; align-items:center; justify-content:center; color:#999;">Imagem não encontrada</div>`;
            } else {
                // Placeholder visual se não tiver imagem válida
                const colors = { oc: '#ffd1d1', fanart: '#d1e7ff', sketch: '#fff9c4' };
                const bg = colors[item.category] || '#eee';
                contentHtml = `<div style="width:100%; height:100%; background:${bg}; display:flex; align-items:center; justify-content:center; color:#555;">${item.title}</div>`;
            }

            el.innerHTML = `
                ${contentHtml}
                <div class="gallery-info">${item.title}</div>
            `;

            // Click evento para lightbox
            el.addEventListener('click', () => {
                if (item.image) {
                    lightboxImg.src = item.image;
                    lightbox.classList.add('active');
                }
            });

            galleryGrid.appendChild(el);
        });

        // Re-associar eventos de filtro após renderizar? Não, filtros mexem no display CSS
        applyFilter(document.querySelector('.filter-btn.active').getAttribute('data-filter'));
    }

    // Filtragem
    function applyFilter(filterValue) {
        const items = document.querySelectorAll('.gallery-item');
        items.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            applyFilter(btn.getAttribute('data-filter'));
        });
    });

    // Lightbox Events
    if (closeLightbox) {
        closeLightbox.addEventListener('click', () => {
            lightbox.classList.remove('active');
        });
    }
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
            }
        });
    }

    // Init
    renderGallery();
});
