
/* ==================================================
   WID'S FASHION
   PENGELOLAAN HALAMAN PRODUK
   ================================================== */


/* ==================================================
   1. KONFIGURASI
   ================================================== */


const CART_STORAGE_KEY = "widsCart";

// Membaca kategori dari URL halaman
const urlParams = new URLSearchParams(window.location.search);
const categoryFromURL = (urlParams.get("kategori") || "").toLowerCase();

// Daftar kategori yang diperbolehkan
const validCategories = ["semua", "pria", "wanita", "aksesoris"];

// Menentukan kategori awal
let selectedCategory = validCategories.includes(categoryFromURL)
    ? categoryFromURL
    : "semua";

let currentProducts = [...products];



/* ==================================================
   2. MENGAMBIL ELEMEN HTML
   ================================================== */

const productGrid = document.getElementById("product-grid");
const productSearch = document.getElementById("product-search");
const sortFilter = document.getElementById("sort-filter");
const productCount = document.getElementById("product-count");
const emptyState = document.getElementById("empty-state");


/* ==================================================
   3. FUNGSI MENGAMANKAN TEKS HTML
   ================================================== */

function escapeHTML(text) {

    return String(text).replace(/[&<>"']/g, function(character) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];

    });

}


/* ==================================================
   4. FUNGSI MEMBUAT PILIHAN UKURAN
   ================================================== */

function createSizeOptions(product) {

    return product.sizes.map(function(size) {

        const stock = product.stock[size] || 0;

        return `
            <option value="${escapeHTML(size)}" ${stock <= 0 ? "disabled" : ""}>
                ${escapeHTML(size)} ${stock <= 0 ? "(Habis)" : ""}
            </option>
        `;

    }).join("");

}


/* ==================================================
   5. FUNGSI MENAMPILKAN KARTU PRODUK
   ================================================== */

function renderProducts(productList) {

    if (!productGrid) return;

    productGrid.innerHTML = "";

    if (productCount) {
        productCount.textContent = productList.length;
    }

    if (productList.length === 0) {

        if (emptyState) {
            emptyState.hidden = false;
        }

        return;

    }

    if (emptyState) {
        emptyState.hidden = true;
    }

    productGrid.innerHTML = productList.map(function(product) {

        const firstAvailableSize = product.sizes.find(function(size) {
            return product.stock[size] > 0;
        });

        const availableStock = firstAvailableSize
            ? product.stock[firstAvailableSize]
            : 0;

        return `
            <article class="product-card">

                <div class="product-image">
                    <img
                        src="${escapeHTML(product.image)}"
                        alt="${escapeHTML(product.name)}"
                        loading="lazy"
                        onerror="this.onerror=null; this.src='assets/images/logo-wids-fashion.webp';"
                    >

                    <span class="product-badge">
                        ${escapeHTML(product.badge)}
                    </span>
                </div>

                <div class="product-info">

                    <span class="product-category">
                        ${escapeHTML(product.category)}
                    </span>

                    <h3 class="product-name">
                        ${escapeHTML(product.name)}
                    </h3>

                    <p class="product-description">
                        ${escapeHTML(product.description)}
                    </p>

                    <div class="product-price">
                        ${formatRupiah(product.price)}
                    </div>

                    <div class="product-option">

                        <label for="size-${product.id}">
                            Pilih Ukuran
                        </label>

                        <select
                            id="size-${product.id}"
                            class="product-size"
                            data-product-id="${product.id}"
                            ${availableStock <= 0 ? "disabled" : ""}
                        >
                            ${createSizeOptions(product)}
                        </select>

                    </div>

                    <div class="product-stock" id="stock-${product.id}">
                        Stok tersedia: ${availableStock}
                    </div>

                    <div class="product-option">

                        <label for="quantity-${product.id}">
                            Jumlah
                        </label>

                        <input
                            type="number"
                            id="quantity-${product.id}"
                            class="product-quantity"
                            min="1"
                            max="${availableStock}"
                            value="1"
                            ${availableStock <= 0 ? "disabled" : ""}
                        >

                    </div>

                    <button
                        type="button"
                        class="add-to-cart-btn"
                        data-action="add-to-cart"
                        data-product-id="${product.id}"
                        ${availableStock <= 0 ? "disabled" : ""}
                    >
                        ${availableStock <= 0 ? "Stok Habis" : "Tambah ke Keranjang"}
                    </button>

                </div>

            </article>
        `;

    }).join("");

}


/* ==================================================
   6. FUNGSI FILTER DAN PENCARIAN PRODUK
   ================================================== */

function filterProducts() {

    let filteredProducts = getProductsByCategory(selectedCategory);

    const keyword = productSearch
        ? productSearch.value.toLowerCase().trim()
        : "";

    if (keyword !== "") {

        filteredProducts = filteredProducts.filter(function(product) {

            return (
                product.name.toLowerCase().includes(keyword) ||
                product.description.toLowerCase().includes(keyword) ||
                product.category.toLowerCase().includes(keyword)
            );

        });

    }

    const sortType = sortFilter ? sortFilter.value : "default";

    const sortMapping = {
        "price-low": "termurah",
        "price-high": "termahal",
        "name": "nama",
        "newest": "terbaru"
    };

    filteredProducts = sortProducts(
        filteredProducts,
        sortMapping[sortType] || sortType
    );

    currentProducts = filteredProducts;

    renderProducts(currentProducts);

}


/* ==================================================
   7. FUNGSI MEMPERBARUI STOK BERDASARKAN UKURAN
   ================================================== */

function updateProductStock(productId, selectedSize) {

    const product = getProductById(productId);

    if (!product) return;

    const stock = product.stock[selectedSize] || 0;

    const stockElement = document.getElementById(
        `stock-${productId}`
    );

    const quantityInput = document.getElementById(
        `quantity-${productId}`
    );

    const addButton = productGrid.querySelector(
        `[data-product-id="${productId}"][data-action="add-to-cart"]`
    );

    if (stockElement) {
        stockElement.textContent = `Stok tersedia: ${stock}`;
    }

    if (quantityInput) {

        quantityInput.max = stock;
        quantityInput.value = stock > 0 ? 1 : 0;
        quantityInput.disabled = stock <= 0;

    }

    if (addButton) {

        addButton.disabled = stock <= 0;
        addButton.textContent = stock <= 0
            ? "Stok Habis"
            : "Tambah ke Keranjang";

    }

}


/* ==================================================
   8. FUNGSI MENGAMBIL DATA KERANJANG
   ================================================== */

function getCartData() {

    try {

        const cart = JSON.parse(
            localStorage.getItem(CART_STORAGE_KEY)
        );

        return Array.isArray(cart) ? cart : [];

    } catch (error) {

        console.error("Gagal membaca keranjang:", error);

        return [];

    }

}


/* ==================================================
   9. FUNGSI MENAMPILKAN NOTIFIKASI
   ================================================== */

function showProductMessage(message) {

    let notification = document.getElementById("product-notification");

    if (!notification) {

        notification = document.createElement("div");

        notification.id = "product-notification";
        notification.className = "product-notification";

        notification.setAttribute("role", "status");
        notification.setAttribute("aria-live", "polite");

        document.body.appendChild(notification);

    }

    notification.textContent = message;
    notification.classList.add("show");

    clearTimeout(notification.hideTimer);

    notification.hideTimer = setTimeout(function() {

        notification.classList.remove("show");

    }, 2500);

}


/* ==================================================
   10. FUNGSI TAMBAH PRODUK KE KERANJANG
   ================================================== */

function addToCart(productId) {

    const product = getProductById(productId);

    if (!product) {

        showProductMessage("Produk tidak ditemukan.");

        return;

    }

    const sizeInput = document.getElementById(
        `size-${productId}`
    );

    const quantityInput = document.getElementById(
        `quantity-${productId}`
    );

    if (!sizeInput || !quantityInput) return;

    const selectedSize = sizeInput.value;
    const quantity = Number(quantityInput.value);

    const stock = product.stock[selectedSize] || 0;

    if (!selectedSize || stock <= 0) {

        showProductMessage("Ukuran yang dipilih sedang habis.");

        return;

    }

    if (!Number.isInteger(quantity) || quantity < 1) {

        showProductMessage("Masukkan jumlah pembelian yang benar.");

        return;

    }

    const cart = getCartData();

    const existingItem = cart.find(function(item) {

        return (
            Number(item.productId) === product.id &&
            item.size === selectedSize
        );

    });

    const currentQuantity = existingItem
        ? Number(existingItem.quantity)
        : 0;

    if (currentQuantity + quantity > stock) {

        showProductMessage(
            `Stok tidak mencukupi. Maksimal ${stock} produk.`
        );

        return;

    }

    if (existingItem) {

        existingItem.quantity += quantity;

    } else {

        cart.push({

            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            size: selectedSize,
            quantity: quantity

        });

    }

    localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cart)
    );

    window.dispatchEvent(new Event("cartUpdated"));

    showProductMessage(
        `${product.name} berhasil ditambahkan ke keranjang.`
    );

    quantityInput.value = 1;

}


/* ==================================================
   11. EVENT LISTENER FILTER KATEGORI
   ================================================== */

document.querySelectorAll("[data-category]").forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory = this.dataset.category;

        document.querySelectorAll("[data-category]").forEach(function(item) {

            item.classList.remove("active");

        });

        this.classList.add("active");

        filterProducts();

    });

});


/* ==================================================
   12. EVENT LISTENER PENCARIAN
   ================================================== */

if (productSearch) {

    productSearch.addEventListener("input", function() {

        filterProducts();

    });

}


/* ==================================================
   13. EVENT LISTENER PENGURUTAN
   ================================================== */

if (sortFilter) {

    sortFilter.addEventListener("change", function() {

        filterProducts();

    });

}


/* ==================================================
   14. EVENT LISTENER PILIHAN UKURAN
   ================================================== */

if (productGrid) {

    productGrid.addEventListener("change", function(event) {

        if (event.target.classList.contains("product-size")) {

            const productId = Number(
                event.target.dataset.productId
            );

            updateProductStock(
                productId,
                event.target.value
            );

        }

    });


    /* ==================================================
       15. EVENT LISTENER TOMBOL TAMBAH KERANJANG
       ================================================== */

    productGrid.addEventListener("click", function(event) {

        const button = event.target.closest(
            '[data-action="add-to-cart"]'
        );

        if (!button || button.disabled) return;

        const productId = Number(button.dataset.productId);

        addToCart(productId);

    });

}


/* ==================================================
   16. MENJALANKAN KATALOG PRODUK
   ================================================== */


document.addEventListener("DOMContentLoaded", function() {

    // Mengaktifkan tombol kategori sesuai parameter URL
    const categoryButtons = document.querySelectorAll("[data-category]");

    categoryButtons.forEach(function(button) {

        button.classList.toggle(
            "active",
            button.dataset.category === selectedCategory
        );

    });

    // Menampilkan produk berdasarkan kategori yang dipilih
    filterProducts();

});

