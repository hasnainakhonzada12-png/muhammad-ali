
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// CLOSE MOBILE MENU WHEN LINK IS CLICKED
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// SHOPPING CART
let cart = [];

const cartButton = document.getElementById("cartButton");
const cartModal = document.getElementById("cartModal");
const closeCart = document.getElementById("closeCart");

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

// ADD PRODUCTS TO CART
document.querySelectorAll(".add-btn").forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingProduct = cart.find(item => item.name === name);

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

        button.innerHTML = "✓";

        setTimeout(() => {
            button.innerHTML = "+";
        }, 800);

    });

});

// UPDATE CART
function updateCart() {

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    cartCount.textContent = totalQuantity;

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty. Add some coffee! ☕</p>";
    }

    cart.forEach((item, index) => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        const div = document.createElement("div");

        div.className = "cart-item";

        const name = document.createElement("span");
        name.textContent = `${item.name} × ${item.quantity}`;

        const price = document.createElement("strong");
        price.textContent = "$" + itemTotal.toFixed(2);

        const remove = document.createElement("button");
        remove.className = "remove-item";
        remove.textContent = "Remove";

        remove.addEventListener("click", () => {
            removeItem(index);
        });

        div.append(name, price, remove);
        cartItems.appendChild(div);

    });

    cartTotal.textContent = total.toFixed(2);

}

// REMOVE PRODUCT
function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}

// OPEN CART
cartButton.addEventListener("click", () => {
    cartModal.classList.add("active");
});

// CLOSE CART
closeCart.addEventListener("click", () => {
    cartModal.classList.remove("active");
});

// CLOSE CART WHEN CLICKING OUTSIDE
cartModal.addEventListener("click", (event) => {

    if (event.target === cartModal) {
        cartModal.classList.remove("active");
    }

});

// CHECKOUT
document.getElementById("checkoutBtn").addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Your cart is empty! Please add some coffee first. ☕");
        return;
    }

    alert(
        "Thank you for choosing Lavender Café! 💜\n\n" +
        "Your order total is $" + cartTotal.textContent +
        "\n\nThis is a demo checkout. No real order has been placed."
    );

    cart = [];
    updateCart();

    cartModal.classList.remove("active");

});

// CONTACT FORM
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    alert("Thank you for contacting Lavender Café! 💜");

    contactForm.reset();

});

// INITIAL CART
updateCart();
