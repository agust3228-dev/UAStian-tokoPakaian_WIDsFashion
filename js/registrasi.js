
/* ==================================================
   WID'S FASHION
   REGISTRASI JAVASCRIPT
   Pengelolaan Pendaftaran Akun
   ================================================== */


/* ==================================================
   1. MENGAMBIL ELEMEN HTML
   ================================================== */

const registerForm = document.getElementById("register-form");

const registerName = document.getElementById("register-name");

const registerEmail = document.getElementById("register-email");

const registerPassword = document.getElementById("register-password");

const registerConfirmPassword = document.getElementById(
    "register-confirm-password"
);

const registerAgreement = document.getElementById("register-agreement");


/* ==================================================
   2. FUNGSI NOTIFIKASI
   ================================================== */

function showRegisterMessage(message, type = "error") {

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
   3. VALIDASI FORM REGISTRASI
   ================================================== */

function validateRegisterForm(name, email, password, confirmPassword) {

    // Validasi nama
    if (name.trim().length < 3) {

        return {
            valid: false,
            message: "Nama lengkap minimal 3 karakter."
        };

    }

    // Validasi email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        return {
            valid: false,
            message: "Format alamat email tidak valid."
        };

    }

    // Validasi kata sandi
    if (password.length < 8) {

        return {
            valid: false,
            message: "Kata sandi minimal harus 8 karakter."
        };

    }

    // Validasi konfirmasi kata sandi
    if (password !== confirmPassword) {

        return {
            valid: false,
            message: "Konfirmasi kata sandi tidak sesuai."
        };

    }

    return {
        valid: true,
        message: "Data registrasi valid."
    };

}


/* ==================================================
   4. PROSES PENDAFTARAN
   ================================================== */

if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Mengambil nilai input
        const name = registerName.value.trim();

        const email = registerEmail.value.trim().toLowerCase();

        const password = registerPassword.value;

        const confirmPassword = registerConfirmPassword.value;


        // Validasi persetujuan
        if (!registerAgreement.checked) {

            showRegisterMessage(
                "Silakan setujui ketentuan penggunaan terlebih dahulu."
            );

            return;

        }


        // Menjalankan validasi formulir
        const validation = validateRegisterForm(
            name,
            email,
            password,
            confirmPassword
        );

        if (!validation.valid) {

            showRegisterMessage(validation.message, "error");

            return;

        }


        // Menyimpan akun melalui auth.js
        const result = registerUser(
            name,
            email,
            password
        );


        // Memeriksa hasil registrasi
        if (!result.success) {

            showRegisterMessage(result.message, "error");

            return;

        }


        // Registrasi berhasil
        showRegisterMessage(result.message, "success");

        // Mengosongkan formulir
        registerForm.reset();

        // Mengarahkan ke halaman login
        setTimeout(function () {

            window.location.href = "login.html";

        }, 1500);

    });

}
