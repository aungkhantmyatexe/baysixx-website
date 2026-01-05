/* --- CONFIG & STATE --- */
const cartKey = 'baysixx_cart';
let cart = JSON.parse(localStorage.getItem(cartKey)) || [];
const cartDisplay = document.getElementById('cart-count');
const mobileMenu = document.querySelector('.mobile-menu');

/* --- INIT --- */
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    
    // Check page
    if (window.location.href.includes('cart.html')) loadCartPage();
    if (window.location.href.includes('checkout.html')) loadCheckoutPage();
});

/* --- TOAST NOTIFICATION --- */
function showToast(message) {
    // Create toast element if not exists
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        document.body.appendChild(toast);
    }
    toast.innerText = message;
    toast.className = "show";
    setTimeout(() => { toast.className = toast.className.replace("show", ""); }, 3000);
}

/* --- ACTIONS --- */
function addToCart(productName, price) {
    cart.push({ name: productName, price: price });
    localStorage.setItem(cartKey, JSON.stringify(cart));
    updateCartCount();
    
    // Animate Icon
    const icon = document.querySelector('.cart-icon');
    if(icon) {
        icon.style.color = 'var(--accent-color)';
        setTimeout(() => icon.style.color = '', 300);
    }
    
    showToast(`${productName} ADDED TO STASH`);
}

function updateCartCount() {
    if (cartDisplay) cartDisplay.innerText = cart.length;
}

function clearCart() {
    if(confirm("Are you sure you want to empty your bag?")) {
        localStorage.removeItem(cartKey);
        cart = [];
        updateCartCount();
        window.location.reload();
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem(cartKey, JSON.stringify(cart));
    updateCartCount();
    loadCartPage();
}

/* --- PAGE RENDERING --- */
function loadCartPage() {
    const container = document.getElementById('cart-items-container');
    const totalEl = document.getElementById('cart-total');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = '<div style="text-align:center; padding: 60px 0; color:#666; font-size:1.2rem;">Your bag is empty.<br><br><a href="shop.html" class="btn secondary-btn">Start Shopping</a></div>';
        totalEl.innerText = "0 MMK";
        // Hide checkout button if empty
        document.querySelector('.cart-summary').style.display = 'none';
        return;
    } else {
        document.querySelector('.cart-summary').style.display = 'block';
    }

    container.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        container.innerHTML += `
            <div class="cart-item">
                <div style="display:flex; flex-direction:column; gap:5px;">
                    <h4 style="margin:0; font-size:1.1rem; text-transform:uppercase;">${item.name}</h4>
                    <span style="color:var(--accent-color); font-size:0.9rem;">${item.price.toLocaleString()} MMK</span>
                </div>
                <button onclick="removeFromCart(${index})" style="background:none; border:none; color:#666; text-decoration:underline; font-size:0.8rem;">REMOVE</button>
            </div>
        `;
    });

    totalEl.innerText = total.toLocaleString() + " MMK";
}

function loadCheckoutPage() {
    const totalEl = document.getElementById('checkout-total');
    if (!totalEl) return;
    
    if (cart.length === 0) {
        window.location.href = 'shop.html'; // Redirect if trying to checkout empty
    }

    let total = 0;
    cart.forEach(item => total += item.price);
    totalEl.innerText = total.toLocaleString() + " MMK";
}

/* --- MOBILE MENU --- */
function toggleMobileMenu() {
    if(mobileMenu) mobileMenu.classList.toggle('active');
}
window.toggleMobileMenu = toggleMobileMenu;