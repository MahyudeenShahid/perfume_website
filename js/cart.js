/**
 * Elixir de Luxe - Cart Functionality
 * Handles adding, removing, and updating items in LocalStorage.
 */

const Cart = {
    key: 'elixir_cart',

    // Get cart from storage
    get() {
        return JSON.parse(localStorage.getItem(this.key)) || [];
    },

    // Save cart to storage
    save(cart) {
        localStorage.setItem(this.key, JSON.stringify(cart));
        this.updateBadge();
    },

    // Add item to cart
    add(product) {
        let cart = this.get();
        let existing = cart.find(item => item.id === product.id);

        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ ...product, qty: 1 });
        }

        this.save(cart);
        alert(`${product.name} added to your bag.`);
        this.updateBadge();
    },

    // Remove item
    remove(id) {
        let cart = this.get();
        cart = cart.filter(item => item.id !== id);
        this.save(cart);
        this.renderCart(); // Re-render if on cart page
    },

    // Update quantity
    updateQty(id, qty) {
        let cart = this.get();
        let item = cart.find(item => item.id === id);
        if (item && qty > 0) {
            item.qty = parseInt(qty);
            this.save(cart);
            this.renderCart();
        }
    },

    // Update Navbar Badge
    updateBadge() {
        const cart = this.get();
        const count = cart.reduce((sum, item) => sum + item.qty, 0);
        document.querySelectorAll('.badge.bg-danger').forEach(el => {
            el.innerText = count;
        });
    },

    // Render Cart Page
    renderCart() {
        const container = document.getElementById('cartItems');
        const summary = document.getElementById('cartSummary');

        if (!container) return; // Not on cart page

        const cart = this.get();

        if (cart.length === 0) {
            container.innerHTML = `<tr><td colspan="5" class="text-center py-5 text-muted">Your bag is empty.</td></tr>`;
            if (summary) {
                document.querySelectorAll('.cart-total').forEach(el => el.innerText = '$0.00');
            }
            return;
        }

        let html = '';
        let total = 0;

        cart.forEach(item => {
            let itemTotal = item.price * item.qty;
            total += itemTotal;
            html += `
                <tr>
                    <td class="border-bottom border-secondary">
                        <div class="d-flex align-items-center">
                            <img src="${item.image}" class="img-fluid rounded me-3" style="width: 60px;">
                            <div>
                                <h6 class="mb-0 text-white">${item.name}</h6>
                                <small class="text-muted">${item.category}</small>
                            </div>
                        </div>
                    </td>
                    <td class="border-bottom border-secondary">$${item.price}</td>
                    <td class="border-bottom border-secondary">
                        <input type="number" class="form-control bg-transparent text-white border-secondary text-center qty-input" 
                               value="${item.qty}" min="1" onchange="Cart.updateQty(${item.id}, this.value)" style="width: 70px;">
                    </td>
                    <td class="border-bottom border-secondary">$${itemTotal}</td>
                    <td class="border-bottom border-secondary text-end">
                        <button class="btn btn-link text-danger" onclick="Cart.remove(${item.id})"><i class="fas fa-trash"></i></button>
                    </td>
                </tr>
            `;
        });

        container.innerHTML = html;
        if (summary) {
            document.querySelectorAll('.cart-total').forEach(el => el.innerText = '$' + total);
        }
    },

    // Initialize
    init() {
        this.updateBadge();
        this.renderCart();
    }
};

// Start on load
document.addEventListener('DOMContentLoaded', () => {
    Cart.init();
});
