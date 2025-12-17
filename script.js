document.addEventListener('DOMContentLoaded', () => {
    // Screens
    const loginScreen   = document.getElementById('login-screen');
    const homeScreen    = document.getElementById('home-screen');
    const detailsScreen = document.getElementById('details-screen');
    const profileScreen = document.getElementById('profile-screen');
    const helpScreen    = document.getElementById('help-screen');
    const scanScreen    = document.getElementById('scan-screen');

    // Forms & toggles
    const loginForm     = document.getElementById('login-form');
    const registerForm  = document.getElementById('register-form');
    const registerToggle = document.getElementById('register-toggle');
    const loginToggle    = document.getElementById('login-toggle');

    // Nav & buttons
    const navItems         = document.querySelectorAll('.bottom-nav .nav-item');
    const backToHomeButton = document.getElementById('back-to-home');
    const genericBackButtons = document.querySelectorAll('.back-to-home-generic');
    const logoutButton     = document.getElementById('logout-btn');

    // Dashboard cards
    const dashboardCards = homeScreen.querySelectorAll('.action-card');

    // Camera elements
    const video = document.getElementById('camera-stream');
    let cameraStream = null;

    function showScreen(targetScreen) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.add('hidden');
        });
        targetScreen.classList.remove('hidden');

        const nav = document.querySelector('.bottom-nav');
        if (targetScreen === loginScreen) {
            nav.style.display = 'none';
        } else {
            nav.style.display = 'flex';
        }
    }

    function showLoginForm() {
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
        loginScreen.querySelector('h2').textContent = 'LOGIN';
    }

    function showRegisterForm() {
        loginForm.classList.add('hidden');
        registerForm.classList.remove('hidden');
        loginScreen.querySelector('h2').textContent = 'REGISTER';
    }

    async function startCamera() {
        try {
            const constraints = {
                video: { facingMode: "environment" },
                audio: false
            };
            cameraStream = await navigator.mediaDevices.getUserMedia(constraints); // opens camera[web:56]
            video.srcObject = cameraStream;
        } catch (err) {
            console.error('Error accessing camera:', err);
            alert('Unable to access camera. Please check permission settings.');
        }
    }

    function stopCamera() {
        if (cameraStream) {
            cameraStream.getTracks().forEach(track => track.stop());
            cameraStream = null;
        }
    }

    // Initial
    showScreen(loginScreen);
    showLoginForm();

    // Toggle login/register
    registerToggle.addEventListener('click', (e) => {
        e.preventDefault();
        showRegisterForm();
    });

    loginToggle.addEventListener('click', (e) => {
        e.preventDefault();
        showLoginForm();
    });

    // Login simulated
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        console.log('Login successful. Navigating to Home...');
        showScreen(homeScreen);
        navItems.forEach(item => item.classList.remove('active'));
        document.querySelector('.bottom-nav a[href="#home"]').classList.add('active');
    });

    // Register simulated
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        console.log('Registration successful. Returning to Login.');
        showLoginForm();
        alert('Registration Successful! Please log in with your new account.');
    });

    // Dashboard quick actions
    dashboardCards.forEach(card => {
        card.addEventListener('click', () => {
            const text = card.querySelector('p').textContent;

            if (text.includes('Scan New Certificate')) {
                document.querySelector('.bottom-nav a[href="#scan"]').click();
            } else if (text.includes('Upload From Device')) {
                document.querySelector('.bottom-nav a[href="#upload"]').click();
            } else if (text.includes('Recent Verifications')) {
                stopCamera();
                showScreen(detailsScreen);
                navItems.forEach(i => i.classList.remove('active'));
                document.querySelector('.bottom-nav a[href="#home"]').classList.add('active');
            } else if (text.includes('Help & Support')) {
                stopCamera();
                showScreen(helpScreen);
                navItems.forEach(i => i.classList.remove('active'));
            }
        });
    });

    // Back from details to home
    backToHomeButton.addEventListener('click', () => {
        stopCamera();
        showScreen(homeScreen);
        navItems.forEach(item => item.classList.remove('active'));
        document.querySelector('.bottom-nav a[href="#home"]').classList.add('active');
    });

    // Generic back buttons (profile, help, scan)
    genericBackButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            stopCamera();
            showScreen(homeScreen);
            navItems.forEach(item => item.classList.remove('active'));
            document.querySelector('.bottom-nav a[href="#home"]').classList.add('active');
        });
    });

    // Bottom navigation behavior
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            const target = item.getAttribute('href');
            if (target === '#home') {
                stopCamera();
                showScreen(homeScreen);
            } else if (target === '#scan') {
                showScreen(scanScreen);
                startCamera();
            } else if (target === '#upload') {
                stopCamera();
                alert('Upload feature will be implemented later.');
            } else if (target === '#profile') {
                stopCamera();
                showScreen(profileScreen);
            }
        });
    });

    // Log out button in profile
    if (logoutButton) {
        logoutButton.addEventListener('click', () => {
            stopCamera();
            showScreen(loginScreen);
            showLoginForm();
        });
    }
});
