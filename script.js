// Mock data for cosmetic products
const products = [
    {
        id: 1,
        name: "Rouge à Lèvres Mat",
        brand: "Chanel",
        price: 45,
        category: "maquillage",
        description: "Rouge à lèvres longue tenue avec fini mat velouté",
        image: "💄"
    },
    {
        id: 2,
        name: "Crème Hydratante Anti-Âge",
        brand: "Lancôme",
        price: 89,
        category: "soin",
        description: "Crème anti-âge enrichie en peptides et acide hyaluronique",
        image: "🧴"
    },
    {
        id: 3,
        name: "Parfum Coco Mademoiselle",
        brand: "Chanel",
        price: 125,
        category: "parfum",
        description: "Eau de parfum florale et fraîche aux notes d'agrumes",
        image: "🌸"
    },
    {
        id: 4,
        name: "Mascara Volume Million",
        brand: "L'Oréal",
        price: 15,
        category: "maquillage",
        description: "Mascara volumateur pour des cils XXL spectaculaires",
        image: "👁️"
    },
    {
        id: 5,
        name: "Shampooing Réparateur",
        brand: "L'Oréal",
        price: 12,
        category: "cheveux",
        description: "Shampooing professionnel pour cheveux abîmés",
        image: "🧴"
    },
    {
        id: 6,
        name: "Fond de Teint Fluide",
        brand: "Dior",
        price: 52,
        category: "maquillage",
        description: "Fond de teint haute couvrance effet naturel 24h",
        image: "💄"
    },
    {
        id: 7,
        name: "Sérum Vitamine C",
        brand: "L'Oréal",
        price: 28,
        category: "soin",
        description: "Sérum antioxydant éclat à la vitamine C pure",
        image: "✨"
    },
    {
        id: 8,
        name: "Parfum Black Opium",
        brand: "YSL",
        price: 98,
        category: "parfum",
        description: "Eau de parfum addictive aux notes de café et vanille",
        image: "🖤"
    },
    {
        id: 9,
        name: "Palette Fards à Paupières",
        brand: "MAC",
        price: 65,
        category: "maquillage",
        description: "Palette de 12 fards à paupières haute pigmentation",
        image: "🎨"
    },
    {
        id: 10,
        name: "Crème Contour des Yeux",
        brand: "Lancôme",
        price: 75,
        category: "soin",
        description: "Soin anti-cernes et anti-poches défatigant immédiat",
        image: "👀"
    },
    {
        id: 11,
        name: "Huile Capillaire Nutritive",
        brand: "L'Oréal",
        price: 18,
        category: "cheveux",
        description: "Huile nourrissante pour cheveux secs et cassants",
        image: "🌿"
    },
    {
        id: 12,
        name: "Eau de Toilette J'adore",
        brand: "Dior",
        price: 85,
        category: "parfum",
        description: "Eau de toilette florale aux notes de ylang-ylang",
        image: "🌺"
    },
    {
        id: 13,
        name: "Blush Poudré",
        brand: "MAC",
        price: 32,
        category: "maquillage",
        description: "Blush longue tenue pour un teint naturellement rosé",
        image: "🌹"
    },
    {
        id: 14,
        name: "Masque Purifiant",
        brand: "L'Oréal",
        price: 22,
        category: "soin",
        description: "Masque à l'argile pour peaux mixtes à grasses",
        image: "🧴"
    },
    {
        id: 15,
        name: "Après-Shampooing Réparateur",
        brand: "L'Oréal",
        price: 14,
        category: "cheveux",
        description: "Après-shampooing démêlant pour cheveux abîmés",
        image: "🧴"
    }
];

// Global variables
let filteredProducts = [...products];
let currentFilters = {
    search: '',
    category: '',
    brand: '',
    maxPrice: 200,
    sort: ''
};

// DOM elements
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const brandFilter = document.getElementById('brandFilter');
const priceFilter = document.getElementById('priceFilter');
const priceValue = document.getElementById('priceValue');
const sortFilter = document.getElementById('sortFilter');
const resetButton = document.getElementById('resetFilters');
const productsGrid = document.getElementById('productsGrid');
const resultsCount = document.getElementById('resultsCount');
const noResults = document.getElementById('noResults');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
    updateResultsCount();
    setupEventListeners();
});

// Event listeners
function setupEventListeners() {
    searchInput.addEventListener('input', handleSearch);
    categoryFilter.addEventListener('change', handleCategoryFilter);
    brandFilter.addEventListener('change', handleBrandFilter);
    priceFilter.addEventListener('input', handlePriceFilter);
    sortFilter.addEventListener('change', handleSort);
    resetButton.addEventListener('click', resetAllFilters);
}

// Search functionality
function handleSearch(e) {
    currentFilters.search = e.target.value.toLowerCase();
    applyFilters();
}

// Category filter
function handleCategoryFilter(e) {
    currentFilters.category = e.target.value;
    applyFilters();
}

// Brand filter
function handleBrandFilter(e) {
    currentFilters.brand = e.target.value;
    applyFilters();
}

// Price filter
function handlePriceFilter(e) {
    currentFilters.maxPrice = parseInt(e.target.value);
    priceValue.textContent = currentFilters.maxPrice + 'FCFA';
    applyFilters();
}

// Sort functionality
function handleSort(e) {
    currentFilters.sort = e.target.value;
    applyFilters();
}

// Apply all filters
function applyFilters() {
    filteredProducts = products.filter(product => {
        // Search filter
        const matchesSearch = product.name.toLowerCase().includes(currentFilters.search) ||
                            product.brand.toLowerCase().includes(currentFilters.search) ||
                            product.description.toLowerCase().includes(currentFilters.search);
        
        // Category filter
        const matchesCategory = !currentFilters.category || product.category === currentFilters.category;
        
        // Brand filter
        const matchesBrand = !currentFilters.brand || product.brand === currentFilters.brand;
        
        // Price filter
        const matchesPrice = product.price <= currentFilters.maxPrice;
        
        return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
    });
    
    // Apply sorting
    if (currentFilters.sort) {
        sortProducts(filteredProducts, currentFilters.sort);
    }
    
    displayProducts(filteredProducts);
    updateResultsCount();
}

// Sort products
function sortProducts(products, sortType) {
    switch (sortType) {
        case 'price-asc':
            products.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            products.sort((a, b) => b.price - a.price);
            break;
        case 'name-asc':
            products.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            products.sort((a, b) => b.name.localeCompare(a.name));
            break;
    }
}

// Display products
function displayProducts(productsToShow) {
    productsGrid.innerHTML = '';
    
    if (productsToShow.length === 0) {
        noResults.style.display = 'block';
        return;
    }
    
    noResults.style.display = 'none';
    
    productsToShow.forEach((product, index) => {
        const productCard = createProductCard(product, index);
        productsGrid.appendChild(productCard);
    });
}

// Create product card
function createProductCard(product, index) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = `${index * 0.1}s`;
    
    card.innerHTML = `
        <div class="product-image">
            <span style="font-size: 4rem;">${product.image}</span>
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <div class="product-brand">${product.brand}</div>
            <p class="product-description">${product.description}</p>
            <div class="product-footer">
                <span class="product-price">${product.price}€</span>
                <span class="product-category">${getCategoryLabel(product.category)}</span>
            </div>
        </div>
    `;
    
    return card;
}

// Get category label in French
function getCategoryLabel(category) {
    const labels = {
        'maquillage': 'Maquillage',
        'soin': 'Soin',
        'parfum': 'Parfum',
        'cheveux': 'Cheveux'
    };
    return labels[category] || category;
}

// Update results count
function updateResultsCount() {
    const count = filteredProducts.length;
    resultsCount.textContent = `${count} produit${count !== 1 ? 's' : ''} trouvé${count !== 1 ? 's' : ''}`;
}

// Reset all filters
function resetAllFilters() {
    // Reset form elements
    searchInput.value = '';
    categoryFilter.value = '';
    brandFilter.value = '';
    priceFilter.value = 200;
    priceValue.textContent = '200 FCFA';
    sortFilter.value = '';
    
    // Reset filter object
    currentFilters = {
        search: '',
        category: '',
        brand: '',
        maxPrice: 200,
        sort: ''
    };
    
    // Reset products display
    filteredProducts = [...products];
    displayProducts(products);
    updateResultsCount();
}

// Add some interactive effects
document.addEventListener('click', function(e) {
    if (e.target.closest('.product-card')) {
        const card = e.target.closest('.product-card');
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
            card.style.transform = '';
        }, 150);
    }
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Focus search with Ctrl+F or Cmd+F
    if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        searchInput.focus();
    }
    
    // Reset filters with Escape
    if (e.key === 'Escape') {
        resetAllFilters();
    }
});

// Add smooth scrolling for better UX
function smoothScrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Performance optimization: debounce search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debouncing to search
const debouncedSearch = debounce(handleSearch, 300);
searchInput.removeEventListener('input', handleSearch);
searchInput.addEventListener('input', debouncedSearch);
