
/* =========================================================
   WID'S FASHION
   MAIN JAVASCRIPT
   Fungsi Umum Website
   ========================================================= */


// =========================================================
// 1. KONFIGURASI LOCAL STORAGE
// =========================================================

const MAIN_CART_KEY = "widsCart";


// =========================================================
// 2. MENGAMBIL DATA KERANJANG
// =========================================================

function getMainCart() {

    try {

        const cart = JSON.parse(
            localStorage.getItem(MAIN_CART_KEY)
        );

        return Array.isArray(cart) ? cart : [];

    } catch (error) {

        console.error("Gagal membaca data keranjang:", error);

        return [];

    }

}


// =========================================================
// 3. MEMPERBARUI ANGKA KERANJANG
// =========================================================

function updateCartCount() {

    const cart = getMainCart();

    // Menghitung seluruh jumlah barang
    const totalItems = cart.reduce(function(total, item) {

        return total + (Number(item.quantity) || 0);

    }, 0);


    // Mengambil seluruh elemen indikator keranjang
    const cartCountElements = document.querySelectorAll("#cart-count");


    // Memperbarui angka pada navigasi
    cartCountElements.forEach(function(element) {

        element.textContent = totalItems;

    });

}


// =========================================================
// 4. MENDENGARKAN PERUBAHAN DATA KERANJANG
// =========================================================

// Perubahan LocalStorage dari tab atau halaman lain
window.addEventListener("storage", function(event) {

    if (event.key === MAIN_CART_KEY) {

        updateCartCount();

    }

});


// Perubahan keranjang dari halaman yang sama
window.addEventListener("cartUpdated", function() {

    updateCartCount();

});


// =========================================================
// 5. MENJALANKAN FUNGSI SAAT HALAMAN DIBUKA
// =========================================================

document.addEventListener("DOMContentLoaded", function() {

    updateCartCount();

});


// =========================================================
// 6. FUNGSI NOTIFIKASI UMUM
// =========================================================

function showMainNotification(message) {

    let notification = document.querySelector(
        ".product-notification"
    );

    if (!notification) {

        notification = document.createElement("div");

        notification.className = "product-notification";

        notification.setAttribute("role", "status");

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
   7. LIGHT & DARK MODE
   ================================================== */

const THEME_STORAGE_KEY = "widsTheme";

function applyTheme(theme) {

    document.documentElement.setAttribute(
        "data-theme",
        theme
    );

    const themeIcon = document.getElementById("theme-icon");
    const themeButton = document.getElementById("theme-toggle");

    if (themeIcon) {
        themeIcon.textContent =
            theme === "dark" ? "☀️" : "🌙";
    }

    if (themeButton) {
        themeButton.setAttribute(
            "aria-label",
            theme === "dark"
                ? "Aktifkan Light Mode"
                : "Aktifkan Dark Mode"
        );

        themeButton.setAttribute(
            "title",
            theme === "dark"
                ? "Aktifkan Light Mode"
                : "Aktifkan Dark Mode"
        );
    }

    localStorage.setItem(THEME_STORAGE_KEY, theme);
}


// Mengambil tema yang tersimpan

const savedTheme =
    localStorage.getItem(THEME_STORAGE_KEY) || "dark";

applyTheme(savedTheme);


// Event tombol pergantian tema

document.addEventListener("DOMContentLoaded", function() {

    const themeButton = document.getElementById("theme-toggle");

    if (themeButton) {

        themeButton.addEventListener("click", function() {

            const currentTheme =
                document.documentElement.getAttribute("data-theme");

            const newTheme =
                currentTheme === "dark" ? "light" : "dark";

            applyTheme(newTheme);

        });

    }

});

/* =========================================
   HERO IMAGE SLIDER
   Berganti otomatis setiap 2 detik
   ========================================= */

document.addEventListener("DOMContentLoaded", function() {

    const slides = document.querySelectorAll(".hero-slide");

    if (slides.length <= 1) return;

    let currentSlide = 0;

    setInterval(function() {

        // Sembunyikan foto saat ini
        slides[currentSlide].classList.remove("active");

        // Pindah ke foto berikutnya
        currentSlide = (currentSlide + 1) % slides.length;

        // Tampilkan foto berikutnya
        slides[currentSlide].classList.add("active");

    }, 2000);

});


/* ==================================================
   9. FITUR NEWSLETTER MENGGUNAKAN JQUERY
   ================================================== */

if (window.jQuery) {

    $(document).ready(function() {

        $("#newsletter-form").on("submit", function(event) {

            event.preventDefault();

            const email = $("#newsletter-email").val().trim();

            // Validasi email kosong
            if (email === "") {

                alert("Silakan masukkan alamat email Anda.");

                return;

            }

            // Validasi format email
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                alert("Masukkan alamat email dengan format yang benar.");

                return;

            }

            alert(
                "Terima kasih! Email " +
                email +
                " berhasil divalidasi."
            );

            // Mengosongkan input menggunakan jQuery
            $("#newsletter-email").val("");

        });

    });

}