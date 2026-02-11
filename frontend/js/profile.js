/**
 * Profile Module - ARS Evaluation Platform
 * Page de profil utilisateur
 */

let currentUser = null;

// Initialisation
function initProfile() {
    const session = window.ARSNavigation?.getSession();

    if (!session) {
        window.location.href = 'login.html';
        return;
    }

    currentUser = session.user;

    // Charger les données utilisateur
    loadUserProfile();

    // Initialiser les événements
    initProfileEvents();
}

// Charger le profil utilisateur
function loadUserProfile() {
    // Informations personnelles
    document.getElementById('profileFirstname').value = currentUser.firstname;
    document.getElementById('profileLastname').value = currentUser.lastname;
    document.getElementById('profileEmail').value = currentUser.email;
    document.getElementById('profileUsername').value = currentUser.username;
    document.getElementById('profilePhone').value = currentUser.phone || '';

    // Avatar
    const initials = (currentUser.firstname[0] + currentUser.lastname[0]).toUpperCase();
    document.getElementById('profileAvatarInitials').textContent = initials;
    document.getElementById('profileFullName').textContent = `${currentUser.firstname} ${currentUser.lastname}`;
    document.getElementById('profileRole').textContent = getRoleLabel(currentUser.role);

    // Couleur de l'avatar selon le rôle
    const avatar = document.getElementById('profileAvatar');
    avatar.style.backgroundColor = getRoleColor(currentUser.role);

    // Statistiques
    const missions = window.ARSData.getMissionsByInvestigator(currentUser.id);
    const completedMissions = missions.filter(m => m.status === 'COMPLETED');
    const avgScore = completedMissions.length > 0
        ? (completedMissions.reduce((sum, m) => sum + (parseFloat(m.current_score) || 0), 0) / completedMissions.length).toFixed(1)
        : '-';

    document.getElementById('statMissions').textContent = missions.length;
    document.getElementById('statCompleted').textContent = completedMissions.length;
    document.getElementById('statAvgScore').textContent = avgScore !== '-' ? avgScore + '/4' : '-';

    // Missions récentes
    const recentMissions = missions.slice(0, 3);
    const missionsContainer = document.getElementById('profileMissions');

    if (recentMissions.length === 0) {
        missionsContainer.innerHTML = `
            <div class="empty-state-mini">
                <p>Aucune mission assignée</p>
            </div>
        `;
    } else {
        missionsContainer.innerHTML = recentMissions.map(mission => {
            const statusClass = window.ARSData.getMissionStatusClass(mission.status);
            return `
                <a href="mission-detail.html?id=${mission.id}" class="profile-mission-item">
                    <div class="profile-mission-info">
                        <div class="profile-mission-name">${mission.name}</div>
                        <div class="profile-mission-facility">${mission.facility?.name || '-'}</div>
                    </div>
                    <span class="badge ${statusClass}">${window.ARSData.getMissionStatusLabel(mission.status)}</span>
                </a>
            `;
        }).join('');
    }

    // Session
    const loginTime = new Date(session.loginTime);
    document.getElementById('sessionDate').textContent = loginTime.toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Libellé de rôle
function getRoleLabel(role) {
    const labels = {
        'ADMIN': 'Administrateur',
        'GESTIONNAIRE': 'Gestionnaire',
        'INVESTIGATEUR': 'Investigateur',
        'COORDINATEUR': 'Coordinateur'
    };
    return labels[role] || role;
}

// Couleur de rôle
function getRoleColor(role) {
    const colors = {
        'ADMIN': 'var(--danger)',
        'GESTIONNAIRE': 'var(--primary)',
        'INVESTIGATEUR': 'var(--info)',
        'COORDINATEUR': 'var(--warning)'
    };
    return colors[role] || 'var(--gray-600)';
}

// Initialiser les événements
function initProfileEvents() {
    // Formulaire de mot de passe
    document.getElementById('passwordForm').addEventListener('submit', (e) => {
        e.preventDefault();

        const currentPassword = document.getElementById('currentPassword').value;
        const newPassword = document.getElementById('newPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (!currentPassword) {
            showToast('Veuillez entrer votre mot de passe actuel', 'error');
            return;
        }

        if (newPassword.length < 8) {
            showToast('Le mot de passe doit contenir au moins 8 caractères', 'error');
            return;
        }

        if (newPassword !== confirmPassword) {
            showToast('Les mots de passe ne correspondent pas', 'error');
            return;
        }

        // Simuler le changement
        showToast('Mot de passe changé avec succès', 'success');

        // Reset form
        document.getElementById('passwordForm').reset();
    });

    // Préférences
    document.getElementById('emailNotif').addEventListener('change', () => {
        const value = document.getElementById('emailNotif').checked;
        localStorage.setItem('ars_email_notif', value);
        showToast(value ? 'Notifications email activées' : 'Notifications email désactivées', 'success');
    });

    document.getElementById('reminderNotif').addEventListener('change', () => {
        const value = document.getElementById('reminderNotif').checked;
        localStorage.setItem('ars_reminder_notif', value);
        showToast(value ? 'Rappels activés' : 'Rappels désactivés', 'success');
    });

    document.getElementById('languageSelect').addEventListener('change', () => {
        showToast('Langue modifiée (redémarrage requis)', 'info');
    });

    // Déconnexion
    document.getElementById('logoutBtn').addEventListener('click', () => {
        window.ARSNavigation.logout();
    });

    // Modifier le profil
    document.getElementById('editProfileBtn').addEventListener('click', () => {
        showToast('Fonctionnalité de modification à venir', 'info');
    });

    // Charger les préférences
    const emailNotif = localStorage.getItem('ars_email_notif');
    const reminderNotif = localStorage.getItem('ars_reminder_notif');

    if (emailNotif !== null) {
        document.getElementById('emailNotif').checked = emailNotif === 'true';
    }

    if (reminderNotif !== null) {
        document.getElementById('reminderNotif').checked = reminderNotif === 'true';
    }
}

// Toast
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<p>${message}</p>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Initialisation au chargement
document.addEventListener('DOMContentLoaded', initProfile);
