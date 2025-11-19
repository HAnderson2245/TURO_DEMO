// Host Dashboard JavaScript

document.addEventListener('DOMContentLoaded', () => {
    if (!requireAuth()) return;
    loadHostDashboard();
    loadEarningsChart();
});

function loadHostDashboard() {
    loadRecentBookings();
    loadHostVehicles();
}

function loadRecentBookings() {
    const container = document.getElementById('recentBookings');
    if (!container) return;
    
    const bookings = [
        {
            id: 1,
            guest: 'John Smith',
            vehicle: 'Tesla Model 3',
            startDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
            endDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
            status: 'pending',
            total: 255
        },
        {
            id: 2,
            guest: 'Emma Wilson',
            vehicle: 'BMW X5',
            startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            endDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
            status: 'pending',
            total: 360
        }
    ];
    
    if (bookings.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 2rem;">No recent bookings</p>';
        return;
    }
    
    container.innerHTML = bookings.map(booking => `
        <div class="trip-card">
            <div class="trip-info">
                <h3>${booking.vehicle}</h3>
                <div class="trip-dates">
                    <span><i class="fas fa-user"></i> ${booking.guest}</span>
                    <span><i class="fas fa-calendar"></i> ${formatDate(booking.startDate)} - ${formatDate(booking.endDate)}</span>
                </div>
                <div style="margin-top: 0.5rem;">
                    <span class="trip-status upcoming">Pending Approval</span>
                    <span style="margin-left: 1rem; font-weight: 600;">£${booking.total}</span>
                </div>
            </div>
            <div class="trip-actions">
                <button class="btn-primary" onclick="approveBooking(${booking.id})">Approve</button>
                <button class="btn-secondary" onclick="declineBooking(${booking.id})">Decline</button>
            </div>
        </div>
    `).join('');
}

function loadHostVehicles() {
    const container = document.getElementById('hostVehicles');
    if (!container) return;
    
    const vehicles = [
        { ...APP_STATE.cars[0], status: 'active', bookings: 12 },
        { ...APP_STATE.cars[1], status: 'active', bookings: 8 },
        { ...APP_STATE.cars[2], status: 'active', bookings: 15 }
    ];
    
    container.innerHTML = vehicles.map(vehicle => `
        <div class="vehicle-card">
            <img src="${vehicle.image}" alt="${vehicle.make} ${vehicle.model}">
            <div class="vehicle-card-content">
                <div class="vehicle-header">
                    <div>
                        <h3>${vehicle.year} ${vehicle.make} ${vehicle.model}</h3>
                        <p style="color: var(--text-light); font-size: 0.875rem;">
                            ${vehicle.bookings} bookings this month
                        </p>
                    </div>
                    <span class="vehicle-status ${vehicle.status}">${vehicle.status}</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 0.75rem;">
                    <span style="font-weight: 600; font-size: 1.125rem; color: var(--primary-color);">
                        £${vehicle.price}/day
                    </span>
                    <span class="rating">
                        <i class="fas fa-star"></i> ${vehicle.rating}
                    </span>
                </div>
                <div class="vehicle-actions">
                    <button class="btn-secondary" onclick="editVehicle(${vehicle.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn-text" onclick="viewVehicleBookings(${vehicle.id})">
                        View Bookings
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function loadEarningsChart() {
    const canvas = document.getElementById('earningsChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Monthly Earnings',
                data: [1200, 1900, 1500, 2200, 2800, 2400, 2600, 3100, 2900, 3200, 2800, 2450],
                borderColor: 'rgb(89, 60, 251)',
                backgroundColor: 'rgba(89, 60, 251, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '£' + value;
                        }
                    }
                }
            }
        }
    });
}

function showAddVehicleModal() {
    const modal = document.getElementById('addVehicleModal');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeAddVehicleModal() {
    const modal = document.getElementById('addVehicleModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function submitVehicle(event) {
    event.preventDefault();
    
    const vehicleData = {
        make: document.getElementById('vehicleMake').value,
        model: document.getElementById('vehicleModel').value,
        year: document.getElementById('vehicleYear').value,
        color: document.getElementById('vehicleColor').value,
        type: document.getElementById('vehicleType').value,
        transmission: document.getElementById('transmission').value,
        fuel: document.getElementById('fuelType').value,
        seats: document.getElementById('seats').value,
        price: document.getElementById('dailyRate').value,
        description: document.getElementById('vehicleDescription').value,
        instantBook: document.getElementById('instantBooking').checked
    };
    
    showNotification('Vehicle submitted for approval!', 'success');
    closeAddVehicleModal();
    
    setTimeout(() => {
        location.reload();
    }, 1500);
}

function approveBooking(bookingId) {
    showNotification('Booking approved!', 'success');
    setTimeout(() => location.reload(), 1000);
}

function declineBooking(bookingId) {
    if (confirm('Are you sure you want to decline this booking?')) {
        showNotification('Booking declined', 'info');
        setTimeout(() => location.reload(), 1000);
    }
}

function editVehicle(vehicleId) {
    showNotification('Opening vehicle editor...', 'info');
}

function viewVehicleBookings(vehicleId) {
    window.location.href = 'host-bookings.html?vehicle=' + vehicleId;
}

function goToBookings() {
    window.location.href = 'host-bookings.html';
}

function updatePricing() {
    showNotification('Opening pricing manager...', 'info');
}

function manageCalendar() {
    window.location.href = 'calendar.html';
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('addVehicleModal');
    if (e.target === modal) {
        closeAddVehicleModal();
    }
});

// Export functions
window.showAddVehicleModal = showAddVehicleModal;
window.closeAddVehicleModal = closeAddVehicleModal;
window.submitVehicle = submitVehicle;
window.approveBooking = approveBooking;
window.declineBooking = declineBooking;
window.editVehicle = editVehicle;
window.viewVehicleBookings = viewVehicleBookings;
window.goToBookings = goToBookings;
window.updatePricing = updatePricing;
window.manageCalendar = manageCalendar;