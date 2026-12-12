
/* ==================================================
   WID'S FASHION
   LOGIN JAVASCRIPT
   Pengelolaan Form Login
   ================================================== */


/* ==================================================
   1. MENGAMBIL ELEMEN HTML
   ================================================== */

const loginForm = document.getElementById("login-form");
const loginEmail = document.getElementById("login-email");
const loginPassword = document.getElementById("login-password");
const rememberMe = document.getElementById("remember-me");
const googleLoginBtn = document.getElementById("google-login-btn");


/* ==================================================
   2. FUNGSI NOTIFIKASI
   ================================================== */

function showLoginMessage(message, type = "error") {

    let notification = document.getElementById("auth-notification");

    if (!notification) {
        notification = document.createElement("div");
        notification.id = "auth-notification";
        notification.className = "auth-notification";

        const authCard = document.querySelector(".auth-card");

        if (authCard) {
            authCard.prepend(notification);
        }
    }

    notification.textContent = message;
    notification.className = `auth-notification ${type}`;

}


/* ==================================================
   3. PROSES LOGIN EMAIL
   ================================================== */

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = loginEmail.value.trim();
        const password = loginPassword.value;
        const remember = rememberMe.checked;

        // Validasi input
        if (!email || !password) {
            showLoginMessage(
                "Silakan lengkapi email dan kata sandi."
            );
            return;
        }

        // Proses login melalui auth.js
        const result = loginUser(email, password, remember);

        if (!result.success) {
            showLoginMessage(result.message, "error");
            return;
        }

        showLoginMessage(result.message, "success");

        // Arahkan ke halaman utama
        setTimeout(function () {
            window.location.href = "index.html";
        }, 1000);

    });

}


/* ==================================================
   4. GOOGLE LOGIN SIMULASI
   ================================================== */

if (googleLoginBtn) {

    googleLoginBtn.addEventListener("click", function () {

        const confirmation = confirm(
            "Anda akan masuk menggunakan akun Google simulasi WID'S FASHION. Lanjutkan?"
        );

        if (!confirmation) {
            return;
        }

        const result = loginWithGoogleDemo();

        if (result.success) {

            showLoginMessage(result.message, "success");

            setTimeout(function () {
                window.location.href = "index.html";
            }, 1000);

        } else {

            showLoginMessage(result.message, "error");

        }

    });

}


/* ==================================================
   5. CEK STATUS LOGIN
   ================================================== */

document.addEventListener("DOMContentLoaded", function () {

    if (isLoggedIn()) {

        const currentUser = getCurrentUser();

        showLoginMessage(
            `Anda sudah login sebagai ${currentUser.name}.`,
            "success"
        );

    }

});
