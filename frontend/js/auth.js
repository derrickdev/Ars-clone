/**
 * Auth Module - ARS Evaluation Platform
 * Gestion de l'authentification
 */

// Configuration des comptes de démonstration (BÉNIN)
const DEMO_ACCOUNTS = {
    admin: {
        email: 'admin@ars.bj',
        password: 'admin123',
        role: 'ADMIN',
        firstname: 'Alassane',
        lastname: 'Kora',
        healthcarefacility_id: null
    },
    gestionnaire: {
        email: 'gestionnaire@ars.bj',
        password: 'gest123',
        role: 'GESTIONNAIRE',
        firstname: 'Adjara',
        lastname: 'Sogbossi',
        healthcarefacility_id: null
    },
    investigateur: {
        email: 'investigateur@ars.bj',
        password: 'inv123',
        role: 'INVESTIGATEUR',
        firstname: 'Fortuné',
        lastname: 'Agbo',
        healthcarefacility_id: 1
    },
    coordinateur: {
        email: 'coordinateur@ars.bj',
        password: 'coord123',
        role: 'COORDINATEUR',
        firstname: 'Ramatou',
        lastname: 'Gbadji',
        healthcarefacility_id: null
    }
};

// Menu de navigation par rôle
const MENU_ITEMS = {
    ADMIN: [
        { section: 'Principal', items: [
            { id: 'dashboard', label: 'Tableau de bord', icon: 'dashboard', href: 'dashboard.html' },
            { id: 'missions', label: 'Missions', icon: 'calendar', href: 'missions.html', badge: '12' },
            { id: 'facilities', label: 'Établissements', icon: 'building', href: 'facilities.html' },
            { id: 'users', label: 'Utilisateurs', icon: 'users', href: 'users.html' }
        ]},
        { section: 'Évaluations', items: [
            { id: 'forms', label: 'Formulaires', icon: 'file-text', href: '#' },
            { id: 'criteria', label: 'Critères', icon: 'checklist', href: '#' }
        ]},
        { section: 'Rapports', items: [
            { id: 'reports', label: 'Rapports', icon: 'bar-chart', href: 'reports.html' },
            { id: 'statistics', label: 'Statistiques', icon: 'pie-chart', href: 'reports.html' }
        ]},
        { section: 'Système', items: [
            { id: 'settings', label: 'Paramètres', icon: 'settings', href: '#' },
            { id: 'audit', label: 'Journal d\'audit', icon: 'file', href: '#' }
        ]}
    ],
    GESTIONNAIRE: [
        { section: 'Principal', items: [
            { id: 'dashboard', label: 'Tableau de bord', icon: 'dashboard', href: 'dashboard.html' },
            { id: 'missions', label: 'Missions', icon: 'calendar', href: 'missions.html', badge: '8' },
            { id: 'facilities', label: 'Établissements', icon: 'building', href: 'facilities.html' },
            { id: 'reports', label: 'Rapports', icon: 'bar-chart', href: 'reports.html' }
        ]}
    ],
    INVESTIGATEUR: [
        { section: 'Mes missions', items: [
            { id: 'dashboard', label: 'Tableau de bord', icon: 'dashboard', href: 'dashboard.html' },
            { id: 'my-missions', label: 'Mes missions', icon: 'calendar', href: 'missions.html', badge: '3' },
            { id: 'evaluations', label: 'Évaluations en cours', icon: 'checklist', href: '#' }
        ]},
        { section: 'Historique', items: [
            { id: 'history', label: 'Historique', icon: 'clock', href: '#' },
            { id: 'profile', label: 'Mon profil', icon: 'user', href: 'profile.html' }
        ]}
    ],
    COORDINATEUR: [
        { section: 'Ma zone', items: [
            { id: 'dashboard', label: 'Tableau de bord', icon: 'dashboard', href: 'dashboard.html' },
            { id: 'zone-missions', label: 'Missions de la zone', icon: 'calendar', href: 'missions.html' },
            { id: 'facilities', label: 'Établissements', icon: 'building', href: 'facilities.html' }
        ]},
        { section: 'Rapports', items: [
            { id: 'reports', label: 'Rapports zone', icon: 'bar-chart', href: 'reports.html' }
        ]}
    ]
};

// Icons SVG
const ICONS = {
    dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M5 21V7l8-4 8 4v14M8 21v-2a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>',
    'file-text': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>',
    checklist: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>',
    'bar-chart': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20V10M18 20V4M6 20v-4"/></svg>',
    'pie-chart': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.21 15.89A10 10 0 118 2.83"/><path d="M22 12A10 10 0 0012 2v10z"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 1v6m0 6v6m9-9h-6m-6 0H3m15.364 6.364l-4.243-4.243M9.879 9.879L5.636 5.636m12.728 12.728l-4.243-4.243M9.879 14.121l-4.243 4.243"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>'
};

// Éléments DOM
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const passwordToggle = document.getElementById('passwordToggle');
const submitBtn = document.getElementById('submitBtn');
const loginError = document.getElementById('loginError');
const errorText = document.getElementById('errorText');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const rememberCheckbox = document.getElementById('remember');
const demoButtons = document.querySelectorAll('.demo-btn');

// Toggle password visibility
passwordToggle.addEventListener('click', () => {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;

    const eyeIcon = passwordToggle.querySelector('.eye-icon');
    const eyeOffIcon = passwordToggle.querySelector('.eye-off-icon');

    if (type === 'text') {
        eyeIcon.style.display = 'none';
        eyeOffIcon.style.display = 'block';
    } else {
        eyeIcon.style.display = 'block';
        eyeOffIcon.style.display = 'none';
    }
});

// Validation email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Show error
function showError(element, message) {
    element.textContent = message;
    element.style.display = 'block';
}

// Hide error
function hideError(element) {
    element.style.display = 'none';
}

// Validate form
function validateForm() {
    let isValid = true;

    // Email validation
    const email = emailInput.value.trim();
    if (!email) {
        showError(emailError, 'L\'email est requis');
        isValid = false;
    } else if (!validateEmail(email)) {
        showError(emailError, 'L\'email n\'est pas valide');
        isValid = false;
    } else {
        hideError(emailError);
    }

    // Password validation
    const password = passwordInput.value;
    if (!password) {
        showError(passwordError, 'Le mot de passe est requis');
        isValid = false;
    } else if (password.length < 6) {
        showError(passwordError, 'Le mot de passe doit contenir au moins 6 caractères');
        isValid = false;
    } else {
        hideError(passwordError);
    }

    return isValid;
}

// Real-time validation
emailInput.addEventListener('blur', () => {
    const email = emailInput.value.trim();
    if (email && !validateEmail(email)) {
        showError(emailError, 'L\'email n\'est pas valide');
    } else {
        hideError(emailError);
    }
});

passwordInput.addEventListener('blur', () => {
    const password = passwordInput.value;
    if (password && password.length < 6) {
        showError(passwordError, 'Le mot de passe doit contenir au moins 6 caractères');
    } else {
        hideError(passwordError);
    }
});

// Demo account buttons
demoButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const email = btn.dataset.email;
        const password = btn.dataset.password;

        emailInput.value = email;
        passwordInput.value = password;
        hideError(emailError);
        hideError(passwordError);
        hideError(loginError);

        // Highlight the selected button
        demoButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

// Form submission
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!validateForm()) {
        return;
    }

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // Show loading state
    submitBtn.disabled = true;
    const btnText = submitBtn.querySelector('span');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    btnText.textContent = 'Connexion...';
    btnLoader.style.display = 'block';

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Check credentials against demo accounts
    let account = null;
    for (const [key, value] of Object.entries(DEMO_ACCOUNTS)) {
        if (value.email === email && value.password === password) {
            account = value;
            break;
        }
    }

    if (account) {
        // Store user session
        const session = {
            user: account,
            menuItems: MENU_ITEMS[account.role],
            loginTime: new Date().toISOString()
        };

        if (rememberCheckbox.checked) {
            localStorage.setItem('ars_session', JSON.stringify(session));
        } else {
            sessionStorage.setItem('ars_session', JSON.stringify(session));
        }

        // Redirect to dashboard
        window.location.href = 'dashboard.html';
    } else {
        // Show error
        errorText.textContent = 'Email ou mot de passe incorrect. Utilisez un compte de démonstration.';
        loginError.style.display = 'block';
    }

    // Reset button state
    submitBtn.disabled = false;
    btnText.textContent = 'Se connecter';
    btnLoader.style.display = 'none';
});

// Check for existing session
function checkSession() {
    const localSession = localStorage.getItem('ars_session');
    const sessionSession = sessionStorage.getItem('ars_session');

    if (localSession || sessionSession) {
        const session = JSON.parse(localSession || sessionSession);

        // Check session age (24 hours max)
        const loginTime = new Date(session.loginTime);
        const now = new Date();
        const hoursSinceLogin = (now - loginTime) / (1000 * 60 * 60);

        if (hoursSinceLogin < 24) {
            // Redirect to dashboard
            window.location.href = 'dashboard.html';
        } else {
            // Clear expired session
            localStorage.removeItem('ars_session');
            sessionStorage.removeItem('ars_session');
        }
    }
}

// Initialize
checkSession();

// Clear errors on input
emailInput.addEventListener('input', () => hideError(emailError));
passwordInput.addEventListener('input', () => hideError(passwordError));
