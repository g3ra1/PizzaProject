// Render items to the grid (Bootstrap compatible UI)
function renderMenu(pizzas) {
    // Update the total available items count if you have a badge in the navbar
    const cartCountElement = document.getElementById('cartCount'); 
    const grid = document.getElementById('menuGrid');
    
    if (!grid) return;

    // If the database is empty: Display a user-friendly message
    if (pizzas.length === 0) {
        grid.innerHTML = `
            <div class="col-12 text-center my-5">
                <div class="card p-5 text-muted border-dashed bg-white shadow-sm rounded-4">
                    <i class="bi bi-exclamation-circle text-warning fs-1 mb-3"></i>
                    <h5 class="fw-bold text-dark">There are no available items on the menu right now!</h5>
                    <p class="small mb-0">Please check back later or add new items via the admin panel.</p>
                </div>
            </div>
        `;
        return;
    }

    // If there are pizzas: Render them as responsive Bootstrap cards side-by-side
    grid.innerHTML = pizzas.map(pizza => {
        
        const categoryColors = {
            pizza: 'bg-danger-subtle text-danger border-danger-subtle',
            desszert: 'bg-warning-subtle text-warning-emphasis border-warning-subtle',
            ital: 'bg-primary-subtle text-primary border-primary-subtle'
        };

        // Fallback style if the category doesn't match the predefined list
        const badgeClass = categoryColors[pizza.category.toLowerCase()] || 'bg-light text-dark';

        return `
            <div class="col-12 col-md-6 col-lg-4">
                <div class="card pizza-card h-100 shadow-sm border-0 rounded-4 bg-white">
                    <div class="card-body p-4 d-flex flex-column justify-content-between">
                        <div>
                            <span class="badge border ${badgeClass} mb-2 text-uppercase" style="font-size: 0.7rem;">
                                ${escapeHTML(pizza.category)}
                            </span>
                            
                            <h5 class="fw-bold text-dark mb-2">
                                ${escapeHTML(pizza.name)}
                            </h5>
                            
                            <p class="text-muted small mb-0">
                                ${escapeHTML(pizza.description)}
                            </p>
                        </div>
                        
                        <div class="d-flex justify-content-between align-items-center mt-4">
                            <span class="fw-bold fs-5 text-dark">
                                ${pizza.price.toLocaleString()} Ft
                            </span>
                            <button onclick="addToCart('${escapeHTML(pizza.name)}', ${pizza.price})" class="btn btn-pizza btn-sm px-3 rounded-pill fw-bold">
                                <i class="bi bi-cart-plus me-1"></i> Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Utility function to escape HTML strings to prevent XSS attacks
function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
    }[tag] || tag));
}