/* ==================================================
   WID'S FASHION
   PENGELOLAAN RIWAYAT PESANAN
   ================================================== */


/* ==================================================
   1. KONFIGURASI
   ================================================== */

const HISTORY_STORAGE_KEY = "widsOrders";


/* ==================================================
   2. MENGAMBIL ELEMEN HTML
   ================================================== */

const historyList = document.getElementById(
    "order-history-list"
);

const historyEmpty = document.getElementById(
    "history-empty"
);

const historyCount = document.getElementById(
    "history-count"
);


/* ==================================================
   3. FUNGSI MENGAMANKAN TEKS HTML
   ================================================== */

function escapeHistoryHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, function(character) {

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
   4. FUNGSI MENGAMBIL RIWAYAT PESANAN
   ================================================== */

function getOrderHistory() {

    try {

        const savedOrders = JSON.parse(
            localStorage.getItem(HISTORY_STORAGE_KEY)
        );

        return Array.isArray(savedOrders)
            ? savedOrders
            : [];

    } catch (error) {

        console.error(
            "Gagal membaca riwayat pesanan:",
            error
        );

        return [];

    }

}


/* ==================================================
   5. FUNGSI FORMAT TANGGAL
   ================================================== */

function formatOrderDate(dateValue) {

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
        return "Tanggal tidak tersedia";
    }

    return date.toLocaleString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });

}


/* ==================================================
   6. FUNGSI MENAMPILKAN ITEM PESANAN
   ================================================== */

function renderHistoryItems(items) {

    if (!Array.isArray(items)) {
        return "<p>Detail produk tidak tersedia.</p>";
    }

    return items.map(function(item) {

        const name = escapeHistoryHTML(item.name);
        const size = escapeHistoryHTML(item.size);

        const price = Number(item.price) || 0;
        const quantity = Number(item.quantity) || 0;

        const subtotal = price * quantity;

        return `
            <div class="history-product">

                <div class="history-product-info">

                    <h4>${name}</h4>

                    <p>Ukuran: ${size}</p>

                    <p>Jumlah: ${quantity} item</p>

                </div>

                <strong>
                    ${formatRupiah(subtotal)}
                </strong>

            </div>
        `;

    }).join("");

}


/* ==================================================
   7. FUNGSI MENAMPILKAN RIWAYAT PESANAN
   ================================================== */

function renderOrderHistory() {

    if (!historyList || !historyEmpty || !historyCount) {
        return;
    }

    const orders = getOrderHistory();

    /* Mengurutkan pesanan terbaru di bagian atas */

    orders.sort(function(a, b) {

        return new Date(b.orderDate) - new Date(a.orderDate);

    });

    historyCount.textContent = `${orders.length} Pesanan`;


    /* Jika belum ada transaksi */

    if (orders.length === 0) {

        historyList.innerHTML = "";

        historyList.hidden = true;
        historyEmpty.hidden = false;

        return;

    }


    historyList.hidden = false;
    historyEmpty.hidden = true;


    /* Menampilkan seluruh transaksi */

    historyList.innerHTML = orders.map(function(order) {

        const orderId = escapeHistoryHTML(order.orderId);

        const customer = order.customer || {};

        const customerName = escapeHistoryHTML(customer.name);
        const customerPhone = escapeHistoryHTML(customer.phone);
        const customerEmail = escapeHistoryHTML(customer.email);
        const customerAddress = escapeHistoryHTML(customer.address);

        const paymentMethod = escapeHistoryHTML(
            customer.paymentMethod
        );

        const status = escapeHistoryHTML(
            order.status || "Menunggu Konfirmasi"
        );

        const orderDate = formatOrderDate(order.orderDate);

        const total = Number(order.total) || 0;

        return `
            <article class="history-card">

                <div class="history-card-header">

                    <div>
                        <span class="history-small-label">
                            NOMOR PESANAN
                        </span>

                        <h3>${orderId}</h3>
                    </div>

                    <span class="history-status">
                        ${status}
                    </span>

                </div>


                <div class="history-card-date">
                    <span>Tanggal Pesanan</span>
                    <strong>${orderDate}</strong>
                </div>


                <div class="history-divider"></div>


                <div class="history-customer">

                    <h4>Informasi Pelanggan</h4>

                    <p><strong>Nama:</strong> ${customerName}</p>

                    <p><strong>Nomor HP:</strong> ${customerPhone}</p>

                    <p><strong>Email:</strong> ${customerEmail}</p>

                    <p><strong>Alamat:</strong> ${customerAddress}</p>

                    <p><strong>Pembayaran:</strong> ${paymentMethod}</p>

                </div>


                <div class="history-divider"></div>


                <div class="history-products">

                    <h4>Detail Produk</h4>

                    ${renderHistoryItems(order.items)}

                </div>


                <div class="history-card-total">

                    <span>Total Pembayaran</span>

                    <strong>${formatRupiah(total)}</strong>

                </div>

            </article>
        `;

    }).join("");

}


/* ==================================================
   8. MENJALANKAN HALAMAN RIWAYAT PESANAN
   ================================================== */

document.addEventListener("DOMContentLoaded", function() {

    renderOrderHistory();

});