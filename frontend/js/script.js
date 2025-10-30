document.addEventListener('DOMContentLoaded', function() {
    loadDestinations();
    loadHotels();
});

async function loadDestinations() {
    try {
        const destinations = await destinationsAPI.getAll();
        displayDestinations(destinations.slice(0, 3));
    } catch (error) {
        console.error('Error loading destinations:', error);
        displayFallbackDestinations();
    }
}

function displayDestinations(destinations) {
    const grid = document.getElementById('destinationsGrid');
    grid.innerHTML = '';

    destinations.forEach(destination => {
        const card = document.createElement('div');
        card.className = 'destination-card';
        card.innerHTML = `
            <img src="${destination.image}" alt="${destination.name}">
            <div class="card-content">
                <h3>${destination.name}</h3>
                <p>${destination.description}</p>
                <span class="price">From $${destination.price}</span>
            </div>
        `;
        grid.appendChild(card);
    });
}

function displayFallbackDestinations() {
    const grid = document.getElementById('destinationsGrid');
    grid.innerHTML = `
        <div class="destination-card">
            <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Paris">
            <div class="card-content">
                <h3>Paris, France</h3>
                <p>The City of Light awaits with iconic landmarks and romantic charm.</p>
                <span class="price">From $899</span>
            </div>
        </div>
        <div class="destination-card">
            <img src="https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Bali">
            <div class="card-content">
                <h3>Bali, Indonesia</h3>
                <p>Tropical paradise with stunning beaches and rich culture.</p>
                <span class="price">From $699</span>
            </div>
        </div>
        <div class="destination-card">
            <img src="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Tokyo">
            <div class="card-content">
                <h3>Tokyo, Japan</h3>
                <p>Modern metropolis blending tradition with cutting-edge innovation.</p>
                <span class="price">From $1099</span>
            </div>
        </div>
    `;
}

async function loadHotels() {
    try {
        const hotels = await hotelsAPI.getAll();
        displayHotels(hotels.slice(0, 3));
    } catch (error) {
        console.error('Error loading hotels:', error);
        displayFallbackHotels();
    }
}

function displayHotels(hotels) {
    const grid = document.getElementById('hotelsGrid');
    grid.innerHTML = '';

    hotels.forEach(hotel => {
        const card = document.createElement('div');
        card.className = 'hotel-card';
        card.innerHTML = `
            <img src="${hotel.image}" alt="${hotel.name}">
            <div class="card-content">
                <h3>${hotel.name}</h3>
                <p>${hotel.description}</p>
                <p><i class="fas fa-map-marker-alt"></i> ${hotel.location}</p>
                <span class="price">$${hotel.price}/night</span>
                <button class="book-btn" onclick="bookHotel('${hotel._id}')">
                    <i class="fas fa-calendar-check"></i>
                    Book Now
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function displayFallbackHotels() {
    const grid = document.getElementById('hotelsGrid');
    grid.innerHTML = `
        <div class="hotel-card">
            <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Grand Paris Hotel">
            <div class="card-content">
                <h3>Grand Paris Hotel</h3>
                <p>Luxury hotel in the heart of Paris with Eiffel Tower views.</p>
                <p><i class="fas fa-map-marker-alt"></i> Paris, France</p>
                <span class="price">$250/night</span>
                <button class="book-btn" onclick="bookHotel('fallback1')">
                    <i class="fas fa-calendar-check"></i>
                    Book Now
                </button>
            </div>
        </div>
        <div class="hotel-card">
            <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Bali Beach Resort">
            <div class="card-content">
                <h3>Bali Beach Resort</h3>
                <p>Beachfront resort with traditional Balinese architecture.</p>
                <p><i class="fas fa-map-marker-alt"></i> Bali, Indonesia</p>
                <span class="price">$180/night</span>
                <button class="book-btn" onclick="bookHotel('fallback2')">
                    <i class="fas fa-calendar-check"></i>
                    Book Now
                </button>
            </div>
        </div>
        <div class="hotel-card">
            <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Tokyo Modern Hotel">
            <div class="card-content">
                <h3>Tokyo Modern Hotel</h3>
                <p>Contemporary hotel in Shibuya with modern amenities.</p>
                <p><i class="fas fa-map-marker-alt"></i> Tokyo, Japan</p>
                <span class="price">$300/night</span>
                <button class="book-btn" onclick="bookHotel('fallback3')">
                    <i class="fas fa-calendar-check"></i>
                    Book Now
                </button>
            </div>
        </div>
    `;
}

function bookHotel(hotelId) {
    window.location.href = `frontend/pages/booking.html?hotel=${hotelId}`;
}
