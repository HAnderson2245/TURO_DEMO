// Booking Flow JavaScript

let bookingData = null;
let currentStep = 1;
let selectedProtection = 'minimum';

document.addEventListener('DOMContentLoaded', () => {
    if (!requireAuth()) return;
    loadBookingData();
    setupProtectionPlans();
});

function loadBookingData() {
    const pendingBooking = localStorage.getItem('pendingBooking');
    
    if (!pendingBooking) {
        showNotification('No booking data found', 'error');
        setTimeout(() => window.location.href = 'browse.html', 1500);
        return;
    }
    
    bookingData = JSON.parse(pendingBooking);
    displayBookingSummary();
}

function displayBookingSummary() {
    // Update car details
    document.getElementById('summaryCarImage').src = bookingData.car.image;
    document.getElementById('summaryCarName').textContent = `${bookingData.car.year} ${bookingData.car.make} ${bookingData.car.model}`;
    document.getElementById('summaryLocation').textContent = bookingData.car.location;
    
    // Format dates
    const startDate = new Date(bookingData.startDate);
    const endDate = new Date(bookingData.endDate);
    
    document.getElementById('summaryPickup').textContent = 
        `${formatDate(startDate)} ${bookingData.startTime}`;
    document.getElementById('summaryReturn').textContent = 
        `${formatDate(endDate)} ${bookingData.endTime}`;
    
    // Calculate pricing
    updatePricing();
}

function setupProtectionPlans() {
    const protectionRadios = document.querySelectorAll('input[name="protection"]');
    protectionRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            selectedProtection = e.target.value;
            updatePricing();
        });
    });
}

function updatePricing() {
    const startDate = new Date(bookingData.startDate);
    const endDate = new Date(bookingData.endDate);
    const days = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
    
    const rentalCost = bookingData.car.price * days;
    
    // Protection plan costs
    const protectionCosts = {
        'minimum': 15,
        'standard': 25,
        'premier': 40
    };
    
    const protectionCost = protectionCosts[selectedProtection] * days;
    const serviceFee = Math.round((rentalCost + protectionCost) * 0.1);
    const total = rentalCost + protectionCost + serviceFee;
    
    // Update display
    document.getElementById('protectionCost').textContent = protectionCost;
    document.getElementById('summaryTotal').textContent = total;
}

function nextStep(step) {
    // Hide current step
    document.querySelectorAll('.booking-step').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
    
    // Show next step
    document.getElementById(`step${step}`).classList.add('active');
    document.querySelectorAll('.step')[step - 1].classList.add('active');
    
    currentStep = step;
    
    // Scroll to top
    window.scrollTo(0, 0);
}

function prevStep(step) {
    nextStep(step);
}

function completeBooking() {
    // Validate payment information
    const cardName = document.getElementById('cardName').value;
    const cardNumber = document.getElementById('cardNumber').value;
    const expiryDate = document.getElementById('expiryDate').value;
    const cvv = document.getElementById('cvv').value;
    const billingAddress = document.getElementById('billingAddress').value;
    const city = document.getElementById('city').value;
    const postcode = document.getElementById('postcode').value;
    
    if (!cardName || !cardNumber || !expiryDate || !cvv || !billingAddress || !city || !postcode) {
        showNotification('Please fill in all payment details', 'error');
        return;
    }
    
    // Validate card number (simple check)
    if (cardNumber.replace(/\s/g, '').length < 13) {
        showNotification('Please enter a valid card number', 'error');
        return;
    }
    
    // Simulate payment processing
    showNotification('Processing payment...', 'info');
    
    setTimeout(() => {
        // Create booking
        const booking = {
            id: 'CS-2024-' + Math.floor(Math.random() * 10000),
            ...bookingData,
            protection: selectedProtection,
            status: 'confirmed',
            bookingDate: new Date().toISOString(),
            paymentMethod: 'card'
        };
        
        // Store booking
        const bookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
        bookings.push(booking);
        localStorage.setItem('userBookings', JSON.stringify(bookings));
        
        // Clear pending booking
        localStorage.removeItem('pendingBooking');
        
        // Show confirmation
        document.getElementById('bookingRef').textContent = booking.id;
        nextStep(3);
        
        showNotification('Booking confirmed!', 'success');
    }, 2000);
}

// Format card number with spaces
document.getElementById('cardNumber')?.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\s/g, '');
    let formatted = value.match(/.{1,4}/g)?.join(' ') || value;
    e.target.value = formatted;
});

// Format expiry date
document.getElementById('expiryDate')?.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    e.target.value = value;
});

// Export functions
window.nextStep = nextStep;
window.prevStep = prevStep;
window.completeBooking = completeBooking;