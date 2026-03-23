const cart = JSON.parse(localStorage.getItem('cart')) || {};
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const cartItemsContainer = document.getElementById('cart-items');
const totalElement = document.getElementById('total');

// Clear any old cart data with $ signs
localStorage.removeItem('cart');

function formatCurrency(amount) {
    return amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, (match) => match + ',');
}

function updateCart() {
    cartItemsContainer.innerHTML = '';
    let total = 0;
    for (const [name, item] of Object.entries(cart)) {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <span>${name}</span>
            <div class="quantity">
                <button onclick="changeQuantity('${name}', -1)">-</button>
                <input type="number" value="${item.quantity}" onchange="setQuantity('${name}', this.value)">
                <button onclick="changeQuantity('${name}', 1)">+</button>
            </div>
            <span>KSH ` + formatCurrency(itemTotal) + `</span>
        `;
        cartItemsContainer.appendChild(cartItem);
    }
    totalElement.textContent = formatCurrency(total);
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(name, price) {
    if (cart[name]) {
        cart[name].quantity++;
    } else {
        cart[name] = { price: parseFloat(price), quantity: 1 };
    }
    updateCart();
}

function changeQuantity(name, delta) {
    if (cart[name]) {
        cart[name].quantity += delta;
        if (cart[name].quantity <= 0) {
            delete cart[name];
        }
    }
    updateCart();
}

function setQuantity(name, quantity) {
    quantity = parseInt(quantity);
    if (quantity > 0) {
        cart[name].quantity = quantity;
    } else {
        delete cart[name];
    }
    updateCart();
}

addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        const product = button.closest('.product');
        const name = product.dataset.name;
        const price = product.dataset.price;
        addToCart(name, price);
    });
});

document.querySelector('.checkout').addEventListener('click', () => {
    alert('Checkout functionality would be implemented here. Total: KSH ' + formatCurrency(parseFloat(totalElement.textContent.replace(/,/g, ''))));
});

updateCart();