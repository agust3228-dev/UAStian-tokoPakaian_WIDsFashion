
/* ==================================================
   WID'S FASHION
   AUTHENTICATION UI
   Status Akun dan Logout
   ================================================== */


/* ==================================================
   1. MENGAMBIL ELEMEN NAVBAR
   ================================================== */

const authNavArea = document.getElementById("auth-nav-area");


/* ==================================================
   2. MENAMPILKAN STATUS AKUN
   ================================================== */

function renderAuthNavigation() {

    if (!authNavArea) return;

    const currentUser = getCurrentUser();

    // Jika belum login
    if (!currentUser) {

        authNavArea.innerHTML = `
            <a href="login.html" class="auth-nav-login">
                Masuk
            </a>

            <a href="registrasi.html" class="auth-nav-register">
                Daftar
            </a>
        `;

        return;
    }

    // Jika sudah login
    authNavArea.innerHTML = `
        <div class="auth-user-info">
            <span class="auth-user-name">
                Halo, ${escapeAuthHTML(currentUser.name)}
            </span>

            <button
                type="button"
                id="logout-btn"
                class="auth-logout-btn"
            >
                Keluar
            </button>
        </div>
    `;
}


/* ==================================================
   3. MENGAMANKAN TEKS PENGGUNA
   ================================================== */

function escapeAuthHTML(value) {

    return String(value).replace(/[&<>"']/g, function (character) {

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
   4. PROSES LOGOUT
   ================================================== */

if (authNavArea) {

    authNavArea.addEventListener("click", function (event) {

        const logoutButton = event.target.closest("#logout-btn");

        if (!logoutButton) return;

        const confirmation = confirm(
            "Apakah Anda yakin ingin keluar dari akun WID'S FASHION?"
        );

        if (!confirmation) return;

        // Menghapus sesi pengguna
        logoutUser();

        // Memperbarui tampilan navbar
        renderAuthNavigation();

        // Kembali ke halaman Beranda
        window.location.href = "index.html";

    });

}


/* ==================================================
   5. MENJALANKAN TAMPILAN NAVBAR
   ================================================== */

document.addEventListener("DOMContentLoaded", function () {

    renderAuthNavigation();

});
