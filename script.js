// API endpoint
const API_URL = 'https://jsonplaceholder.typicode.com/users';

// DOM elements
const usersContainer = document.getElementById('usersContainer');
const reloadBtn = document.getElementById('reloadBtn');
const loadingSpan = document.getElementById('loading');
const errorContainer = document.getElementById('errorContainer');

// Event listener for reload button
reloadBtn.addEventListener('click', fetchUserData);

// Fetch user data from API
async function fetchUserData() {
    try {
        // Show loading state
        showLoadingState();
        
        // Fetch data from the API
        const response = await fetch(API_URL);
        
        // Check if the response is successful
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        // Parse JSON response
        const users = await response.json();
        
        // Clear previous error messages
        hideErrorMessage();
        
        // Display users data
        displayUsers(users);
        
        // Hide loading state
        hideLoadingState();
        
    } catch (error) {
        // Handle errors
        hideLoadingState();
        displayErrorMessage(error);
        console.error('Error fetching user data:', error);
    }
}

// Display users data on the page
function displayUsers(users) {
    // Clear the container
    usersContainer.innerHTML = '';
    
    // Check if users array is empty
    if (users.length === 0) {
        usersContainer.innerHTML = '<p class="placeholder">No users found.</p>';
        return;
    }
    
    // Loop through each user and create a card
    users.forEach(user => {
        const userCard = createUserCard(user);
        usersContainer.appendChild(userCard);
    });
}

// Create a user card element
function createUserCard(user) {
    const card = document.createElement('div');
    card.className = 'user-card';
    
    // Extract address components
    const address = user.address || {};
    const addressText = `${address.street || 'N/A'}, ${address.suite || ''}, ${address.city || 'N/A'}, ${address.zipcode || 'N/A'}`.replace(/,\s*,/g, ',');
    
    // Populate card with user information
    card.innerHTML = `
        <h2>${escapeHtml(user.name)}</h2>
        <p>
            <span class="label">Email:</span>
            <a href="mailto:${escapeHtml(user.email)}">${escapeHtml(user.email)}</a>
        </p>
        <p>
            <span class="label">Phone:</span>
            ${escapeHtml(user.phone || 'N/A')}
        </p>
        <p>
            <span class="label">Website:</span>
            <a href="http://${escapeHtml(user.website)}" target="_blank">${escapeHtml(user.website || 'N/A')}</a>
        </p>
        <p>
            <span class="label">Address:</span>
            ${escapeHtml(addressText)}
        </p>
        <p>
            <span class="label">Company:</span>
            ${escapeHtml(user.company?.name || 'N/A')}
        </p>
    `;
    
    return card;
}

// Display error message
function displayErrorMessage(error) {
    const errorMessage = error.message || 'Unknown error occurred';
    errorContainer.innerHTML = `
        <div class="error-icon">❌</div>
        <div class="error-message">
            <strong>Error Loading Data:</strong>
            <p>${escapeHtml(errorMessage)}</p>
            <p>Please check your internet connection and try again.</p>
        </div>
    `;
    errorContainer.classList.remove('hidden');
    usersContainer.innerHTML = '';
}

// Hide error message
function hideErrorMessage() {
    errorContainer.classList.add('hidden');
    errorContainer.innerHTML = '';
}

// Show loading state
function showLoadingState() {
    loadingSpan.classList.remove('hidden');
    reloadBtn.disabled = true;
    usersContainer.innerHTML = '';
    hideErrorMessage();
}

// Hide loading state
function hideLoadingState() {
    loadingSpan.classList.add('hidden');
    reloadBtn.disabled = false;
}

// Escape HTML to prevent XSS attacks
function escapeHtml(text) {
    if (!text) return '';
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, char => map[char]);
}

// Fetch data when the page loads
window.addEventListener('DOMContentLoaded', fetchUserData);
