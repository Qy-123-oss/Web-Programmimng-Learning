document.addEventListener('DOMContentLoaded', () => {
    loadCart();
});

const products = [
    { id: 1, name: 'Product 1', price: 10.00 },
    { id: 2, name: 'Product 2', price: 20.00 },
    { id: 3, name: 'Product 3', price: 15.00 }
];

function addToCart(productId) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const product = products.find(p => p.id === productId);

    if (product) {
        cart.push(product);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart(cart);
    }
}

function loadCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    renderCart(cart);
}

function renderCart(cart) {
    const cartItems = document.getElementById('cartItems');
    const totalPrice = document.getElementById('totalPrice');
    cartItems.innerHTML = '';

    let total = 0;
    cart.forEach(item => {
        total += item.price;

        const listItem = document.createElement('li');
        listItem.textContent = `${item.name} - $${item.price.toFixed(2)}`;
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'X';
        deleteButton.onclick = () => removeItemFromCart(item.id);

        listItem.appendChild(deleteButton);
        cartItems.appendChild(listItem);
    });

    totalPrice.textContent = total.toFixed(2);
}

function removeItemFromCart(itemId) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const updatedCart = cart.filter(item => item.id !== itemId);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    renderCart(updatedCart);
}
