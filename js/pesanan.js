/* ==================================================
   WID'S FASHION
   PENGELOLAAN HALAMAN PESANAN
   ================================================== */


/* ==================================================
   1. KONFIGURASI
   ================================================== */

const ORDER_CART_KEY = "widsCart";
const ORDER_STORAGE_KEY = "widsOrders";


/* ==================================================
   2. MENGAMBIL ELEMEN HTML
   ================================================== */

const orderForm = document.getElementById("order-form");
const orderSummary = document.getElementById("order-summary");
const orderTotal = document.getElementById("order-total");

const checkoutSection = document.getElementById("checkout-section");
const checkoutEmpty = document.getElementById("checkout-empty");
const orderSuccess = document.getElementById("order-success");

const successOrderId = document.getElementById("success-order-id");
const successOrderTotal = document.getElementById("success-order-total");


/* ==================================================
   3. FUNGSI MENGAMANKAN TEKS HTML
   ================================================== */

function escapeOrderHTML(value) {

    return String(value).replace(/[&<>"']/g, function(character) {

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
   4. FUNGSI MENGAMBIL DATA KERANJANG
   ================================================== */

function getOrderCart() {

    try {

        const cart = JSON.parse(
            localStorage.getItem(ORDER_CART_KEY)
        );

        return Array.isArray(cart) ? cart : [];

    } catch (error) {

        console.error("Gagal membaca keranjang:", error);

        return [];

    }

}


/* ==================================================
   5. FUNGSI MENGHITUNG TOTAL PESANAN
   ================================================== */

function calculateOrderTotal(cart) {

    return cart.reduce(function(total, item) {

        const price = Number(item.price) || 0;
        const quantity = Number(item.quantity) || 0;

        return total + (price * quantity);

    }, 0);

}


/* ==================================================
   6. FUNGSI MENAMPILKAN RINGKASAN PESANAN
   ================================================== */

function renderOrderSummary() {

    if (
    !orderSummary ||
    !orderTotal ||
    !checkoutSection ||
    !checkoutEmpty
    ) return;

    const cart = getOrderCart();

    if (cart.length === 0) {

        checkoutSection.hidden = true;
        checkoutEmpty.hidden = false;

        return;

    }

    checkoutSection.hidden = false;
    checkoutEmpty.hidden = true;

    orderSummary.innerHTML = cart.map(function(item) {

        const name = escapeOrderHTML(item.name);
        const size = escapeOrderHTML(item.size);

        const price = Number(item.price) || 0;
        const quantity = Number(item.quantity) || 0;

        const subtotal = price * quantity;

        return `
            <div class="order-summary-item">

                <div class="order-item-info">

                    <h3>${name}</h3>

                    <p>
                        Ukuran: ${size}
                    </p>

                    <p>
                        Jumlah: ${quantity}
                    </p>

                </div>

                <strong>
                    ${formatRupiah(subtotal)}
                </strong>

            </div>
        `;

    }).join("");

    const total = calculateOrderTotal(cart);

    orderTotal.textContent = formatRupiah(total);

}


/* ==================================================
   7. FUNGSI MEMBUAT NOMOR PESANAN
   ================================================== */

function generateOrderId() {

    const date = new Date();

    const dateCode = [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0")
    ].join("");

    const randomCode = Math.floor(
        1000 + Math.random() * 9000
    );

    return `WID-${dateCode}-${randomCode}`;

}


/* ==================================================
   8. FUNGSI MENYIMPAN PESANAN
   ================================================== */

function saveOrder(order) {

    try {

        const savedOrders = JSON.parse(
            localStorage.getItem(ORDER_STORAGE_KEY)
        );

        const orders = Array.isArray(savedOrders)
            ? savedOrders
            : [];

        orders.push(order);

        localStorage.setItem(
            ORDER_STORAGE_KEY,
            JSON.stringify(orders)
        );

        return true;

    } catch (error) {

        console.error("Gagal menyimpan pesanan:", error);

        return false;

    }

}


/* ==================================================
   9. FUNGSI VALIDASI STOK
   ================================================== */

function validateOrderStock(cart) {

    for (const item of cart) {

        const product = getProductById(
            Number(item.productId)
        );

        if (!product) {

            return "Salah satu produk tidak ditemukan.";

        }

        const stock = Number(
            product.stock?.[item.size] || 0
        );

        const quantity = Number(item.quantity);

        if (
            !Number.isInteger(quantity) ||
            quantity < 1 ||
            quantity > stock
        ) {

            return `Stok ${product.name} ukuran ${item.size} tidak mencukupi.`;

        }

    }

    return null;

}


/* ==================================================
   10. FUNGSI MENAMPILKAN KONFIRMASI PESANAN
   ================================================== */

function showOrderSuccess(order) {

    checkoutSection.hidden = true;
    checkoutEmpty.hidden = true;
    orderSuccess.hidden = false;

    successOrderId.textContent = order.orderId;

    successOrderTotal.textContent = formatRupiah(
        order.total
    );

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* ==================================================
   11. EVENT LISTENER FORM PESANAN
   ================================================== */

if (orderForm) {

    orderForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const cart = getOrderCart();

        if (cart.length === 0) {

            alert("Keranjang Anda masih kosong.");

            renderOrderSummary();

            return;

        }

        const stockError = validateOrderStock(cart);

        if (stockError) {

            alert(stockError);

            return;

        }


        /* Mengambil data pelanggan */

        const customer = {

            name: document.getElementById(
                "customer-name"
            ).value.trim(),

            phone: document.getElementById(
                "customer-phone"
            ).value.trim(),

            email: document.getElementById(
                "customer-email"
            ).value.trim(),

            address: document.getElementById(
                "customer-address"
            ).value.trim(),

            paymentMethod: document.getElementById(
                "payment-method"
            ).value

        };
        /* Validasi formulir HTML */

        if (!orderForm.checkValidity()) {

        orderForm.reportValidity();

        return;

        }

        

        if (
    customer.name.length < 3 ||
    !/^[0-9]{10,15}$/.test(customer.phone) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email) ||
    customer.address.length < 10 ||
    !customer.paymentMethod
    ) {

    alert("Mohon periksa kembali data pelanggan Anda.");

    return;
    }
        /* Membuat data pesanan */

        const order = {

            orderId: generateOrderId(),

            customer: customer,

            items: cart.map(function(item) {

                return { ...item };

            }),

            total: calculateOrderTotal(cart),

            status: "Menunggu Konfirmasi",

            orderDate: new Date().toISOString()

        };


        /* Menyimpan pesanan */

        const isSaved = saveOrder(order);

        if (!isSaved) {

            alert(
                "Pesanan gagal disimpan. Silakan coba kembali."
            );

            return;

        }


        /* Mengosongkan keranjang */

        localStorage.removeItem(ORDER_CART_KEY);

        window.dispatchEvent(
            new Event("cartUpdated")
        );


        /* Menampilkan konfirmasi */

        showOrderSuccess(order);

    });

}


/* ==================================================
   12. MENJALANKAN HALAMAN PESANAN
   ================================================== */

document.addEventListener("DOMContentLoaded", function() {

    renderOrderSummary();

});
