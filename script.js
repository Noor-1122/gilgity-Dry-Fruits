/**
 * Gilgit Dry Fruits - JavaScript
 */

let cart = [];

function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('active');
    document.getElementById('overlay').classList.toggle('active');
    updateCartDisplay();
}

function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }
    
    updateCartCount();
    showToast();
    saveCart();
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    } else {
        cartItems.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    <small>Rs. ${item.price} x ${item.quantity}</small>
                </div>
                <div>
                    <span>Rs. ${item.price * item.quantity}</span>
                    <button onclick="removeItem(${index})" style="background:none;border:none;color:red;cursor:pointer;margin-left:10px;">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cartTotal').textContent = 'Rs. ' + total;
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCartCount();
    updateCartDisplay();
    saveCart();
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Thank you for your order!\n\nTotal: Rs. ${total}\n\nPlease contact us on WhatsApp: +92 355 1234567 to complete your order.`);
    
    cart = [];
    updateCartCount();
    updateCartDisplay();
    toggleCart();
    saveCart();
}

function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('active');
    setTimeout(() => {
        toast.classList.remove('active');
    }, 2000);
}

function sendMessage(e) {
    e.preventDefault();
    alert('Thank you for your message! We will contact you soon.');
    e.target.reset();
}

function saveCart() {
    localStorage.setItem('gilgitCart', JSON.stringify(cart));
}

function loadCart() {
    const saved = localStorage.getItem('gilgitCart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCartCount();
    }
}

document.addEventListener('DOMContentLoaded', loadCart);

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});