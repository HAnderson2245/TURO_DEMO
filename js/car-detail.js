// Car Detail Page JavaScript

let currentCar = null;

document.addEventListener('DOMContentLoaded', () => {
    loadCarDetail();
    setupGallery();
    calculatePrice();
});

function loadCarDetail() {
    const params = new URLSearchParams(window.location.search);
    const carId = parseInt(params.get('id'));
    
    currentCar = APP_STATE.cars.find(car => car.id === carId);
    
    if (!currentCar) {
        showNotification('Car not found', 'error');
        setTimeout(() => window.location.href = 'browse.html', 1500);
        return;
    }
    
    displayCarDetails();
    displayFeatures();
    displayReviews();
    displayThumbnails();
}

function displayCarDetails() {
    // Update main image
    document.getElementById('mainImage').src = currentCar.image;
    
    // Update car info
    document.getElementById('carTitle').textContent = `${currentCar.year} ${currentCar.make} ${currentCar.model}`;
    document.getElementById('carRating').textContent = currentCar.rating;
    document.getElementById('tripCount').textContent = currentCar.trips;
    document.getElementById('carLocation').textContent = currentCar.location;
    
    // Update specs
    document.getElementById('transmission').textContent = currentCar.transmission.charAt(0).toUpperCase() + currentCar.transmission.slice(1);
    document.getElementById('fuelType').textContent = currentCar.fuel.charAt(0).toUpperCase() + currentCar.fuel.slice(1);
    document.getElementById('seats').textContent = currentCar.seats;
    document.getElementById('doors').textContent = currentCar.doors;
    
    // Update description
    document.getElementById('carDescription').textContent = currentCar.description;
    
    // Update host info
    document.getElementById('hostName').textContent = currentCar.hostName;
    
    // Update pricing
    document.getElementById('pricePerDay').textContent = currentCar.price;
    
    // Show/hide instant booking badge
    const instantBadge = document.getElementById('instantBadge');
    if (instantBadge) {
        instantBadge.style.display = currentCar.instantBook ? 'flex' : 'none';
    }
    
    // Update booking summary
    updateBookingSummary();
}

function displayFeatures() {
    const featuresGrid = document.getElementById('featuresGrid');
    if (!featuresGrid) return;
    
    const featureIcons = {
        'bluetooth': 'fa-bluetooth',
        'gps': 'fa-location-arrow',
        'backup-camera': 'fa-video',
        'heated-seats': 'fa-fire',
        'sunroof': 'fa-sun',
        'usb': 'fa-usb'
    };
    
    const featureNames = {
        'bluetooth': 'Bluetooth',
        'gps': 'GPS Navigation',
        'backup-camera': 'Backup Camera',
        'heated-seats': 'Heated Seats',
        'sunroof': 'Sunroof',
        'usb': 'USB Charging'
    };
    
    featuresGrid.innerHTML = currentCar.features.map(feature => `
        <div class="feature-item">
            <i class="fas ${featureIcons[feature]}"></i>
            <span>${featureNames[feature]}</span>
        </div>
    `).join('');
}

function displayReviews() {
    const reviewsList = document.getElementById('reviewsList');
    if (!reviewsList) return;
    
    // Sample reviews
    const reviews = [
        {
            name: 'John Smith',
            avatar: 'https://i.pravatar.cc/48?img=3',
            rating: 5,
            date: '2 days ago',
            text: 'Fantastic car! Very clean and well-maintained. Host was responsive and flexible.'
        },
        {
            name: 'Emily Davis',
            avatar: 'https://i.pravatar.cc/48?img=5',
            rating: 5,
            date: '1 week ago',
            text: 'Amazing experience! The car drove perfectly and pickup was seamless.'
        },
        {
            name: 'Mark Johnson',
            avatar: 'https://i.pravatar.cc/48?img=7',
            rating: 4,
            date: '2 weeks ago',
            text: 'Great car, would definitely rent again. Very smooth transaction.'
        }
    ];
    
    reviewsList.innerHTML = reviews.map(review => `
        <div class="review-item">
            <div class="review-header">
                <div class="reviewer-info">
                    <img src="${review.avatar}" alt="${review.name}" class="reviewer-avatar">
                    <div>
                        <div class="reviewer-name">${review.name}</div>
                        <div class="stars">${'★'.repeat(review.rating)}${'☆'.repeat(5-review.rating)}</div>
                    </div>
                </div>
                <div class="review-date">${review.date}</div>
            </div>
            <p>${review.text}</p>
        </div>
    `).join('');
}

function displayThumbnails() {
    const thumbnailGrid = document.getElementById('thumbnailGrid');
    if (!thumbnailGrid) return;
    
    // Create multiple views of the same image (in real app, would be different angles)
    const images = [currentCar.image, currentCar.image, currentCar.image, currentCar.image];
    
    thumbnailGrid.innerHTML = images.map((img, index) => `
        <img src="${img}" alt="View ${index + 1}" onclick="changeMainImage('${img}')" ${index === 0 ? 'class="active"' : ''}>
    `).join('');
}

function changeMainImage(imageSrc) {
    document.getElementById('mainImage').src = imageSrc;
    
    // Update active thumbnail
    document.querySelectorAll('.thumbnail-grid img').forEach(img => {
        img.classList.remove('active');
        if (img.src === imageSrc) {
            img.classList.add('active');
        }
    });
}

function setupGallery() {
    // Gallery functionality already handled by displayThumbnails
}

function calculatePrice() {
    const startDateInput = document.getElementById('bookingStartDate');
    const endDateInput = document.getElementById('bookingEndDate');
    
    if (!startDateInput || !endDateInput) return;
    
    const startDate = new Date(startDateInput.value);
    const endDate = new Date(endDateInput.value);
    
    if (startDate && endDate && startDate < endDate) {
        const days = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
        const subtotal = currentCar.price * days;
        const serviceFee = Math.round(subtotal * 0.1);
        const total = subtotal + serviceFee;
        
        document.getElementById('numDays').textContent = days;
        document.getElementById('subtotal').textContent = subtotal;
        document.getElementById('serviceFee').textContent = serviceFee;
        document.getElementById('totalPrice').textContent = total;
    }
}

function updateBookingSummary() {
    // Update summary sidebar
    const summaryCarImage = document.getElementById('summaryCarImage');
    const summaryCarName = document.getElementById('summaryCarName');
    
    if (summaryCarImage) summaryCarImage.src = currentCar.image;
    if (summaryCarName) summaryCarName.textContent = `${currentCar.year} ${currentCar.make} ${currentCar.model}`;
}

function toggleFavorite() {
    const favoriteBtn = event.currentTarget;
    const icon = favoriteBtn.querySelector('i');
    
    if (icon.classList.contains('far')) {
        icon.classList.remove('far');
        icon.classList.add('fas');
        showNotification('Added to favorites', 'success');
    } else {
        icon.classList.remove('fas');
        icon.classList.add('far');
        showNotification('Removed from favorites', 'success');
    }
}

function initiateBooking() {
    const startDate = document.getElementById('bookingStartDate').value;
    const endDate = document.getElementById('bookingEndDate').value;
    
    if (!startDate || !endDate) {
        showNotification('Please select pickup and return dates', 'error');
        return;
    }
    
    // Store booking details
    const bookingData = {
        carId: currentCar.id,
        car: currentCar,
        startDate: startDate,
        endDate: endDate,
        startTime: document.getElementById('bookingStartTime').value,
        endTime: document.getElementById('bookingEndTime').value
    };
    
    localStorage.setItem('pendingBooking', JSON.stringify(bookingData));
    
    // Redirect to booking page
    window.location.href = 'booking.html';
}

function openMessageModal() {
    showNotification('Messaging feature coming soon!', 'info');
}

function loadMoreReviews() {
    showNotification('Loading more reviews...', 'info');
}

// Export functions
window.toggleFavorite = toggleFavorite;
window.initiateBooking = initiateBooking;
window.calculatePrice = calculatePrice;
window.openMessageModal = openMessageModal;
window.loadMoreReviews = loadMoreReviews;
window.changeMainImage = changeMainImage;