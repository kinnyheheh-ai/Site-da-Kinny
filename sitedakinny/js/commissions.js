document.addEventListener('DOMContentLoaded', () => {
    const commissionsGrid = document.querySelector('.commissions-grid');

    if (!commissionsGrid) return;

    // Carregar dados
    const data = window.DataManager ? window.DataManager.getData() : { commissions: [] };
    const items = data.commissions;

    // Renderizar Cards
    commissionsGrid.innerHTML = '';

    items.forEach(item => {
        // Criar lista de detalhes
        const detailsHtml = item.details ? item.details.map(d => `<p>${d}</p>`).join('') : '';

        const cardHtml = `
            <div class="price-card">
                <h3 class="price-title">${item.title}</h3>
                <div class="price-value">${item.price}</div>
                <p>${item.description}</p>
                <hr style="margin: 20px 0; border: 0; border-top: 1px solid #eee;">
                ${detailsHtml}
            </div>
        `;

        commissionsGrid.innerHTML += cardHtml;
    });
});
