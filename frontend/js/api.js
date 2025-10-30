const API_BASE_URL = 'http://localhost:5000/api';

async function apiRequest(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;

    const config = {
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
        ...options,
    };

    try {
        const response = await fetch(url, config);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Something went wrong');
        }

        return data;
    } catch (error) {
        console.error('API request failed:', error);
        throw error;
    }
}

const destinationsAPI = {
    getAll: () => apiRequest('/destinations'),
    getById: (id) => apiRequest(`/destinations/${id}`),
    create: (destination) => apiRequest('/destinations', {
        method: 'POST',
        body: JSON.stringify(destination),
    }),
    update: (id, destination) => apiRequest(`/destinations/${id}`, {
        method: 'PUT',
        body: JSON.stringify(destination),
    }),
    delete: (id) => apiRequest(`/destinations/${id}`, {
        method: 'DELETE',
    }),
};

const hotelsAPI = {
    getAll: () => apiRequest('/hotels'),
    getById: (id) => apiRequest(`/hotels/${id}`),
    create: (hotel) => apiRequest('/hotels', {
        method: 'POST',
        body: JSON.stringify(hotel),
    }),
    update: (id, hotel) => apiRequest(`/hotels/${id}`, {
        method: 'PUT',
        body: JSON.stringify(hotel),
    }),
    delete: (id) => apiRequest(`/hotels/${id}`, {
        method: 'DELETE',
    }),
};

const bookingsAPI = {
    getAll: () => apiRequest('/bookings'),
    getUserBookings: () => apiRequest('/bookings/user'),
    create: (booking) => apiRequest('/bookings', {
        method: 'POST',
        body: JSON.stringify(booking),
    }),
    update: (id, booking) => apiRequest(`/bookings/${id}`, {
        method: 'PUT',
        body: JSON.stringify(booking),
    }),
    delete: (id) => apiRequest(`/bookings/${id}`, {
        method: 'DELETE',
    }),
};

const adminAPI = {
    getBookings: () => apiRequest('/admin/bookings'),
    updateBookingStatus: (id, status) => apiRequest(`/admin/bookings/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ status }),
    }),
    getDestinations: () => apiRequest('/admin/destinations'),
    createDestination: (destination) => apiRequest('/admin/destinations', {
        method: 'POST',
        body: JSON.stringify(destination),
    }),
    updateDestination: (id, destination) => apiRequest(`/admin/destinations/${id}`, {
        method: 'PUT',
        body: JSON.stringify(destination),
    }),
    deleteDestination: (id) => apiRequest(`/admin/destinations/${id}`, {
        method: 'DELETE',
    }),
    getHotels: () => apiRequest('/admin/hotels'),
    createHotel: (hotel) => apiRequest('/admin/hotels', {
        method: 'POST',
        body: JSON.stringify(hotel),
    }),
    updateHotel: (id, hotel) => apiRequest(`/admin/hotels/${id}`, {
        method: 'PUT',
        body: JSON.stringify(hotel),
    }),
    deleteHotel: (id) => apiRequest(`/admin/hotels/${id}`, {
        method: 'DELETE',
    }),
};
