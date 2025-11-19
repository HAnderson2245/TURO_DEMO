// Admin Panel JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Check admin authentication
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user || user.role !== 'admin') {
        // For demo purposes, allow access
        console.log('Admin panel - demo mode');
    }
    
    loadDashboard();
    loadCharts();
});

function loadDashboard() {
    loadRecentActivity();
}

function loadRecentActivity() {
    const container = document.getElementById('recentActivity');
    if (!container) return;
    
    const activities = [
        { type: 'user', icon: 'fa-user-plus', text: 'New user registration: john.doe@email.com', time: '5 min ago' },
        { type: 'booking', icon: 'fa-calendar-check', text: 'New booking for Tesla Model 3', time: '12 min ago' },
        { type: 'vehicle', icon: 'fa-car', text: 'New vehicle listing pending approval', time: '25 min ago' },
        { type: 'payment', icon: 'fa-pound-sign', text: 'Payment received: £285.00', time: '1 hour ago' },
        { type: 'review', icon: 'fa-star', text: 'New review posted (5 stars)', time: '2 hours ago' }
    ];
    
    container.innerHTML = activities.map(activity => `
        <div class="activity-item">
            <div style="display: flex; align-items: center; gap: 1rem;">
                <i class="fas ${activity.icon}" style="color: var(--primary-color);"></i>
                <span>${activity.text}</span>
            </div>
            <span style="color: var(--text-light); font-size: 0.875rem;">${activity.time}</span>
        </div>
    `).join('');
}

function loadCharts() {
    loadRevenueChart();
    loadCategoryChart();
}

function loadRevenueChart() {
    const canvas = document.getElementById('revenueChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Revenue',
                data: [180000, 220000, 195000, 245000, 268000, 255000, 275000, 290000, 278000, 295000, 280000, 284920],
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
                            return '£' + (value / 1000) + 'k';
                        }
                    }
                }
            }
        }
    });
}

function loadCategoryChart() {
    const canvas = document.getElementById('categoryChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['SUVs', 'Sedans', 'Luxury', 'Sports', 'Vans', 'Electric'],
            datasets: [{
                data: [28, 24, 18, 12, 10, 8],
                backgroundColor: [
                    'rgb(89, 60, 251)',
                    'rgb(16, 185, 129)',
                    'rgb(245, 158, 11)',
                    'rgb(239, 68, 68)',
                    'rgb(59, 130, 246)',
                    'rgb(168, 85, 247)'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.admin-section-content').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from nav items
    document.querySelectorAll('.admin-nav-menu .nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionName + 'Section').classList.add('active');
    event.target.classList.add('active');
    
    // Load section-specific data
    switch(sectionName) {
        case 'users':
            loadUsersTable();
            break;
        case 'vehicles':
            loadVehiclesTable();
            break;
        case 'bookings':
            loadBookingsTable();
            break;
        case 'revenue':
            loadRevenueChart();
            break;
        case 'disputes':
            loadDisputes();
            break;
    }
}

function loadUsersTable() {
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;
    
    const users = [
        { id: 1001, name: 'John Smith', email: 'john@email.com', role: 'Guest', joined: '2024-01-15', status: 'Active' },
        { id: 1002, name: 'Sarah Johnson', email: 'sarah@email.com', role: 'Host', joined: '2024-02-20', status: 'Active' },
        { id: 1003, name: 'Mike Chen', email: 'mike@email.com', role: 'Both', joined: '2024-03-10', status: 'Active' },
        { id: 1004, name: 'Emma Wilson', email: 'emma@email.com', role: 'Guest', joined: '2024-04-05', status: 'Suspended' },
        { id: 1005, name: 'David Brown', email: 'david@email.com', role: 'Host', joined: '2024-05-12', status: 'Active' }
    ];
    
    tbody.innerHTML = users.map(user => `
        <tr>
            <td>#${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.role}</td>
            <td>${user.joined}</td>
            <td><span class="trip-status ${user.status === 'Active' ? 'upcoming' : 'cancelled'}">${user.status}</span></td>
            <td>
                <button class="action-btn view" onclick="viewUser(${user.id})">View</button>
                <button class="action-btn edit" onclick="editUser(${user.id})">Edit</button>
                <button class="action-btn delete" onclick="deleteUser(${user.id})">Delete</button>
            </td>
        </tr>
    `).join('');
}

function loadVehiclesTable() {
    const tbody = document.getElementById('vehiclesTableBody');
    if (!tbody) return;
    
    const vehicles = APP_STATE.cars.slice(0, 5).map((car, index) => ({
        id: 2000 + index,
        make: car.make,
        model: car.model,
        year: car.year,
        owner: car.hostName,
        price: car.price,
        status: index === 0 ? 'Pending' : 'Approved'
    }));
    
    tbody.innerHTML = vehicles.map(vehicle => `
        <tr>
            <td>#${vehicle.id}</td>
            <td>${vehicle.make} ${vehicle.model}</td>
            <td>${vehicle.year}</td>
            <td>${vehicle.owner}</td>
            <td>£${vehicle.price}</td>
            <td><span class="trip-status ${vehicle.status === 'Approved' ? 'upcoming' : 'cancelled'}">${vehicle.status}</span></td>
            <td>
                ${vehicle.status === 'Pending' ? `
                    <button class="action-btn view" onclick="approveVehicle(${vehicle.id})">Approve</button>
                    <button class="action-btn delete" onclick="rejectVehicle(${vehicle.id})">Reject</button>
                ` : `
                    <button class="action-btn view" onclick="viewVehicle(${vehicle.id})">View</button>
                    <button class="action-btn edit" onclick="editVehicle(${vehicle.id})">Edit</button>
                `}
            </td>
        </tr>
    `).join('');
}

function loadBookingsTable() {
    const tbody = document.getElementById('bookingsTableBody');
    if (!tbody) return;
    
    const bookings = [
        { id: 5001, guest: 'John Smith', vehicle: 'Tesla Model 3', dates: 'Dec 20-25', total: 425, status: 'Active' },
        { id: 5002, guest: 'Emma Wilson', vehicle: 'BMW X5', dates: 'Dec 22-28', total: 720, status: 'Upcoming' },
        { id: 5003, guest: 'Mike Chen', vehicle: 'Mercedes C-Class', dates: 'Dec 15-18', total: 285, status: 'Completed' },
        { id: 5004, guest: 'Sarah Johnson', vehicle: 'Porsche 911', dates: 'Dec 10-12', total: 500, status: 'Cancelled' }
    ];
    
    tbody.innerHTML = bookings.map(booking => `
        <tr>
            <td>#${booking.id}</td>
            <td>${booking.guest}</td>
            <td>${booking.vehicle}</td>
            <td>${booking.dates}</td>
            <td>£${booking.total}</td>
            <td><span class="trip-status ${booking.status === 'Active' || booking.status === 'Upcoming' ? 'upcoming' : booking.status === 'Completed' ? 'completed' : 'cancelled'}">${booking.status}</span></td>
            <td>
                <button class="action-btn view" onclick="viewBooking(${booking.id})">View</button>
            </td>
        </tr>
    `).join('');
}

function loadDisputes() {
    const container = document.getElementById('disputesList');
    if (!container) return;
    
    const disputes = [
        { id: 1, type: 'Damage Claim', guest: 'John Smith', host: 'Sarah Johnson', amount: 500, status: 'Open' },
        { id: 2, type: 'Cancellation', guest: 'Emma Wilson', host: 'Mike Chen', amount: 150, status: 'Under Review' },
        { id: 3, type: 'Late Return', guest: 'David Brown', host: 'Sophie Taylor', amount: 75, status: 'Open' }
    ];
    
    container.innerHTML = disputes.map(dispute => `
        <div class="dispute-card">
            <div class="dispute-header">
                <div>
                    <h3>Dispute #${dispute.id} - ${dispute.type}</h3>
                    <p style="color: var(--text-light); margin-top: 0.25rem;">
                        Guest: ${dispute.guest} | Host: ${dispute.host}
                    </p>
                </div>
                <span class="trip-status cancelled">${dispute.status}</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem;">
                <strong>Amount: £${dispute.amount}</strong>
                <div style="display: flex; gap: 0.5rem;">
                    <button class="btn-secondary" onclick="viewDispute(${dispute.id})">View Details</button>
                    <button class="btn-primary" onclick="resolveDispute(${dispute.id})">Resolve</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Action Functions
function viewUser(id) { showNotification('Opening user details...', 'info'); }
function editUser(id) { showNotification('Opening user editor...', 'info'); }
function deleteUser(id) { 
    if (confirm('Are you sure you want to delete this user?')) {
        showNotification('User deleted', 'success');
    }
}

function approveVehicle(id) { 
    showNotification('Vehicle approved!', 'success');
    setTimeout(() => loadVehiclesTable(), 1000);
}
function rejectVehicle(id) { 
    if (confirm('Are you sure you want to reject this vehicle?')) {
        showNotification('Vehicle rejected', 'info');
        setTimeout(() => loadVehiclesTable(), 1000);
    }
}
function viewVehicle(id) { showNotification('Opening vehicle details...', 'info'); }

function viewBooking(id) { showNotification('Opening booking details...', 'info'); }

function viewDispute(id) { showNotification('Opening dispute details...', 'info'); }
function resolveDispute(id) { showNotification('Opening dispute resolution...', 'info'); }

// Export functions
window.showSection = showSection;
window.viewUser = viewUser;
window.editUser = editUser;
window.deleteUser = deleteUser;
window.approveVehicle = approveVehicle;
window.rejectVehicle = rejectVehicle;
window.viewVehicle = viewVehicle;
window.viewBooking = viewBooking;
window.viewDispute = viewDispute;
window.resolveDispute = resolveDispute;