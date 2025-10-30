document.addEventListener('DOMContentLoaded', function() {
    loadDestinations();
});

async function loadDestinations() {
    try {
        const destinations = await destinationsAPI.getAll();
        displayDestinations(destinations);
    } catch (error) {
        console.error('Error loading destinations:', error);
        displayFallbackDestinations();
    }
}

function displayDestinations(destinations) {
    const grid = document.getElementById('destinationGrid');
    grid.innerHTML = '';

    destinations.forEach(destination => {
        const card = document.createElement('div');
        card.className = 'destination-card';
        card.innerHTML = `
            <img src="${destination.image}" alt="${destination.name}">
            <h3>${destination.name}</h3>
            <p>${destination.description}</p>
            <span class="price">From $${destination.price}</span>
        `;
        grid.appendChild(card);
    });
}

function displayFallbackDestinations() {
    const grid = document.getElementById('destinationGrid');
    grid.innerHTML = `
        <div class="destination-card">
            <img src="https://via.placeholder.com/300x200?text=Paris" alt="Paris">
            <h3>Paris, France</h3>
            <p>City of Lights</p>
            <span class="price">From $899</span>
        </div>
        <div class="destination-card">
            <img src="https://via.placeholder.com/300x200?text=Bali" alt="Bali">
            <h3>Bali, Indonesia</h3>
            <p>Tropical Paradise</p>
            <span class="price">From $699</span>
        </div>
        <div class="destination-card">
            <img src="https://via.placeholder.com/300x200?text=Tokyo" alt="Tokyo">
            <h3>Tokyo, Japan</h3>
            <p>Modern Metropolis</p>
            <span class="price">From $1099</span>
        </div>
        <div class="destination-card">
            <img src="https://via.placeholder.com/300x200?text=Santorini" alt="Santorini">
            <h3>Santorini, Greece</h3>
            <p>Island Paradise</p>
            <span class="price">From $1299</span>
        </div>
    `;
}
