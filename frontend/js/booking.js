document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const hotelId = urlParams.get('hotel');

    if (hotelId && hotelId !== 'fallback1' && hotelId !== 'fallback2' && hotelId !== 'fallback3' && hotelId !== 'fallback4') {
        loadHotelDetails(hotelId);
    } else {
        displayFallbackHotel(hotelId);
    }

    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBooking);
        bookingForm.addEventListener('input', calculatePrice);
    }
});

async function loadHotelDetails(hotelId) {
    try {
        const hotel = await hotelsAPI.getById(hotelId);
        displayHotelDetails(hotel);
    } catch (error) {
        console.error('Error loading hotel details:', error);
        showMessage('Error loading hotel details', 'error');
    }
}

function displayHotelDetails(hotel) {
    const detailsDiv = document.getElementById('hotelDetails');
    detailsDiv.innerHTML = `
        <h3>${hotel.name}</h3>
        <img src="${hotel.image}" alt="${hotel.name}" style="max-width: 100%; height: 200px; object-fit: cover;">
        <p>${hotel.description}</p>
        <p>Location: ${hotel.location}</p>
        <p>Price: $${hotel.price}/night</p>
        <p>Amenities: ${hotel.amenities.join(', ')}</p>
    `;
}

function displayFallbackHotel(hotelId) {
    const fallbackHotels = {
        fallback1: {
            name: 'Grand Paris Hotel',
            image: 'https://via.placeholder.com/300x200?text=Grand+Paris+Hotel',
            description: 'Luxury hotel in the heart of Paris with Eiffel Tower views',
            location: 'Paris, France',
            price: 250,
            amenities: ['WiFi', 'Pool', 'Spa', 'Restaurant', 'Room Service']
        },
        fallback2: {
            name: 'Bali Beach Resort',
            image: 'https://via.placeholder.com/300x200?text=Bali+Beach+Resort',
            description: 'Beachfront resort with traditional Balinese architecture',
            location: 'Bali, Indonesia',
            price: 180,
            amenities: ['WiFi', 'Beach Access', 'Spa', 'Restaurant', 'Bar']
        },
        fallback3: {
            name: 'Tokyo Modern Hotel',
            image: 'https://via.placeholder.com/300x200?text=Tokyo+Modern+Hotel',
            description: 'Contemporary hotel in Shibuya with modern amenities',
            location: 'Tokyo, Japan',
            price: 300,
            amenities: ['WiFi', 'Gym', 'Business Center', 'Restaurant', 'Concierge']
        },
        fallback4: {
            name: 'Santorini Cliffside Resort',
            image: 'https://via.placeholder.com/300x200?text=Santorini+Cliffside',
            description: 'Cliffside resort with breathtaking Aegean Sea views',
            location: 'Santorini, Greece',
            price: 350,
            amenities: ['WiFi', 'Infinity Pool', 'Spa', 'Restaurant', 'Sunset Terrace']
        }
    };

    const hotel = fallbackHotels[hotelId] || fallbackHotels.fallback1;
    displayHotelDetails(hotel);
}

function calculatePrice() {
    const checkIn = document.getElementById('checkIn').value;
    const checkOut = document.getElementById('checkOut').value;
    const guests = document.getElementById('guests').value;

    if (checkIn && checkOut && guests) {
        const checkInDate = new Date(checkIn);
        const checkOutDate = new Date(checkOut);
        const timeDiff = checkOutDate.getTime() - checkInDate.getTime();
        const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));

        if (daysDiff > 0) {
            const urlParams = new URLSearchParams(window.location.search);
            const hotelId = urlParams.get('hotel');
            let pricePerNight = 250; // default

            if (hotelId === 'fallback1') pricePerNight = 250;
            else if (hotelId === 'fallback2') pricePerNight = 180;
            else if (hotelId === 'fallback3') pricePerNight = 300;
            else if (hotelId === 'fallback4') pricePerNight = 350;

            const totalPrice = pricePerNight * daysDiff;
            document.getElementById('priceDisplay').innerHTML = `<p><strong>Total Price: $${totalPrice}</strong></p>`;
        }
    }
}

async function handleBooking(e) {
    e.preventDefault();

    const urlParams = new URLSearchParams(window.location.search);
    const hotelId = urlParams.get('hotel');
    const userName = document.getElementById('userName').value;
    const userEmail = document.getElementById('userEmail').value;
    const checkIn = document.getElementById('checkIn').value;
    const checkOut = document.getElementById('checkOut').value;
    const guests = document.getElementById('guests').value;

    try {
        const booking = await bookingsAPI.create({
            hotelId,
            checkIn,
            checkOut,
            guests: parseInt(guests),
            userName,
            userEmail,
        });

        showMessage('Booking created successfully!', 'success');
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    } catch (error) {
        showMessage(error.message, 'error');
    }
}

function showMessage(message, type) {
    const messageDiv = document.getElementById('message');
    if (messageDiv) {
        messageDiv.textContent = message;
        messageDiv.className = type;
        messageDiv.style.display = 'block';
        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 3000);
    }
}
