// --- PULSE WEAR E-Commerce Logic ---

// Initialize Cart from LocalStorage to persist data across pages
let cart = JSON.parse(localStorage.getItem('pulseCart')) || [];

// DOM Elements
const cartCountElement = document.getElementById('cart-count');

// Update UI on load
document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
});

// Function to update the cart counter in the header
function updateCartUI() {
    if (cartCountElement) {
        cartCountElement.innerText = cart.length;
        
        // Add a small animation when item is added
        cartCountElement.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartCountElement.style.transform = 'scale(1)';
        }, 200);
    }
}

// Core Function: Add to Cart
function addToCart(productName, price) {
    const newItem = {
        id: Date.now(), // Generate unique ID
        name: productName,
        price: price,
        quantity: 1
    };
    
    // Push to cart array
    cart.push(newItem);
    
    // Save to LocalStorage so data is not lost on refresh
    localStorage.setItem('pulseCart', JSON.stringify(cart));
    
    // Update the counter
    updateCartUI();
    
    // Visual Feedback (Custom alert logic can be added here)
    alert(`Added to Bag:\n${productName}\nPrice: Rs. ${price}`);
} 
// --- 🔍 Search Overlay Toggle Logic ---
const searchToggle = document.getElementById('search-toggle');
const searchOverlay = document.getElementById('search-overlay');
const closeSearch = document.getElementById('close-search');

if(searchToggle && searchOverlay && closeSearch) {
    searchToggle.addEventListener('click', () => {
        searchOverlay.style.display = 'flex';
        document.getElementById('search-input').focus();
    });
    closeSearch.addEventListener('click', () => {
        searchOverlay.style.display = 'none';
    });
}

// --- 🛒 Sliding Cart Sidebar Toggle Logic ---
const cartToggle = document.getElementById('cart-toggle') || document.querySelector('.cart-icon');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.getElementById('close-cart');

function openCartSidebar(e) {
    if (e) e.preventDefault();
    if (!cartSidebar) return;
    cartSidebar.style.right = '0px';
    renderSidebarCart();
}

if (cartSidebar && closeCart) {
    if (cartToggle) {
        cartToggle.style.cursor = 'pointer';
        cartToggle.addEventListener('click', openCartSidebar);
    }

    document.addEventListener('click', (event) => {
        if (event.target.closest('.cart-icon') && event.target.closest('#cart-sidebar') === null) {
            openCartSidebar(event);
        }
    });

    closeCart.addEventListener('click', () => {
        cartSidebar.style.right = '-400px';
    });
}

// Sidebar එක ඇතුළේ Cart බඩු පෙන්වන Function එක
function renderSidebarCart() {
    const sidebarItemsContainer = document.getElementById('cart-sidebar-items');
    const sidebarTotal = document.getElementById('cart-sidebar-total');
    
    if(!sidebarItemsContainer) return;
    
    if(cart.length === 0) {
        sidebarItemsContainer.innerHTML = '<p style="color: var(--light-grey); text-align: center; margin-top: 50px;">Your bag is empty.</p>';
        if(sidebarTotal) sidebarTotal.innerText = '0';
        return;
    }
    
    let html = '';
    let total = 0;
    
    cart.forEach(item => {
        total += item.price;
        html += `
            <div style="display: flex; gap: 15px; margin-bottom: 15px; background: #1A1A1A; padding: 10px; border: 1px solid #333;">
                <div style="flex: 1;">
                    <h4 style="font-size: 14px; font-weight: 600;">${item.name}</h4>
                    <p style="color: var(--brand-blue); font-size: 14px; font-weight: bold; margin-top: 5px;">Rs. ${item.price}</p>
                </div>
            </div>
        `;
    });
    
    sidebarItemsContainer.innerHTML = html;
    if(sidebarTotal) sidebarTotal.innerText = total.toLocaleString();
}