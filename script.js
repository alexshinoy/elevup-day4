document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const themeBtn = document.getElementById('themeToggle');
    const toast = document.getElementById('toast');

    // 1. Theme Logic (Persistent Dark/Light Mode)
    const savedTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', savedTheme);
    if(themeBtn) themeBtn.innerHTML = savedTheme === 'light' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';

    if(themeBtn) {
        themeBtn.addEventListener('click', () => {
            const currentTheme = body.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            body.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            themeBtn.innerHTML = newTheme === 'light' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
        });
    }

    // 2. Password Visibility Toggle
    document.querySelectorAll('.toggle-password').forEach(icon => {
        icon.addEventListener('click', function() {
            const input = this.previousElementSibling;
            const isPass = input.type === 'password';
            input.type = isPass ? 'text' : 'password';
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
    });

    // 3. Password Strength Logic (Only on Signup page)
    const passInput = document.querySelector('#signupForm #password');
    const strengthBar = document.querySelector('.strength-bar');
    if (passInput && strengthBar) {
        passInput.addEventListener('input', () => {
            const val = passInput.value;
            let strength = 0;
            if (val.length >= 8) strength += 25;
            if (val.match(/[A-Z]/)) strength += 25;
            if (val.match(/[0-9]/)) strength += 25;
            if (val.match(/[^A-Za-z0-9]/)) strength += 25;

            strengthBar.style.width = strength + '%';
            if (strength <= 25) strengthBar.style.backgroundColor = '#ef4444';
            else if (strength <= 50) strengthBar.style.backgroundColor = '#f59e0b';
            else if (strength <= 75) strengthBar.style.backgroundColor = '#3b82f6';
            else strengthBar.style.backgroundColor = '#10b981';
        });
    }

    // 4. Form Submission Logic
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    // --- LOGIN: Redirects to Dashboard ---
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = loginForm.querySelector('.btn-primary');
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Authenticating...';
            btn.style.pointerEvents = 'none';

            setTimeout(() => {
                showToast("Login Successful! Moving to Dashboard...");
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
            }, 1000);
        });
    }

    // --- SIGNUP: Redirects to Login ---
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = signupForm.querySelector('.btn-primary');
            
            // Password confirmation check
            const cp = document.getElementById('confirmPassword');
            if(cp && passInput.value !== cp.value) {
                showToast("Passwords do not match!");
                return;
            }

            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
            btn.style.pointerEvents = 'none';

            setTimeout(() => {
                showToast("Account Created! Please login to continue.");
                setTimeout(() => {
                    window.location.href = 'login.html'; // Or index.html depending on your setup
                }, 2000);
            }, 1000);
        });
    }

    // 5. Social Login Simulation (Always goes to Dashboard)
    document.querySelectorAll('.social-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const provider = btn.innerText.trim();
            showToast(`Connecting to ${provider}...`);
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        });
    });

    // Helper: Show Professional Toast
    function showToast(msg) {
        if(!toast) return; // Safely exit if toast div isn't on the page (like in dashboard.html)
        toast.innerText = msg;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    }
});