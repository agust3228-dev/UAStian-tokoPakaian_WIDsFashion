
/* ==================================================
   WID'S FASHION
   AUTHENTICATION SYSTEM
   Pengelolaan Login dan Registrasi
   ================================================== */


/* ==================================================
   1. KONFIGURASI LOCAL STORAGE
   ================================================== */

const AUTH_USERS_KEY = "widsUsers";
const AUTH_SESSION_KEY = "widsCurrentUser";


/* ==================================================
   2. MENGAMBIL DATA PENGGUNA
   ================================================== */

function getUsers() {
    try {
        return JSON.parse(localStorage.getItem(AUTH_USERS_KEY)) || [];
    } catch (error) {
        console.error("Gagal membaca data pengguna:", error);
        return [];
    }
}


/* ==================================================
   3. MENYIMPAN DATA PENGGUNA
   ================================================== */

function saveUsers(users) {
    localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
}


/* ==================================================
   4. MENGAMBIL DATA SESI LOGIN
   ================================================== */

function getCurrentUser() {
    try {
        const savedUser =
            localStorage.getItem(AUTH_SESSION_KEY) ||
            sessionStorage.getItem(AUTH_SESSION_KEY);

        return savedUser ? JSON.parse(savedUser) : null;

    } catch (error) {
        console.error("Gagal membaca sesi pengguna:", error);
        return null;
    }
}


/* ==================================================
   5. MENYIMPAN SESI LOGIN
   ================================================== */

function saveSession(user, remember = false) {

    const sessionUser = {
        name: user.name,
        email: user.email,
        provider: user.provider || "email",
        loginAt: new Date().toISOString()
    };

    // Bersihkan sesi sebelumnya
    localStorage.removeItem(AUTH_SESSION_KEY);
    sessionStorage.removeItem(AUTH_SESSION_KEY);

    const storage = remember ? localStorage : sessionStorage;

    storage.setItem(
        AUTH_SESSION_KEY,
        JSON.stringify(sessionUser)
    );

    return sessionUser;
}


/* ==================================================
   6. REGISTRASI PENGGUNA
   ================================================== */

function registerUser(name, email, password) {

    name = name.trim();
    email = email.trim().toLowerCase();

    const users = getUsers();

    // Periksa apakah email sudah digunakan
    const existingUser = users.find(
        user => user.email === email
    );

    if (existingUser) {
        return {
            success: false,
            message: "Email sudah terdaftar. Silakan gunakan email lain."
        };
    }

    // Membuat data pengguna baru
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password,
        provider: "email",
        createdAt: new Date().toISOString()
    };

    users.push(newUser);

    saveUsers(users);

    return {
        success: true,
        message: "Registrasi berhasil! Silakan masuk menggunakan akun Anda."
    };
}


/* ==================================================
   7. LOGIN MENGGUNAKAN EMAIL
   ================================================== */

function loginUser(email, password, remember = false) {

    email = email.trim().toLowerCase();

    const users = getUsers();

    const user = users.find(
        item =>
            item.email === email &&
            item.password === password
    );

    if (!user) {
        return {
            success: false,
            message: "Email atau kata sandi yang Anda masukkan salah."
        };
    }

    saveSession(user, remember);

    return {
        success: true,
        message: "Login berhasil. Selamat datang di WID'S FASHION!",
        user: getCurrentUser()
    };
}


/* ==================================================
   8. GOOGLE LOGIN SIMULASI
   ================================================== */

function loginWithGoogleDemo() {

    const demoUser = {
        id: "google-demo-001",
        name: "Pengguna Google Demo",
        email: "google-demo@widsfashion.test",
        provider: "google-demo"
    };

    saveSession(demoUser, true);

    return {
        success: true,
        message: "Google Login simulasi berhasil. Selamat datang!",
        user: getCurrentUser()
    };
}


/* ==================================================
   9. LOGOUT
   ================================================== */

function logoutUser() {

    localStorage.removeItem(AUTH_SESSION_KEY);
    sessionStorage.removeItem(AUTH_SESSION_KEY);

    return {
        success: true,
        message: "Anda berhasil keluar dari akun WID'S FASHION."
    };
}


/* ==================================================
   10. MEMERIKSA STATUS LOGIN
   ================================================== */

function isLoggedIn() {
    return getCurrentUser() !== null;
}
