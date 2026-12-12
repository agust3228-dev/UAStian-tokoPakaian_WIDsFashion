
/* =========================================================
   WID'S FASHION
   SISTEM KERANJANG BELANJA
   ========================================================= */

const CART_KEY = "widsCart";


// =========================================================
// 1. MENGAMBIL DATA KERANJANG
// =========================================================

function getCart() {

    try {
        const cart = JSON.parse(localStorage.getItem(CART_KEY));

        return Array.isArray(cart) ? cart : [];

    } catch (error) {

        console.error("Gagal membaca keranjang:", error);

        return [];

    }

}


// =========================================================
// 2. MENYIMPAN DATA KERANJANG
// =========================================================

function saveCart(cart) {

    localStorage.setItem(CART_KEY, JSON.stringify(cart));

    window.dispatchEvent(new Event("cartUpdated"));

}


// =========================================================
// 3. FORMAT TEKS UNTUK HTML
// =========================================================

function escapeCartHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, function(char) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[char];

    });

}


// =========================================================
// 4. MENGAMBIL STOK PRODUK
// =========================================================

function getCartProductStock(item) {

    if (typeof getProductById !== "function") {
        return 99;
    }

    const product = getProductById(item.productId);

    if (!product) {
        return 99;
    }

    return Number(product.stock?.[item.size]) || 0;

}


// =========================================================
// 5. MENAMPILKAN KERANJANG
// =========================================================

function renderCart() {

    const cart = getCart();

    const cartLayout = document.querySelector(".cart-layout");
    const cartItems = document.getElementById("cart-items");
    const cartEmpty = document.getElementById("cart-empty");

    const summaryQuantity = document.getElementById("summary-quantity");
    const summarySubtotal = document.getElementById("summary-subtotal");
    const summaryTotal = document.getElementById("summary-total");

    const checkoutButton = document.getElementById("checkout-btn");
    const clearButton = document.getElementById("clear-cart");

    if (!cartItems) return;

    // Menghitung jumlah dan subtotal
    const totalQuantity = cart.reduce(function(total, item) {
        return total + Number(item.quantity);
    }, 0);

    const subtotal = cart.reduce(function(total, item) {
        return total + (Number(item.price) * Number(item.quantity));
    }, 0);


    // Memperbarui ringkasan
    summaryQuantity.textContent = totalQuantity;

    summarySubtotal.textContent = formatRupiah(subtotal);

    summaryTotal.textContent = formatRupiah(subtotal);


    // Kondisi keranjang kosong
    if (cart.length === 0) {

        cartLayout.hidden = true;

        cartItems.innerHTML = "";

        cartEmpty.hidden = false;

        cartItems.hidden = true;

        checkoutButton.disabled = true;

        clearButton.disabled = true;

        return;

    }


    // Kondisi keranjang berisi produk
    cartEmpty.hidden = true;

    cartLayout.hidden = false;
    
    cartItems.hidden = false;

    checkoutButton.disabled = false;

    clearButton.disabled = false;


    // Menampilkan setiap produk
    cartItems.innerHTML = cart.map(function(item, index) {

        const maxStock = getCartProductStock(item);

        return `

            <article class="cart-item" data-index="${index}">

                <div class="cart-item-image">

                    <img
                        src="${escapeCartHTML(item.image)}"
                        alt="${escapeCartHTML(item.name)}"
                        onerror="this.onerror=null;this.src='assets/images/logo-wids-fashion.webp';">

                </div>


                <div class="cart-item-details">

                    <span class="cart-item-category">
                        WID'S FASHION
                    </span>

                    <h3>
                        ${escapeCartHTML(item.name)}
                    </h3>

                    <p class="cart-item-size">
                        Ukuran: ${escapeCartHTML(item.size)}
                    </p>

                    <strong class="cart-item-price">
                        ${formatRupiah(Number(item.price))}
                    </strong>


                    <div class="cart-item-actions">

                        <div class="quantity-control">

                            <button
                                type="button"
                                class="quantity-btn decrease-quantity"
                                data-index="${index}"
                                aria-label="Kurangi jumlah">
                                −
                            </button>

                            <input
                                type="number"
                                class="cart-quantity"
                                data-index="${index}"
                                value="${Number(item.quantity)}"
                                min="1"
                                max="${maxStock}"
                                aria-label="Jumlah produk">

                            <button
                                type="button"
                                class="quantity-btn increase-quantity"
                                data-index="${index}"
                                aria-label="Tambah jumlah">
                                +
                            </button>

                        </div>

                        <button
                            type="button"
                            class="remove-cart-item"
                            data-index="${index}">
                            Hapus
                        </button>

                    </div>

                </div>

            </article>

        `;

    }).join("");

}


// =========================================================
// 6. MENGUBAH JUMLAH PRODUK
// =========================================================

function updateCartQuantity(index, newQuantity) {

    const cart = getCart();

    if (!cart[index]) return;

    const maxStock = getCartProductStock(cart[index]);

    const quantity = Number(newQuantity);

    if (!Number.isInteger(quantity) || quantity < 1) {
        renderCart();
        return;
    }

    if (quantity > maxStock) {

        alert("Jumlah produk melebihi stok yang tersedia.");

        renderCart();
        return;

    }

    cart[index].quantity = quantity;

    saveCart(cart);

    renderCart();

}


// =========================================================
// 7. EVENT TOMBOL KERANJANG
// =========================================================

const cartItemsContainer = document.getElementById("cart-items");

if (cartItemsContainer) {

    cartItemsContainer.addEventListener("click", function(event) {

        const button = event.target.closest("button");

        if (!button) return;

        const index = Number(button.dataset.index);

        const cart = getCart();

        if (!cart[index]) return;


        // Mengurangi jumlah
        if (button.classList.contains("decrease-quantity")) {

            updateCartQuantity(
                index,
                Number(cart[index].quantity) - 1
            );

        }


        // Menambah jumlah
        else if (button.classList.contains("increase-quantity")) {

            updateCartQuantity(
                index,
                Number(cart[index].quantity) + 1
            );

        }


        // Menghapus produk
        else if (button.classList.contains("remove-cart-item")) {

            const confirmation = confirm(
                "Apakah Anda yakin ingin menghapus produk ini?"
            );

            if (confirmation) {

                cart.splice(index, 1);

                saveCart(cart);

                renderCart();

            }

        }

    });


    // Mengubah jumlah melalui input
    cartItemsContainer.addEventListener("change", function(event) {

        if (event.target.classList.contains("cart-quantity")) {

            const index = Number(event.target.dataset.index);

            updateCartQuantity(
                index,
                Number(event.target.value)
            );

        }

    });

}


// =========================================================
// 8. MENGOSONGKAN KERANJANG
// =========================================================

const clearCartButton = document.getElementById("clear-cart");

if (clearCartButton) {

    clearCartButton.addEventListener("click", function() {

        const cart = getCart();

        if (cart.length === 0) return;

        const confirmation = confirm(
            "Apakah Anda yakin ingin mengosongkan seluruh keranjang?"
        );

        if (confirmation) {

            saveCart([]);

            renderCart();

        }

    });

}


// =========================================================
// 9. MELANJUTKAN KE PEMESANAN
// =========================================================

const checkoutButton = document.getElementById("checkout-btn");

if (checkoutButton) {

    checkoutButton.addEventListener("click", function() {

        const cart = getCart();

        if (cart.length === 0) {

            alert("Keranjang belanja Anda masih kosong.");

            return;

        }

        window.location.href = "pesanan.html";

    });

}


// =========================================================
// 10. MEMPERBARUI TAMPILAN
// =========================================================

window.addEventListener("cartUpdated", renderCart);


// =========================================================
// 11. MENJALANKAN KERANJANG SAAT HALAMAN DIBUKA
// =========================================================

document.addEventListener("DOMContentLoaded", function() {

    renderCart();

});
