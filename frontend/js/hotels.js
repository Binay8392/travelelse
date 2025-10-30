document.addEventListener('DOMContentLoaded', function() {
    loadHotels();
});

async function loadHotels() {
    try {
        const hotels = await hotelsAPI.getAll();
        displayHotels(hotels);
    } catch (error) {
        console.error('Error loading hotels:', error);
        displayFallbackHotels();
    }
}

function displayHotels(hotels) {
    const grid = document.getElementById('hotelGrid');
    grid.innerHTML = '';

    hotels.forEach(hotel => {
        const card = document.createElement('div');
        card.className = 'hotel-card';
        card.innerHTML = `
            <img src="${hotel.image}" alt="${hotel.name}">
            <h3>${hotel.name}</h3>
            <p>${hotel.description}</p>
            <p>Location: ${hotel.location}</p>
            <span class="price">$${hotel.price}/night</span>
            <button class="book-btn" onclick="bookHotel('${hotel._id}')">Book Now</button>
        `;
        grid.appendChild(card);
    });
}

function displayFallbackHotels() {
    const grid = document.getElementById('hotelGrid');
    grid.innerHTML = `
        <div class="hotel-card">
            <img src="https://via.placeholder.com/300x200?text=Grand+Paris+Hotel" alt="Grand Paris Hotel">
            <h3>Grand Paris Hotel</h3>
            <p>Luxury hotel in the heart of Paris with Eiffel Tower views</p>
            <p>Location: Paris, France</p>
            <span class="price">$250/night</span>
            <button class="book-btn" onclick="bookHotel('fallback1')">Book Now</button>
        </div>
        <div class="hotel-card">
            <img src="https://via.placeholder.com/300x200?text=Bali+Beach+Resort" alt="Bali Beach Resort">
            <h3>Bali Beach Resort</h3>
            <p>Beachfront resort with traditional Balinese architecture</p>
            <p>Location: Bali, Indonesia</p>
            <span class="price">$180/night</span>
            <button class="book-btn" onclick="bookHotel('fallback2')">Book Now</button>
        </div>
        <div class="hotel-card">
            <img src="https://via.placeholder.com/300x200?text=Tokyo+Modern+Hotel" alt="Tokyo Modern Hotel">
            <h3>Tokyo Modern Hotel</h3>
            <p>Contemporary hotel in Shibuya with modern amenities</p>
            <p>Location: Tokyo, Japan</p>
            <span class="price">$300/night</span>
            <button class="book-btn" onclick="bookHotel('fallback3')">Book Now</button>
        </div>
        <div class="hotel-card">
            <img src="https://via.placeholder.com/300x200?text=Santorini+Cliffside" alt="Santorini Cliffside Resort">
            <h3>Santorini Cliffside Resort</h3>
            <p>Cliffside resort with breathtaking Aegean Sea views</p>
            <p>Location: Santorini, Greece</p>
            <span class="price">$350/night</span>
            <button class="book-btn" onclick="bookHotel('fallback4')">Book Now</button>
        </div>
    `;
}

function bookHotel(hotelId) {
    window.location.href = `booking.html?hotel=${hotelId}`;
}
