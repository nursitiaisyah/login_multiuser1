document.getElementById('loginForm').addEventListener('submit', function(e) {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    if (!username || !password) {
        alert('Semua field harus diisi!');
        e.preventDefault();
    }
});

document.getElementById('registerForm').addEventListener('submit', function(e) {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    if (!username || password.length < 6) {
        alert('Username wajib, password minimal 6 karakter!');
        e.preventDefault();
    }
});