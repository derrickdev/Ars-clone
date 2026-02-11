/**
 * Navigation Module - ARS Evaluation Platform
 * Gestion de la navigation et sidebar
 */

// Icons SVG pour la navigation
const NAV_ICONS = {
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
    logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/></svg>',
    'chevron-left': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>',
    'chevron-right': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>'
};

// État de l'application
let sidebarCollapsed = false;
let currentPage = '';

// Initialisation de la navigation
function initNavigation() {
    const session = getSession();

    if (!session) {
        // Pas de session, rediriger vers login
        if (!window.location.pathname.endsWith('login.html') &&
            !window.location.pathname.endsWith('index.html')) {
            window.location.href = 'login.html';
        }
        return;
    }

    const user = session.user;
    const menuItems = session.menuItems || [];

    // Créer le sidebar
    createSidebar(user, menuItems);

    // Créer le header
    createHeader(user);

    // Définir la page active
    setActivePage();

    // Initialiser les événements
    initNavigationEvents();
}

// Récupérer la session
function getSession() {
    const localSession = localStorage.getItem('ars_session');
    const sessionSession = sessionStorage.getItem('ars_session');
    const sessionData = localSession || sessionSession;

    if (!sessionData) return null;

    const session = JSON.parse(sessionData);

    // Vérifier l'âge de la session
    const loginTime = new Date(session.loginTime);
    const now = new Date();
    const hoursSinceLogin = (now - loginTime) / (1000 * 60 * 60);

    if (hoursSinceLogin >= 24) {
        logout();
        return null;
    }

    return session;
}

// Créer le sidebar
function createSidebar(user, menuItems) {
    const sidebar = document.createElement('aside');
    sidebar.className = 'sidebar';
    sidebar.id = 'sidebar';

    // Header du sidebar
    const sidebarHeader = `
        <div class="sidebar-header">
            <div class="sidebar-brand">
                <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
                    <rect width="48" height="48" rx="8" fill="white"/>
                    <rect x="8" y="8" width="32" height="32" rx="6" fill="#0055a4"/>
                    <path d="M24 16L32 22V28C32 31.3137 29.3137 34 26 34H22C18.6863 34 16 31.3137 16 28V22L24 16Z" stroke="white" stroke-width="1.5" fill="none"/>
                    <path d="M24 24V29" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
                <span>ARS Eval</span>
            </div>
            <button class="sidebar-toggle" id="sidebarToggle" aria-label="Toggle sidebar">
                ${NAV_ICONS['chevron-left']}
            </button>
        </div>
    `;

    // Navigation du sidebar
    let navHTML = '<nav class="sidebar-nav">';

    menuItems.forEach(section => {
        if (section.items && section.items.length > 0) {
            navHTML += `
                <div class="nav-section">
                    <div class="nav-section-title">${section.section}</div>
            `;

            section.items.forEach(item => {
                const icon = NAV_ICONS[item.icon] || '';
                const badge = item.badge ? `<span class="nav-badge">${item.badge}</span>` : '';
                const href = item.href || '#';

                navHTML += `
                    <div class="nav-item">
                        <a class="nav-link" href="${href}" data-page="${item.id}">
                            ${icon}
                            <span>${item.label}</span>
                            ${badge}
                        </a>
                    </div>
                `;
            });

            navHTML += '</div>';
        }
    });

    navHTML += '</nav>';

    // Footer du sidebar avec utilisateur
    const userInitials = getUserInitials(user.firstname, user.lastname);
    const sidebarFooter = `
        <div class="sidebar-footer">
            <div class="user-menu" id="userMenu">
                <div class="user-menu-avatar">${userInitials}</div>
                <div class="user-menu-info">
                    <div class="user-menu-name">${user.firstname} ${user.lastname}</div>
                    <div class="user-menu-role">${formatRole(user.role)}</div>
                </div>
                <button class="user-menu-logout" id="logoutBtn" aria-label="Déconnexion" title="Déconnexion">
                    ${NAV_ICONS.logout}
                </button>
            </div>
        </div>
    `;

    sidebar.innerHTML = sidebarHeader + navHTML + sidebarFooter;

    // Insérer le sidebar avant le contenu
    const contentWrapper = document.querySelector('.content-wrapper');
    if (contentWrapper) {
        contentWrapper.parentElement.insertBefore(sidebar, contentWrapper);
    }
}

// Créer le header principal
function createHeader(user) {
    const header = document.createElement('header');
    header.className = 'main-header';

    header.innerHTML = `
        <div class="main-header-left">
            <button class="header-btn mobile-menu-btn" id="mobileMenuBtn" aria-label="Menu">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M3 12h18M3 6h18M3 18h18"/>
                </svg>
            </button>
            <div class="header-search">
                <svg class="header-search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
                    ${NAV_ICONS.search}
                </svg>
                <input type="text" placeholder="Rechercher..." id="globalSearch">
            </div>
        </div>
        <div class="main-header-right">
            <div class="header-actions">
                <button class="header-btn" id="notificationsBtn" aria-label="Notifications">
                    ${NAV_ICONS.bell}
                    <span class="header-btn-badge count">3</span>
                </button>
                <button class="header-btn" id="helpBtn" aria-label="Aide">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3M12 17h.01"/>
                    </svg>
                </button>
            </div>
        </div>
    `;

    // Insérer dans le content-wrapper
    const contentWrapper = document.querySelector('.content-wrapper');
    if (contentWrapper) {
        contentWrapper.insertBefore(header, contentWrapper.firstChild);
    }
}

// Définir la page active
function setActivePage() {
    const path = window.location.pathname;
    const filename = path.split('/').pop() || 'dashboard.html';
    const pageId = filename.replace('.html', '');

    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageId ||
            (pageId === '' && link.dataset.page === 'dashboard')) {
            link.classList.add('active');
        }
    });

    currentPage = pageId;
}

// Initialiser les événements de navigation
function initNavigationEvents() {
    // Toggle sidebar
    const sidebarToggle = document.getElementById('sidebarToggle');
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', toggleSidebar);
    }

    // Mobile menu
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileSidebar);
    }

    // Logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }

    // Global search
    const searchInput = document.getElementById('globalSearch');
    if (searchInput) {
        searchInput.addEventListener('input', handleGlobalSearch);
    }

    // Notifications
    const notifsBtn = document.getElementById('notificationsBtn');
    if (notifsBtn) {
        notifsBtn.addEventListener('click', showNotifications);
    }

    // Fermer le sidebar mobile en cliquant sur un lien
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 1024) {
                closeMobileSidebar();
            }
        });
    });

    // Fermer sidebar mobile en cliquant en dehors
    document.addEventListener('click', (e) => {
        const sidebar = document.getElementById('sidebar');
        const mobileBtn = document.getElementById('mobileMenuBtn');

        if (window.innerWidth <= 1024 &&
            sidebar &&
            !sidebar.contains(e.target) &&
            !mobileBtn?.contains(e.target)) {
            closeMobileSidebar();
        }
    });
}

// Toggle sidebar (desktop)
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const contentWrapper = document.querySelector('.content-wrapper');
    const header = document.querySelector('.main-header');

    sidebarCollapsed = !sidebarCollapsed;

    if (sidebarCollapsed) {
        sidebar.classList.add('collapsed');
        contentWrapper.classList.add('sidebar-collapsed');
        header.classList.add('sidebar-collapsed');
    } else {
        sidebar.classList.remove('collapsed');
        contentWrapper.classList.remove('sidebar-collapsed');
        header.classList.remove('sidebar-collapsed');
    }

    // Sauvegarder la préférence
    localStorage.setItem('ars_sidebar_collapsed', sidebarCollapsed);
}

// Toggle sidebar mobile
function toggleMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('mobile-open');
}

function closeMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.remove('mobile-open');
}

// Déconnexion
function logout() {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
        localStorage.removeItem('ars_session');
        sessionStorage.removeItem('ars_session');
        localStorage.removeItem('ars_sidebar_collapsed');
        window.location.href = 'login.html';
    }
}

// Recherche globale
function handleGlobalSearch(e) {
    const query = e.target.value.toLowerCase().trim();

    if (query.length < 2) {
        clearSearchResults();
        return;
    }

    // Rechercher dans les données chargées
    const results = searchInData(query);
    displaySearchResults(results, query);
}

function searchInData(query) {
    const results = [];

    // Rechercher dans les missions
    if (window.missionsData) {
        window.missionsData.forEach(mission => {
            if (mission.name.toLowerCase().includes(query) ||
                mission.facility?.name.toLowerCase().includes(query)) {
                results.push({
                    type: 'mission',
                    title: mission.name,
                    subtitle: mission.facility?.name || '',
                    href: `mission-detail.html?id=${mission.id}`,
                    status: mission.status
                });
            }
        });
    }

    // Rechercher dans les établissements
    if (window.facilitiesData) {
        window.facilitiesData.forEach(facility => {
            if (facility.name.toLowerCase().includes(query) ||
                facility.commune?.name.toLowerCase().includes(query)) {
                results.push({
                    type: 'facility',
                    title: facility.name,
                    subtitle: facility.commune?.name || '',
                    href: `facilities.html?search=${facility.id}`,
                    category: facility.category
                });
            }
        });
    }

    return results.slice(0, 5);
}

function displaySearchResults(results, query) {
    let searchDropdown = document.getElementById('searchResults');

    if (!searchDropdown) {
        searchDropdown = document.createElement('div');
        searchDropdown.id = 'searchResults';
        searchDropdown.className = 'dropdown-menu';
        const searchContainer = document.querySelector('.header-search');
        searchContainer.style.position = 'relative';
        searchContainer.appendChild(searchDropdown);
    }

    if (results.length === 0) {
        searchDropdown.innerHTML = `
            <div class="dropdown-item">
                <span style="color: var(--text-muted);">Aucun résultat pour "${query}"</span>
            </div>
        `;
    } else {
        searchDropdown.innerHTML = results.map(result => `
            <a href="${result.href}" class="dropdown-item">
                <div>
                    <div style="font-weight: 500;">${result.title}</div>
                    <div style="font-size: var(--text-xs); color: var(--text-muted);">${result.subtitle}</div>
                </div>
                ${getStatusBadge(result)}
            </a>
        `).join('');
    }

    // Afficher le dropdown
    searchDropdown.parentElement.classList.add('show');
}

function getStatusBadge(result) {
    if (result.status) {
        return `<span class="badge status-${result.status.toLowerCase()}">${result.status}</span>`;
    }
    if (result.category) {
        return `<span class="badge badge-primary">${result.category}</span>`;
    }
    return '';
}

function clearSearchResults() {
    const searchDropdown = document.getElementById('searchResults');
    const searchContainer = document.querySelector('.header-search');

    if (searchDropdown) {
        searchDropdown.remove();
    }
    if (searchContainer) {
        searchContainer.classList.remove('show');
    }
}

// Notifications
function showNotifications() {
    const notifs = [
        { title: 'Nouvelle mission assignée', message: 'Évaluation CHU Nanterre - à démarrer', time: 'Il y a 2h' },
        { title: 'Évaluation complétée', message: 'Clinique Hartmann - Score: 3.2/4', time: 'Il y a 5h' },
        { title: 'Rappel', message: 'Mission "Évaluation QSS 2024" se termine demain', time: 'Hier' }
    ];

    // Créer un modal ou dropdown pour les notifications
    let notifDropdown = document.getElementById('notifDropdown');

    if (!notifDropdown) {
        notifDropdown = document.createElement('div');
        notifDropdown.id = 'notifDropdown';
        notifDropdown.className = 'dropdown-menu';
        notifDropdown.style.width = '320px';
        notifDropdown.style.right = '0';

        document.body.appendChild(notifDropdown);

        const btn = document.getElementById('notificationsBtn');
        const rect = btn.getBoundingClientRect();

        notifDropdown.style.position = 'fixed';
        notifDropdown.style.top = rect.bottom + 8 + 'px';
        notifDropdown.style.right = (window.innerWidth - rect.right) + 'px';
    }

    notifDropdown.innerHTML = `
        <div style="padding: var(--spacing-3); border-bottom: 1px solid var(--border);">
            <div style="font-weight: var(--font-semibold);">Notifications</div>
        </div>
        ${notifs.map(n => `
            <div class="dropdown-item" style="flex-direction: column; align-items: flex-start; gap: 2px;">
                <div style="font-weight: 500;">${n.title}</div>
                <div style="font-size: var(--text-xs); color: var(--text-muted);">${n.message}</div>
                <div style="font-size: var(--text-xs); color: var(--text-light);">${n.time}</div>
            </div>
        `).join('')}
        <div class="dropdown-divider"></div>
        <a href="#" class="dropdown-item" style="justify-content: center; color: var(--primary);">
            Voir toutes les notifications
        </a>
    `;

    notifDropdown.classList.toggle('show');
}

// Utilitaires
function getUserInitials(firstname, lastname) {
    const first = firstname?.charAt(0) || '';
    const last = lastname?.charAt(0) || '';
    return (first + last).toUpperCase();
}

function formatRole(role) {
    const roleLabels = {
        'ADMIN': 'Administrateur',
        'GESTIONNAIRE': 'Gestionnaire',
        'INVESTIGATEUR': 'Investigateur',
        'COORDINATEUR': 'Coordinateur'
    };
    return roleLabels[role] || role;
}

// Restaurer l'état du sidebar
function restoreSidebarState() {
    const collapsed = localStorage.getItem('ars_sidebar_collapsed') === 'true';
    if (collapsed && window.innerWidth > 1024) {
        sidebarCollapsed = true;
        const sidebar = document.getElementById('sidebar');
        const contentWrapper = document.querySelector('.content-wrapper');
        const header = document.querySelector('.main-header');

        sidebar?.classList.add('collapsed');
        contentWrapper?.classList.add('sidebar-collapsed');
        header?.classList.add('sidebar-collapsed');
    }
}

// Initialisation au chargement du DOM
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    restoreSidebarState();
});

// Export pour utilisation dans d'autres modules
window.ARSNavigation = {
    getSession,
    toggleSidebar,
    logout,
    NAV_ICONS
};
