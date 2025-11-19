// Global App State
const APP_STATE = {
    currentUser: null,
    cars: [],
    bookings: [],
    filters: {},
    currentPage: 1,
    itemsPerPage: 12
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Check authentication
    checkAuth();
    
    // Load initial data
    loadCarsData();
    
    // Setup mobile menu
    setupMobileMenu();
    
    // Setup dropdown menus
    setupDropdowns();
    
    // Load page-specific content
    loadPageContent();
}

// Authentication Check
function checkAuth() {
    const user = localStorage.getItem('currentUser');
    if (user) {
        APP_STATE.currentUser = JSON.parse(user);
        updateAuthUI(true);
    } else {
        updateAuthUI(false);
    }
}

function updateAuthUI(isAuthenticated) {
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const userMenu = document.getElementById('userMenu');
    
    if (!loginBtn || !signupBtn || !userMenu) return;
    
    if (isAuthenticated) {
        loginBtn.style.display = 'none';
        signupBtn.style.display = 'none';
        userMenu.style.display = 'block';
        
        // Update user avatar if name exists
        if (APP_STATE.currentUser && APP_STATE.currentUser.name) {
            const avatar = document.getElementById('userAvatar');
            if (avatar) {
                avatar.innerHTML = `<span>${APP_STATE.currentUser.name.charAt(0)}</span>`;
            }
        }
    } else {
        loginBtn.style.display = 'inline-block';
        signupBtn.style.display = 'inline-block';
        userMenu.style.display = 'none';
    }
}

// Mobile Menu
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            const navLinks = document.querySelector('.nav-links');
            if (navLinks) {
                navLinks.classList.toggle('active');
            }
        });
    }
}

// Dropdown Menus
function setupDropdowns() {
    const userAvatar = document.getElementById('userAvatar');
    if (userAvatar) {
        userAvatar.addEventListener('click', (e) => {
            e.stopPropagation();
            const dropdown = document.getElementById('dropdownMenu');
            if (dropdown) {
                dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
            }
        });
    }
    
    // Close dropdown when clicking outside
    document.addEventListener('click', () => {
        const dropdown = document.getElementById('dropdownMenu');
        if (dropdown) {
            dropdown.style.display = 'none';
        }
    });
}

// Load Cars Data
function loadCarsData() {
    // Sample car data
    APP_STATE.cars = [
        {
            id: 1,
            make: 'Tesla',
            model: 'Model 3',
            year: 2023,
            type: 'electric',
            transmission: 'automatic',
            fuel: 'electric',
            price: 85,
            rating: 4.9,
            trips: 127,
            location: 'London, UK',
            image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800',
            features: ['bluetooth', 'gps', 'backup-camera', 'heated-seats'],
            seats: 5,
            doors: 4,
            hostName: 'Sarah Johnson',
            instantBook: true,
            description: 'Experience the future of driving with this pristine 2023 Tesla Model 3.'
        },
        {
            id: 2,
            make: 'BMW',
            model: 'X5',
            year: 2022,
            type: 'suv',
            transmission: 'automatic',
            fuel: 'petrol',
            price: 120,
            rating: 4.8,
            trips: 98,
            location: 'Manchester, UK',
            image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800',
            features: ['bluetooth', 'gps', 'backup-camera', 'heated-seats', 'sunroof'],
            seats: 7,
            doors: 4,
            hostName: 'Michael Chen',
            instantBook: true,
            description: 'Luxury SUV perfect for family trips and adventures.'
        },
        {
            id: 3,
            make: 'Mercedes-Benz',
            model: 'C-Class',
            year: 2023,
            type: 'luxury',
            transmission: 'automatic',
            fuel: 'diesel',
            price: 95,
            rating: 4.7,
            trips: 84,
            location: 'London, UK',
            image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800',
            features: ['bluetooth', 'gps', 'heated-seats', 'sunroof'],
            seats: 5,
            doors: 4,
            hostName: 'Emma Wilson',
            instantBook: false,
            description: 'Elegant and powerful Mercedes-Benz for a premium experience.'
        },
        {
            id: 4,
            make: 'Porsche',
            model: '911',
            year: 2022,
            type: 'sports',
            transmission: 'automatic',
            fuel: 'petrol',
            price: 250,
            rating: 5.0,
            trips: 45,
            location: 'Birmingham, UK',
            image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
            features: ['bluetooth', 'gps', 'backup-camera'],
            seats: 2,
            doors: 2,
            hostName: 'James Anderson',
            instantBook: true,
            description: 'Iconic sports car for an unforgettable driving experience.'
        },
        {
            id: 5,
            make: 'Ford',
            model: 'Transit',
            year: 2021,
            type: 'van',
            transmission: 'manual',
            fuel: 'diesel',
            price: 75,
            rating: 4.6,
            trips: 156,
            location: 'Leeds, UK',
            image: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=800',
            features: ['bluetooth', 'gps', 'usb'],
            seats: 9,
            doors: 4,
            hostName: 'David Brown',
            instantBook: true,
            description: 'Spacious van perfect for group trips and moving.'
        },
        {
            id: 6,
            make: 'Audi',
            model: 'A4',
            year: 2023,
            type: 'sedan',
            transmission: 'automatic',
            fuel: 'petrol',
            price: 80,
            rating: 4.8,
            trips: 112,
            location: 'London, UK',
            image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800',
            features: ['bluetooth', 'gps', 'backup-camera', 'heated-seats'],
            seats: 5,
            doors: 4,
            hostName: 'Sophie Taylor',
            instantBook: true,
            description: 'Sophisticated sedan with excellent performance and comfort.'
        },
        {
            id: 7,
            make: 'Volkswagen',
            model: 'Golf',
            year: 2022,
            type: 'sedan',
            transmission: 'manual',
            fuel: 'petrol',
            price: 45,
            rating: 4.5,
            trips: 203,
            location: 'Liverpool, UK',
            image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800',
            features: ['bluetooth', 'usb'],
            seats: 5,
            doors: 4,
            hostName: 'Oliver Martinez',
            instantBook: true,
            description: 'Reliable and fuel-efficient compact car for city driving.'
        },
        {
            id: 8,
            make: 'Range Rover',
            model: 'Sport',
            year: 2023,
            type: 'luxury',
            transmission: 'automatic',
            fuel: 'hybrid',
            price: 180,
            rating: 4.9,
            trips: 67,
            location: 'Edinburgh, UK',
            image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800',
            features: ['bluetooth', 'gps', 'backup-camera', 'heated-seats', 'sunroof'],
            seats: 7,
            doors: 4,
            hostName: 'Isabella Wright',
            instantBook: false,
            description: 'Ultimate luxury SUV combining performance and elegance.'
        }
    ];
}

// Load Page Content
function loadPageContent() {
    const path = window.location.pathname;
    const page = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
    
    if (page === 'index.html' || page === '') {
        loadFeaturedCars();
    }
}

// Load Featured Cars on Homepage
function loadFeaturedCars() {
    const featuredCarsContainer = document.getElementById('featuredCars');
    if (!featuredCarsContainer) return;
    
    const featuredCars = APP_STATE.cars.slice(0, 6);
    featuredCarsContainer.innerHTML = featuredCars.map(car => createCarCard(car)).join('');
}

// Create Car Card HTML
function createCarCard(car) {
    return `
        <a href="car-detail.html?id=${car.id}" class="car-card">
            <img src="${car.image}" alt="${car.make} ${car.model}" class="car-image">
            <div class="car-content">
                <h3 class="car-title">${car.year} ${car.make} ${car.model}</h3>
                <div class="car-meta">
                    <span class="rating">
                        <i class="fas fa-star"></i> ${car.rating}
                    </span>
                    <span>${car.trips} trips</span>
                    <span><i class="fas fa-map-marker-alt"></i> ${car.location}</span>
                </div>
                <div class="car-price">
                    <div>
                        <span class="price-amount">£${car.price}</span>
                        <span class="price-period">/day</span>
                    </div>
                    ${car.instantBook ? '<span class="instant-booking-badge"><i class="fas fa-bolt"></i></span>' : ''}
                </div>
            </div>
        </a>
    `;
}

// Search Functionality
function performSearch() {
    const location = document.getElementById('searchLocation')?.value;
    const startDate = document.getElementById('searchStartDate')?.value;
    const endDate = document.getElementById('searchEndDate')?.value;
    
    // Store search params
    const params = new URLSearchParams();
    if (location) params.set('location', location);
    if (startDate) params.set('startDate', startDate);
    if (endDate) params.set('endDate', endDate);
    
    // Redirect to browse page with params
    window.location.href = `browse.html?${params.toString()}`;
}

// Helper Functions
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    });
}

function formatCurrency(amount) {
    return `£${amount.toFixed(2)}`;
}

function showNotification(message, type = 'success') {
    // Simple notification system
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Date Helper
function setMinDate() {
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        if (!input.value) {
            input.min = today;
        }
    });
}

// Initialize date inputs on load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setMinDate);
} else {
    setMinDate();
}

// Export functions for use in other files
window.APP_STATE = APP_STATE;
window.showNotification = showNotification;
window.formatDate = formatDate;
window.formatCurrency = formatCurrency;
window.createCarCard = createCarCard;
window.performSearch = performSearch;