document.addEventListener('DOMContentLoaded', function() {
    loadBookings();

    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tab = this.getAttribute('data-tab');
            switchTab(tab);
        });
    });
});

async function loadBookings() {
    try {
        const bookings = await adminAPI.getBookings();
        displayBookings(bookings);
    } catch (error) {
        console.error('Error loading bookings:', error);
        displayFallbackBookings();
    }
}

function displayBookings(bookings) {
    const content = document.getElementById('adminContent');
    content.innerHTML = '<h3>Bookings</h3>';

    const bookingsTable = document.createElement('table');
    bookingsTable.innerHTML = `
        <thead>
            <tr>
                <th>User</th>
                <th>Hotel</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Status</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            ${bookings.map(booking => `
                <tr>
                    <td>${booking.userName} (${booking.userEmail})</td>
                    <td>${booking.hotel.name}</td>
                    <td>${new Date(booking.checkIn).toLocaleDateString()}</td>
                    <td>${new Date(booking.checkOut).toLocaleDateString()}</td>
                    <td>${booking.status}</td>
                    <td>
                        <select onchange="updateBookingStatus('${booking._id}', this.value)">
                            <option value="pending" ${booking.status === 'pending' ? 'selected' : ''}>Pending</option>
                            <option value="confirmed" ${booking.status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
                            <option value="cancelled" ${booking.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                        </select>
                    </td>
                </tr>
            `).join('')}
        </tbody>
    `;

    content.appendChild(bookingsTable);
}

function displayFallbackBookings() {
    const content = document.getElementById('adminContent');
    content.innerHTML = '<h3>Bookings</h3>';

    const bookingsTable = document.createElement('table');
    bookingsTable.innerHTML = `
        <thead>
            <tr>
                <th>User</th>
                <th>Hotel</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Status</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>John Doe (john@example.com)</td>
                <td>Grand Paris Hotel</td>
                <td>2024-06-15</td>
                <td>2024-06-20</td>
                <td>Confirmed</td>
                <td>
                    <select onchange="updateBookingStatus('fallback1', this.value)">
                        <option value="pending">Pending</option>
                        <option value="confirmed" selected>Confirmed</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </td>
            </tr>
            <tr>
                <td>Jane Smith (jane@example.com)</td>
                <td>Bali Beach Resort</td>
                <td>2024-07-10</td>
                <td>2024-07-15</td>
                <td>Pending</td>
                <td>
                    <select onchange="updateBookingStatus('fallback2', this.value)">
                        <option value="pending" selected>Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </td>
            </tr>
        </tbody>
    `;

    content.appendChild(bookingsTable);
}

async function loadDestinations() {
    try {
        const destinations = await adminAPI.getDestinations();
        displayDestinations(destinations);
    } catch (error) {
        console.error('Error loading destinations:', error);
        displayFallbackDestinations();
    }
}

function displayDestinations(destinations) {
    const content = document.getElementById('adminContent');
    content.innerHTML = '<h3>Destinations Management</h3><button onclick="showAddDestinationForm()">Add New Destination</button>';

    const destinationsTable = document.createElement('table');
    destinationsTable.innerHTML = `
        <thead>
            <tr>
                <th>Name</th>
                <th>Location</th>
                <th>Price</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            ${destinations.map(destination => `
                <tr>
                    <td>${destination.name}</td>
                    <td>${destination.location}</td>
                    <td>$${destination.price}</td>
                    <td>
                        <button onclick="editDestination('${destination._id}')">Edit</button>
                        <button onclick="deleteDestination('${destination._id}')">Delete</button>
                    </td>
                </tr>
            `).join('')}
        </tbody>
    `;

    content.appendChild(destinationsTable);
}

function displayFallbackDestinations() {
    const content = document.getElementById('adminContent');
    content.innerHTML = '<h3>Destinations Management</h3><button onclick="showAddDestinationForm()">Add New Destination</button>';

    const destinationsTable = document.createElement('table');
    destinationsTable.innerHTML = `
        <thead>
            <tr>
                <th>Name</th>
                <th>Location</th>
                <th>Price</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Paris, France</td>
                <td>France</td>
                <td>$899</td>
                <td>
                    <button onclick="editDestination('fallback1')">Edit</button>
                    <button onclick="deleteDestination('fallback1')">Delete</button>
                </td>
            </tr>
            <tr>
                <td>Bali, Indonesia</td>
                <td>Indonesia</td>
                <td>$699</td>
                <td>
                    <button onclick="editDestination('fallback2')">Edit</button>
                    <button onclick="deleteDestination('fallback2')">Delete</button>
                </td>
            </tr>
        </tbody>
    `;

    content.appendChild(destinationsTable);
}

async function loadHotels() {
    try {
        const hotels = await adminAPI.getHotels();
        displayHotels(hotels);
    } catch (error) {
        console.error('Error loading hotels:', error);
        displayFallbackHotels();
    }
}

function displayHotels(hotels) {
    const content = document.getElementById('adminContent');
    content.innerHTML = '<h3>Hotels Management</h3><button onclick="showAddHotelForm()">Add New Hotel</button>';

    const hotelsTable = document.createElement('table');
    hotelsTable.innerHTML = `
        <thead>
            <tr>
                <th>Name</th>
                <th>Location</th>
                <th>Price</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            ${hotels.map(hotel => `
                <tr>
                    <td>${hotel.name}</td>
                    <td>${hotel.location}</td>
                    <td>$${hotel.price}</td>
                    <td>
                        <button onclick="editHotel('${hotel._id}')">Edit</button>
                        <button onclick="deleteHotel('${hotel._id}')">Delete</button>
                    </td>
                </tr>
            `).join('')}
        </tbody>
    `;

    content.appendChild(hotelsTable);
}

function displayFallbackHotels() {
    const content = document.getElementById('adminContent');
    content.innerHTML = '<h3>Hotels Management</h3><button onclick="showAddHotelForm()">Add New Hotel</button>';

    const hotelsTable = document.createElement('table');
    hotelsTable.innerHTML = `
        <thead>
            <tr>
                <th>Name</th>
                <th>Location</th>
                <th>Price</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Grand Paris Hotel</td>
                <td>Paris, France</td>
                <td>$250</td>
                <td>
                    <button onclick="editHotel('fallback1')">Edit</button>
                    <button onclick="deleteHotel('fallback1')">Delete</button>
                </td>
            </tr>
            <tr>
                <td>Bali Beach Resort</td>
                <td>Bali, Indonesia</td>
                <td>$180</td>
                <td>
                    <button onclick="editHotel('fallback2')">Edit</button>
                    <button onclick="deleteHotel('fallback2')">Delete</button>
                </td>
            </tr>
        </tbody>
    `;

    content.appendChild(hotelsTable);
}

function switchTab(tab) {
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => btn.classList.remove('active'));

    const activeBtn = document.querySelector(`[data-tab="${tab}"]`);
    activeBtn.classList.add('active');

    if (tab === 'bookings') {
        loadBookings();
    } else if (tab === 'destinations') {
        loadDestinations();
    } else if (tab === 'hotels') {
        loadHotels();
    }
}

async function updateBookingStatus(bookingId, status) {
    try {
        await adminAPI.updateBookingStatus(bookingId, status);
        showMessage('Booking status updated successfully', 'success');
    } catch (error) {
        showMessage(error.message, 'error');
    }
}

function showAddDestinationForm() {
    alert('Add destination form coming soon!');
}

function editDestination(id) {
    alert('Edit destination form coming soon!');
}

function deleteDestination(id) {
    if (confirm('Are you sure you want to delete this destination?')) {
        alert('Delete functionality coming soon!');
    }
}

function showAddHotelForm() {
    alert('Add hotel form coming soon!');
}

function editHotel(id) {
    alert('Edit hotel form coming soon!');
}

function deleteHotel(id) {
    if (confirm('Are you sure you want to delete this hotel?')) {
        alert('Delete functionality coming soon!');
    }
}

function showMessage(message, type) {
    alert(message);
}
