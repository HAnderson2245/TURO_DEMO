// Guest Dashboard JavaScript

document.addEventListener('DOMContentLoaded', () => {
    if (!requireAuth()) return;
    loadGuestDashboard();
});

function loadGuestDashboard() {
    loadUpcomingTrips();
    loadPastTrips();
    loadCancelledTrips();
}

function loadUpcomingTrips() {
    const container = document.getElementById('upcomingTrips');
    if (!container) return;
    
    const upcomingTrips = [
        {
            id: 1,
            car: APP_STATE.cars[0],
            startDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
            endDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000),
            total: 255,
            status: 'confirmed'
        },
        {
            id: 2,
            car: APP_STATE.cars[1],
            startDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
            endDate: new Date(Date.now() + 18 * 24 * 60 * 60 * 1000),
            total: 360,
            status: 'confirmed'
        }
    ];
    
    if (upcomingTrips.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <i class="fas fa-calendar-alt" style="font-size: 3rem; color: var(--text-light); margin-bottom: 1rem;"></i>
                <h3>No upcoming trips</h3>
                <p style="color: var(--text-light); margin-bottom: 1.5rem;">Start planning your next adventure!</p>
                <a href="browse.html" class="btn-primary">Browse Cars</a>
            </div>
        `;
        return;
    }
    
    container.innerHTML = upcomingTrips.map(trip => createTripCard(trip)).join('');
}

function loadPastTrips() {
    const container = document.getElementById('pastTrips');
    if (!container) return;
    
    const pastTrips = [
        {
            id: 3,
            car: APP_STATE.cars[2],
            startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
            endDate: new Date(Date.now() - 27 * 24 * 60 * 60 * 1000),
            total: 285,
            status: 'completed'
        },
        {
            id: 4,
            car: APP_STATE.cars[3],
            startDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
            endDate: new Date(Date.now() - 58 * 24 * 60 * 60 * 1000),
            total: 500,
            status: 'completed'
        }
    ];
    
    if (pastTrips.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 2rem;">No past trips</p>';
        return;
    }
    
    container.innerHTML = pastTrips.map(trip => createTripCard(trip)).join('');
}

function loadCancelledTrips() {
    const container = document.getElementById('cancelledTrips');
    if (!container) return;
    
    const cancelledTrips = [];
    
    if (cancelledTrips.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 2rem;">No cancelled trips</p>';
        return;
    }
    
    container.innerHTML = cancelledTrips.map(trip => createTripCard(trip)).join('');
}

function createTripCard(trip) {
    const statusClass = trip.status === 'completed' ? 'completed' : trip.status === 'cancelled' ? 'cancelled' : 'upcoming';
    const statusText = trip.status.charAt(0).toUpperCase() + trip.status.slice(1);
    
    return `
        <div class="trip-card">
            <img src="${trip.car.image}" alt="${trip.car.make} ${trip.car.model}" class="trip-image">
            <div class="trip-info">
                <h3>${trip.car.year} ${trip.car.make} ${trip.car.model}</h3>
                <div class="trip-dates">
                    <span><i class="fas fa-calendar"></i> ${formatDate(trip.startDate)} - ${formatDate(trip.endDate)}</span>
                    <span><i class="fas fa-map-marker-alt"></i> ${trip.car.location}</span>
                </div>
                <div style="margin-top: 0.5rem;">
                    <span class="trip-status ${statusClass}">${statusText}</span>
                    <span style="margin-left: 1rem; font-weight: 600;">Total: £${trip.total}</span>
                </div>
            </div>
            <div class="trip-actions">
                ${trip.status === 'confirmed' ? `
                    <button class="btn-secondary" onclick="viewTripDetails(${trip.id})">View Details</button>
                    <button class="btn-text" onclick="cancelTrip(${trip.id})" style="color: var(--danger-color);">Cancel Trip</button>
                ` : trip.status === 'completed' ? `
                    <button class="btn-secondary" onclick="viewTripDetails(${trip.id})">View Details</button>
                    <button class="btn-primary" onclick="leaveReview(${trip.id})">Leave Review</button>
                ` : `
                    <button class="btn-secondary" onclick="viewTripDetails(${trip.id})">View Details</button>
                `}
            </div>
        </div>
    `;
}

function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(tabName + 'Tab').classList.add('active');
    event.target.classList.add('active');
}

function viewTripDetails(tripId) {
    showNotification('Opening trip details...', 'info');
    // In real app, would open trip detail modal or page
}

function cancelTrip(tripId) {
    if (confirm('Are you sure you want to cancel this trip? Cancellation fees may apply.')) {
        showNotification('Trip cancelled successfully', 'success');
        setTimeout(() => location.reload(), 1500);
    }
}

function leaveReview(tripId) {
    showNotification('Opening review form...', 'info');
    // In real app, would open review modal
}

// Export functions
window.switchTab = switchTab;
window.viewTripDetails = viewTripDetails;
window.cancelTrip = cancelTrip;
window.leaveReview = leaveReview;