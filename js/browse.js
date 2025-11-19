// Browse Page JavaScript

let filteredCars = [];
let currentFilters = {
    minPrice: 20,
    maxPrice: 500,
    types: [],
    transmissions: [],
    fuels: [],
    features: [],
    instantBooking: false
};

// Initialize Browse Page
document.addEventListener('DOMContentLoaded', () => {
    loadBrowsePage();
    setupFilterListeners();
    setupPriceSlider();
    loadURLParams();
});

function loadBrowsePage() {
    filteredCars = [...APP_STATE.cars];
    displayCars();
    updateResultsCount();
}

function loadURLParams() {
    const params = new URLSearchParams(window.location.search);
    const location = params.get('location');
    const category = params.get('category');
    
    if (location) {
        document.getElementById('locationFilter').value = location;
    }
    
    if (category) {
        // Check the corresponding category filter
        const checkbox = document.querySelector(`input[value="${category}"]`);
        if (checkbox) {
            checkbox.checked = true;
            currentFilters.types.push(category);
            applyFilters();
        }
    }
}

function setupFilterListeners() {
    // Checkbox filters
    const checkboxes = document.querySelectorAll('.filter-checkbox');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const filterType = checkbox.dataset.filter;
            const value = checkbox.value;
            
            if (checkbox.checked) {
                if (!currentFilters[filterType + 's']) {
                    currentFilters[filterType + 's'] = [];
                }
                currentFilters[filterType + 's'].push(value);
            } else {
                const index = currentFilters[filterType + 's'].indexOf(value);
                if (index > -1) {
                    currentFilters[filterType + 's'].splice(index, 1);
                }
            }
        });
    });
    
    // Instant booking filter
    const instantBooking = document.getElementById('instantBooking');
    if (instantBooking) {
        instantBooking.addEventListener('change', (e) => {
            currentFilters.instantBooking = e.target.checked;
        });
    }
}

function setupPriceSlider() {
    const priceSlider = document.getElementById('priceRange');
    const maxPrice = document.getElementById('maxPrice');
    
    if (priceSlider && maxPrice) {
        priceSlider.addEventListener('input', (e) => {
            maxPrice.value = e.target.value;
            currentFilters.maxPrice = parseInt(e.target.value);
        });
        
        maxPrice.addEventListener('input', (e) => {
            priceSlider.value = e.target.value;
            currentFilters.maxPrice = parseInt(e.target.value);
        });
    }
    
    const minPrice = document.getElementById('minPrice');
    if (minPrice) {
        minPrice.addEventListener('input', (e) => {
            currentFilters.minPrice = parseInt(e.target.value);
        });
    }
}

function applyFilters() {
    filteredCars = APP_STATE.cars.filter(car => {
        // Price filter
        if (car.price < currentFilters.minPrice || car.price > currentFilters.maxPrice) {
            return false;
        }
        
        // Type filter
        if (currentFilters.types.length > 0 && !currentFilters.types.includes(car.type)) {
            return false;
        }
        
        // Transmission filter
        if (currentFilters.transmissions.length > 0 && !currentFilters.transmissions.includes(car.transmission)) {
            return false;
        }
        
        // Fuel filter
        if (currentFilters.fuels.length > 0 && !currentFilters.fuels.includes(car.fuel)) {
            return false;
        }
        
        // Features filter
        if (currentFilters.features.length > 0) {
            const hasAllFeatures = currentFilters.features.every(feature => 
                car.features.includes(feature)
            );
            if (!hasAllFeatures) return false;
        }
        
        // Instant booking filter
        if (currentFilters.instantBooking && !car.instantBook) {
            return false;
        }
        
        return true;
    });
    
    displayCars();
    updateResultsCount();
}

function clearFilters() {
    // Reset filters
    currentFilters = {
        minPrice: 20,
        maxPrice: 500,
        types: [],
        transmissions: [],
        fuels: [],
        features: [],
        instantBooking: false
    };
    
    // Uncheck all checkboxes
    document.querySelectorAll('.filter-checkbox').forEach(cb => cb.checked = false);
    document.getElementById('instantBooking').checked = false;
    
    // Reset price inputs
    document.getElementById('minPrice').value = 20;
    document.getElementById('maxPrice').value = 500;
    document.getElementById('priceRange').value = 500;
    
    // Reapply (will show all)
    applyFilters();
}

function sortCars() {
    const sortBy = document.getElementById('sortBy').value;
    
    switch(sortBy) {
        case 'price-low':
            filteredCars.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredCars.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredCars.sort((a, b) => b.rating - a.rating);
            break;
        case 'distance':
            // Simulate distance sorting
            filteredCars.sort((a, b) => a.location.localeCompare(b.location));
            break;
        default:
            // Recommended (default order)
            filteredCars.sort((a, b) => b.rating * b.trips - a.rating * a.trips);
    }
    
    displayCars();
}

function displayCars() {
    const carsGrid = document.getElementById('carsGrid');
    if (!carsGrid) return;
    
    if (filteredCars.length === 0) {
        carsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 4rem;">
                <i class="fas fa-car" style="font-size: 4rem; color: var(--text-light); margin-bottom: 1rem;"></i>
                <h3>No cars found</h3>
                <p style="color: var(--text-light); margin-bottom: 1rem;">Try adjusting your filters</p>
                <button onclick="clearFilters()" class="btn-primary">Clear Filters</button>
            </div>
        `;
        return;
    }
    
    carsGrid.innerHTML = filteredCars.map(car => createCarCard(car)).join('');
}

function updateResultsCount() {
    const resultsCount = document.getElementById('resultsCount');
    if (resultsCount) {
        resultsCount.textContent = `${filteredCars.length} vehicle${filteredCars.length !== 1 ? 's' : ''} available`;
    }
}

function changeView(view) {
    const carsGrid = document.getElementById('carsGrid');
    const viewBtns = document.querySelectorAll('.view-btn');
    
    viewBtns.forEach(btn => {
        btn.classList.remove('active');
    });
    
    event.target.closest('.view-btn').classList.add('active');
    
    if (view === 'list') {
        carsGrid.style.gridTemplateColumns = '1fr';
    } else {
        carsGrid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(300px, 1fr))';
    }
}

function applyDateFilters() {
    const startDate = document.getElementById('startDateFilter').value;
    const endDate = document.getElementById('endDateFilter').value;
    
    if (startDate && endDate) {
        showNotification('Date filters applied', 'success');
        // In a real app, this would filter by availability
    }
}

// Export functions
window.applyFilters = applyFilters;
window.clearFilters = clearFilters;
window.sortCars = sortCars;
window.changeView = changeView;
window.applyDateFilters = applyDateFilters;