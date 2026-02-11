/**
 * Users Module - ARS Evaluation Platform
 * Gestion des utilisateurs
 */

let filteredUsers = [...window.ARSData.users];
let selectedUsers = new Set();
let editingUserId = null;

// Initialisation
function initUsers() {
    const session = window.ARSNavigation?.getSession();

    if (!session) {
        window.location.href = 'login.html';
        return;
    }

    // Vérifier les permissions
    if (session.user.role !== 'ADMIN') {
        document.querySelector('.page-actions').style.display = 'none';
        document.getElementById('addUserBtn').style.display = 'none';
    }

    // Remplir les filtres
    populateFacilitySelect();

    // Rendre les utilisateurs
    renderUsers();
    updateRoleStats();

    // Initialiser les événements
    initUserEvents();
}

// Remplir le select d'établissements
function populateFacilitySelect() {
    const select = document.getElementById('userFacility');
    const facilities = window.ARSData.facilities;

    select.innerHTML = '<option value="">Aucun</option>' +
        facilities.map(f => `<option value="${f.id}">${f.name}</option>`).join('');
}

// Filtrer les utilisateurs
function filterUsers() {
    const search = document.getElementById('searchInput').value.toLowerCase().trim();
    const role = document.getElementById('roleFilter').value;
    const status = document.getElementById('statusFilter').value;

    filteredUsers = window.ARSData.users.filter(user => {
        // Recherche
        if (search) {
            const searchMatch =
                user.firstname?.toLowerCase().includes(search) ||
                user.lastname?.toLowerCase().includes(search) ||
                user.email?.toLowerCase().includes(search) ||
                user.username?.toLowerCase().includes(search);
            if (!searchMatch) return false;
        }

        // Rôle
        if (role && user.role !== role) return false;

        // Statut
        if (status === 'active' && !user.is_active) return false;
        if (status === 'inactive' && user.is_active) return false;

        return true;
    });

    renderUsers();
    updateRoleStats();
}

// Rendre les utilisateurs
function renderUsers() {
    const tbody = document.getElementById('usersTableBody');

    if (filteredUsers.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; padding: var(--spacing-8);">
                    <div style="display: flex; flex-direction: column; align-items: center; gap: var(--spacing-4); color: var(--text-muted);">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M16 3.13a4 4 0 010 7.75"/>
                        </svg>
                        <p>Aucun utilisateur trouvé</p>
                        <button class="btn btn-primary btn-sm" onclick="resetAllFilters()">
                            Réinitialiser les filtres
                        </button>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = filteredUsers.map(user => {
        const isSelected = selectedUsers.has(user.id);
        const roleClass = getRoleClass(user.role);
        const roleLabel = getRoleLabel(user.role);
        const facility = user.healthcarefacility_id ? window.ARSData.getFacilityById(user.healthcarefacility_id) : null;
        const missions = window.ARSData.getMissionsByInvestigator(user.id);
        const activeMissions = missions.filter(m => m.status === 'RUNNING').length;

        return `
            <tr class="${isSelected ? 'selected' : ''} ${!user.is_active ? 'row-inactive' : ''}" data-id="${user.id}">
                <td>
                    <label class="form-check">
                        <input type="checkbox" class="user-checkbox" data-id="${user.id}" ${isSelected ? 'checked' : ''}>
                    </label>
                </td>
                <td>
                    <div style="display: flex; align-items: center; gap: var(--spacing-3);">
                        <div class="user-avatar ${user.is_active ? 'active' : 'inactive'}">
                            ${getInitials(user.firstname, user.lastname)}
                        </div>
                        <div>
                            <div style="font-weight: 500;">${user.firstname} ${user.lastname}</div>
                            <div style="font-size: var(--text-xs); color: var(--text-muted);">@${user.username}</div>
                        </div>
                    </div>
                </td>
                <td>
                    <a href="mailto:${user.email}" style="color: var(--text-secondary);">${user.email}</a>
                </td>
                <td>
                    <span class="badge ${roleClass}">${roleLabel}</span>
                </td>
                <td>
                    ${facility ? `
                        <a href="facilities.html?id=${facility.id}" style="color: var(--primary); font-size: var(--text-sm);">
                            ${facility.name}
                        </a>
                    ` : '<span style="color: var(--text-muted);">-</span>'}
                </td>
                <td>
                    <div style="display: flex; align-items: center; gap: var(--spacing-2);">
                        <span style="font-size: var(--text-sm);">${missions.length} totale${missions.length > 1 ? 's' : ''}</span>
                        ${activeMissions > 0 ? `<span class="badge status-running">${activeMissions} en cours</span>` : ''}
                    </div>
                </td>
                <td>
                    <span class="status-badge ${user.is_active ? 'active' : 'inactive'}">
                        <span class="status-dot"></span>
                        ${user.is_active ? 'Actif' : 'Inactif'}
                    </span>
                </td>
                <td class="actions-col">
                    <div class="btn-group">
                        <button class="btn btn-outline btn-sm" onclick="viewUser(${user.id})" title="Voir">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                                <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                            </svg>
                        </button>
                        <button class="btn btn-outline btn-sm" onclick="editUser(${user.id})" title="Modifier">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                                <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                            </svg>
                        </button>
                        <button class="btn btn-outline btn-sm" onclick="toggleUserStatus(${user.id})" title="${user.is_active ? 'Désactiver' : 'Activer'}">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                ${user.is_active ?
                                    '<path d="M18.36 6.64a9 9 0 11-12.73 0M12 2v10"/>' :
                                    '<path d="M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3"/>'
                                }
                            </svg>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    updatePagination();
}

// Classe de rôle
function getRoleClass(role) {
    const classes = {
        'ADMIN': 'badge-danger',
        'GESTIONNAIRE': 'badge-primary',
        'INVESTIGATEUR': 'badge-info',
        'COORDINATEUR': 'badge-warning'
    };
    return classes[role] || 'badge-secondary';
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

// Initiales
function getInitials(firstname, lastname) {
    return ((firstname?.charAt(0) || '') + (lastname?.charAt(0) || '')).toUpperCase();
}

// Mettre à jour les statistiques par rôle
function updateRoleStats() {
    const filtered = filteredUsers;

    document.getElementById('adminCount').textContent = filtered.filter(u => u.role === 'ADMIN').length;
    document.getElementById('managerCount').textContent = filtered.filter(u => u.role === 'GESTIONNAIRE').length;
    document.getElementById('investigatorCount').textContent = filtered.filter(u => u.role === 'INVESTIGATEUR').length;
    document.getElementById('coordinatorCount').textContent = filtered.filter(u => u.role === 'COORDINATEUR').length;
}

// Mettre à jour la pagination
function updatePagination() {
    document.getElementById('showingFrom').textContent = filteredUsers.length > 0 ? 1 : 0;
    document.getElementById('showingTo').textContent = filteredUsers.length;
    document.getElementById('showingTotal').textContent = filteredUsers.length;

    document.getElementById('prevPage').disabled = true;
    document.getElementById('nextPage').disabled = true;

    document.getElementById('paginationPages').innerHTML = filteredUsers.length > 0 ?
        '<button class="page-btn active">1</button>' : '';
}

// Initialiser les événements
function initUserEvents() {
    // Recherche
    const searchInput = document.getElementById('searchInput');
    let searchTimeout;
    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(filterUsers, 300);
    });

    // Filtres
    document.getElementById('roleFilter').addEventListener('change', filterUsers);
    document.getElementById('statusFilter').addEventListener('change', filterUsers);

    // Réinitialiser
    document.getElementById('resetFilters').addEventListener('click', resetAllFilters);

    // Sélection
    document.getElementById('selectAll').addEventListener('change', (e) => {
        const checkboxes = document.querySelectorAll('.user-checkbox');
        if (e.target.checked) {
            checkboxes.forEach(cb => {
                cb.checked = true;
                selectedUsers.add(parseInt(cb.dataset.id));
            });
        } else {
            checkboxes.forEach(cb => cb.checked = false);
            selectedUsers.clear();
        }
        updateSelectedRows();
        updateBulkActions();
    });

    document.getElementById('usersTableBody').addEventListener('change', (e) => {
        if (e.target.classList.contains('user-checkbox')) {
            const id = parseInt(e.target.dataset.id);
            if (e.target.checked) {
                selectedUsers.add(id);
            } else {
                selectedUsers.delete(id);
                document.getElementById('selectAll').checked = false;
            }
            updateSelectedRows();
            updateBulkActions();
        }
    });

    // Actions groupées
    document.getElementById('bulkActivate').addEventListener('click', () => bulkToggleStatus(true));
    document.getElementById('bulkDeactivate').addEventListener('click', () => bulkToggleStatus(false));
    document.getElementById('bulkDelete').addEventListener('click', bulkDelete);

    // Modal
    document.getElementById('addUserBtn').addEventListener('click', () => openUserModal());
    document.getElementById('closeModal').addEventListener('click', closeUserModal);
    document.getElementById('cancelUser').addEventListener('click', closeUserModal);
    document.getElementById('userForm').addEventListener('submit', saveUser);

    // Export
    document.getElementById('exportUsersBtn').addEventListener('click', exportUsers);

    // Modal backdrop
    document.getElementById('userModalContent').addEventListener('click', (e) => {
        if (e.target.id === 'userModalContent') closeUserModal();
    });
}

// Mettre à jour les lignes sélectionnées
function updateSelectedRows() {
    document.querySelectorAll('#usersTableBody tr').forEach(row => {
        const id = parseInt(row.dataset.id);
        if (selectedUsers.has(id)) {
            row.classList.add('selected');
        } else {
            row.classList.remove('selected');
        }
    });
}

// Mettre à jour les actions groupées
function updateBulkActions() {
    const bulkActions = document.getElementById('bulkActions');
    const selectedCount = document.getElementById('selectedCount');

    if (selectedUsers.size > 0) {
        bulkActions.style.display = 'flex';
        selectedCount.textContent = selectedUsers.size;
    } else {
        bulkActions.style.display = 'none';
    }
}

// Voir un utilisateur
function viewUser(id) {
    const user = window.ARSData.getUserById(id);
    if (!user) return;

    const missions = window.ARSData.getMissionsByInvestigator(id);
    const facility = user.healthcarefacility_id ? window.ARSData.getFacilityById(user.healthcarefacility_id) : null;

    const modal = document.getElementById('userModal');
    const modalContent = document.getElementById('userModalContent');

    document.getElementById('modalTitle').textContent = 'Profil utilisateur';

    const modalBody = document.querySelector('#userModal .modal-body');

    modalBody.innerHTML = `
        <div class="user-profile">
            <div class="user-profile-header">
                <div class="user-profile-avatar ${user.is_active ? 'active' : 'inactive'}">
                    ${getInitials(user.firstname, user.lastname)}
                </div>
                <div class="user-profile-info">
                    <h3 class="user-profile-name">${user.firstname} ${user.lastname}</h3>
                    <p class="user-profile-username">@${user.username}</p>
                    <div class="user-profile-badges">
                        <span class="badge ${getRoleClass(user.role)}">${getRoleLabel(user.role)}</span>
                        <span class="status-badge ${user.is_active ? 'active' : 'inactive'}">
                            <span class="status-dot"></span>
                            ${user.is_active ? 'Actif' : 'Inactif'}
                        </span>
                    </div>
                </div>
            </div>

            <div class="user-profile-details">
                <div class="user-profile-section">
                    <h4 class="user-profile-section-title">Informations</h4>
                    <div class="user-profile-row">
                        <span class="label">Email</span>
                        <span class="value"><a href="mailto:${user.email}">${user.email}</a></span>
                    </div>
                    <div class="user-profile-row">
                        <span class="label">Établissement</span>
                        <span class="value">${facility ? facility.name : 'Non assigné'}</span>
                    </div>
                </div>

                <div class="user-profile-section">
                    <h4 class="user-profile-section-title">Activité</h4>
                    <div class="user-profile-row">
                        <span class="label">Missions totales</span>
                        <span class="value">${missions.length}</span>
                    </div>
                    <div class="user-profile-row">
                        <span class="label">Missions en cours</span>
                        <span class="value">${missions.filter(m => m.status === 'RUNNING').length}</span>
                    </div>
                    <div class="user-profile-row">
                        <span class="label">Missions terminées</span>
                        <span class="value">${missions.filter(m => m.status === 'COMPLETED').length}</span>
                    </div>
                </div>

                ${missions.length > 0 ? `
                    <div class="user-profile-section">
                        <h4 class="user-profile-section-title">Missions récentes</h4>
                        <div class="user-profile-missions">
                            ${missions.slice(0, 5).map(mission => `
                                <a href="mission-detail.html?id=${mission.id}" class="user-profile-mission">
                                    <span class="mission-name">${mission.name}</span>
                                    <span class="badge ${window.ARSData.getMissionStatusClass(mission.status)}">
                                        ${window.ARSData.getMissionStatusLabel(mission.status)}
                                    </span>
                                </a>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
        </div>
    `;

    // Cacher le footer avec le formulaire
    document.querySelector('#userModal .modal-footer').style.display = 'none';

    modal.style.display = 'block';
    setTimeout(() => {
        modal.classList.add('show');
        modalContent.classList.add('show');
    }, 10);
}

// Modifier un utilisateur
function editUser(id) {
    editingUserId = id;
    const user = window.ARSData.getUserById(id);
    if (!user) return;

    document.getElementById('modalTitle').textContent = 'Modifier l\'utilisateur';
    document.getElementById('userFirstname').value = user.firstname;
    document.getElementById('userLastname').value = user.lastname;
    document.getElementById('userEmail').value = user.email;
    document.getElementById('userUsername').value = user.username;
    document.getElementById('userRole').value = user.role;
    document.getElementById('userFacility').value = user.healthcarefacility_id || '';
    document.getElementById('userPassword').value = '';

    // Restaurer le footer
    const modalFooter = document.querySelector('#userModal .modal-footer');
    modalFooter.style.display = 'flex';
    modalFooter.innerHTML = `
        <button type="button" class="btn btn-outline" id="cancelUserEdit">Annuler</button>
        <button type="submit" form="userForm" class="btn btn-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/>
                <path d="M17 21v-8H7v8M7 3v5h8"/>
            </svg>
            Enregistrer
        </button>
    `;

    document.getElementById('cancelUserEdit').addEventListener('click', closeUserModal);

    openUserModal();
}

// Ouvrir le modal
function openUserModal() {
    const modal = document.getElementById('userModal');
    const modalContent = document.getElementById('userModalContent');

    if (!editingUserId) {
        document.getElementById('userForm').reset();
        document.getElementById('modalTitle').textContent = 'Nouvel utilisateur';
        const modalFooter = document.querySelector('#userModal .modal-footer');
        modalFooter.style.display = 'flex';
        modalFooter.innerHTML = `
            <button type="button" class="btn btn-outline" id="cancelUserNew">Annuler</button>
            <button type="submit" form="userForm" class="btn btn-primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/>
                    <path d="M17 21v-8H7v8M7 3v5h8"/>
                </svg>
                Enregistrer
            </button>
        `;
        document.getElementById('cancelUserNew').addEventListener('click', closeUserModal);
    }

    modal.style.display = 'block';
    setTimeout(() => {
        modal.classList.add('show');
        modalContent.classList.add('show');
    }, 10);
}

// Fermer le modal
function closeUserModal() {
    const modal = document.getElementById('userModal');
    const modalContent = document.getElementById('userModalContent');

    modal.classList.remove('show');
    modalContent.classList.remove('show');

    setTimeout(() => {
        modal.style.display = 'none';
        editingUserId = null;
    }, 300);
}

// Sauvegarder l'utilisateur
function saveUser(e) {
    e.preventDefault();

    const firstname = document.getElementById('userFirstname').value;
    const lastname = document.getElementById('userLastname').value;
    const email = document.getElementById('userEmail').value;
    const username = document.getElementById('userUsername').value;
    const role = document.getElementById('userRole').value;
    const facilityId = document.getElementById('userFacility').value;
    const password = document.getElementById('userPassword').value;

    if (editingUserId) {
        // Modification
        const user = window.ARSData.getUserById(editingUserId);
        if (user) {
            user.firstname = firstname;
            user.lastname = lastname;
            user.email = email;
            user.username = username;
            user.role = role;
            user.healthcarefacility_id = facilityId ? parseInt(facilityId) : null;
            if (password) user.password = password;
        }
        showToast('Utilisateur modifié avec succès', 'success');
    } else {
        // Création
        const newUser = {
            id: window.ARSData.users.length + 1,
            firstname,
            lastname,
            email,
            username,
            role,
            healthcarefacility_id: facilityId ? parseInt(facilityId) : null,
            password: password || 'password123',
            is_active: true
        };
        window.ARSData.users.push(newUser);
        showToast('Utilisateur créé avec succès', 'success');
    }

    closeUserModal();
    filterUsers();
}

// Toggle statut utilisateur
function toggleUserStatus(id) {
    const user = window.ARSData.getUserById(id);
    if (!user) return;

    user.is_active = !user.is_active;
    renderUsers();
    showToast(user.is_active ? 'Utilisateur activé' : 'Utilisateur désactivé', 'success');
}

// Actions groupées
function bulkToggleStatus(status) {
    selectedUsers.forEach(id => {
        const user = window.ARSData.getUserById(id);
        if (user) user.is_active = status;
    });
    selectedUsers.clear();
    document.getElementById('selectAll').checked = false;
    filterUsers();
    showToast(status ? 'Utilisateurs activés' : 'Utilisateurs désactivés', 'success');
}

function bulkDelete() {
    if (confirm(`Supprimer ${selectedUsers.size} utilisateur(s) ?`)) {
        selectedUsers.forEach(id => {
            const index = window.ARSData.users.findIndex(u => u.id === id);
            if (index !== -1) {
                window.ARSData.users.splice(index, 1);
            }
        });
        selectedUsers.clear();
        document.getElementById('selectAll').checked = false;
        filterUsers();
        showToast('Utilisateurs supprimés', 'success');
    }
}

// Exporter
function exportUsers() {
    showToast('Export en cours...', 'info');
    setTimeout(() => {
        showToast('Liste des utilisateurs exportée', 'success');
    }, 1000);
}

// Réinitialiser
function resetAllFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('roleFilter').value = '';
    document.getElementById('statusFilter').value = '';
    filterUsers();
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

// Initialisation
document.addEventListener('DOMContentLoaded', initUsers);
