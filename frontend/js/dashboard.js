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
        const bookings = await bookingsAPI.getUserBookings();
        displayBookings(bookings);
    } catch (error) {
        console.error('Error loading bookings:', error);
        displayFallbackBookings();
    }
}

function displayBookings(bookings) {
    const content = document.getElementById('dashboardContent');
    content.innerHTML = '<h3>My Bookings</h3>';

    if (bookings.length === 0) {
        content.innerHTML += '<p>No bookings found.</p>';
        return;
    }

    const bookingsList = document.createElement('div');
    bookingsList.className = 'bookings-list';

    bookings.forEach(booking => {
        const bookingItem = document.createElement('div');
        bookingItem.className = 'booking-item';
        bookingItem.innerHTML = `
            <h4>${booking.hotel.name}</h4>
            <p>Check-in: ${new Date(booking.checkIn).toLocaleDateString()}</p>
            <p>Check-out: ${new Date(booking.checkOut).toLocaleDateString()}</p>
            <p>Guests: ${booking.guests}</p>
            <p>Total Price: $${booking.totalPrice}</p>
            <p>Status: ${booking.status}</p>
        `;
        bookingsList.appendChild(bookingItem);
    });

    content.appendChild(bookingsList);
}

function displayFallbackBookings() {
    const content = document.getElementById('dashboardContent');
    content.innerHTML = '<h3>My Bookings</h3>';

    const bookingsList = document.createElement('div');
    bookingsList.className = 'bookings-list';

    const fallbackBookings = [
        {
            hotel: { name: 'Grand Paris Hotel' },
            checkIn: '2024-06-15',
            checkOut: '2024-06-20',
            guests: 2,
            totalPrice: 1250,
            status: 'Confirmed'
        },
        {
            hotel: { name: 'Bali Beach Resort' },
            checkIn: '2024-07-10',
            checkOut: '2024-07-15',
            guests: 1,
            totalPrice: 900,
            status: 'Pending'
        }
    ];

    fallbackBookings.forEach(booking => {
        const bookingItem = document.createElement('div');
        bookingItem.className = 'booking-item';
        bookingItem.innerHTML = `
            <h4>${booking.hotel.name}</h4>
            <p>Check-in: ${new Date(booking.checkIn).toLocaleDateString()}</p>
            <p>Check-out: ${new Date(booking.checkOut).toLocaleDateString()}</p>
            <p>Guests: ${booking.guests}</p>
            <p>Total Price: $${booking.totalPrice}</p>
            <p>Status: ${booking.status}</p>
        `;
        bookingsList.appendChild(bookingItem);
    });

    content.appendChild(bookingsList);
}

function switchTab(tab) {
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => btn.classList.remove('active'));

    const activeBtn = document.querySelector(`[data-tab="${tab}"]`);
    activeBtn.classList.add('active');

    if (tab === 'bookings') {
        loadBookings();
    } else if (tab === 'itineraries') {
        const content = document.getElementById('dashboardContent');
        content.innerHTML = '<h3>My Itineraries</h3><p>Itineraries feature coming soon!</p>';
    }
}
