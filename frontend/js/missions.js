/**
 * Missions Module - ARS Evaluation Platform
 * Gestion de la liste des missions
 */

// État du module
let filteredMissions = [...window.ARSData.missions];
let currentPageNum = 1;
let itemsPerPage = 10;
let selectedMissions = new Set();
let currentSort = { field: 'scheduled_start_at', direction: 'desc' };

// Initialisation
function initMissions() {
    const session = window.ARSNavigation?.getSession();

    if (!session) {
        window.location.href = 'login.html';
        return;
    }

    // Charger les établissements dans les filtres
    populateFacilityFilter();
    populateModalFacilities();
    populateInvestigators();

    // Appliquer les filtres de l'URL
    applyUrlFilters();

    // Rendre la table
    renderMissions();

    // Initialiser les événements
    initMissionEvents();
}

// Appliquer les filtres de l'URL
function applyUrlFilters() {
    const params = new URLSearchParams(window.location.search);
    const statusFilter = params.get('status');
    const action = params.get('action');

    if (statusFilter) {
        document.getElementById('statusFilter').value = statusFilter;
        filterMissions();
    }

    if (action === 'create') {
        openMissionModal();
    }
}

// Remplir le filtre d'établissements
function populateFacilityFilter() {
    const select = document.getElementById('facilityFilter');
    const facilities = window.ARSData.facilities;

    select.innerHTML = '<option value="">Tous les établissements</option>' +
        facilities.map(f => `<option value="${f.id}">${f.name}</option>`).join('');
}

// Remplir le select d'établissements du modal
function populateModalFacilities() {
    const select = document.getElementById('missionFacility');
    const facilities = window.ARSData.facilities;

    select.innerHTML = '<option value="">Sélectionner...</option>' +
        facilities.map(f => `<option value="${f.id}">${f.name} (${f.city})</option>`).join('');
}

// Remplir la liste des investigateurs
function populateInvestigators() {
    const select = document.getElementById('missionInvestigators');
    const investigators = window.ARSData.users.filter(u => u.role === 'INVESTIGATEUR');

    select.innerHTML = investigators.map(i =>
        `<option value="${i.id}">${i.firstname} ${i.lastname}</option>`
    ).join('');
}

// Filtrer les missions
function filterMissions() {
    const search = document.getElementById('searchInput').value.toLowerCase().trim();
    const status = document.getElementById('statusFilter').value;
    const type = document.getElementById('typeFilter').value;
    const facility = document.getElementById('facilityFilter').value;
    const department = document.getElementById('departmentFilter').value;

    filteredMissions = window.ARSData.missions.filter(mission => {
        // Filtre recherche
        if (search) {
            const searchMatch =
                mission.name.toLowerCase().includes(search) ||
                mission.description?.toLowerCase().includes(search) ||
                mission.facility?.name.toLowerCase().includes(search);
            if (!searchMatch) return false;
        }

        // Filtre statut
        if (status && mission.status !== status) return false;

        // Filtre type
        if (type && mission.mission_type !== type) return false;

        // Filtre établissement
        if (facility && mission.facility_id !== parseInt(facility)) return false;

        // Filtre département
        if (department) {
            const deptFacilities = window.ARSData.getFacilitiesByDepartment(department);
            const deptFacilityIds = deptFacilities.map(f => f.id);
            if (!deptFacilityIds.includes(mission.facility_id)) return false;
        }

        return true;
    });

    // Trier
    sortMissions(currentSort.field, currentSort.direction, false);

    // Réinitialiser la pagination
    currentPageNum = 1;

    // Rendre
    renderMissions();
    updateStats();
}

// Trier les missions
function sortMissions(field, direction = 'asc', render = true) {
    currentSort = { field, direction };

    filteredMissions.sort((a, b) => {
        let valA, valB;

        switch (field) {
            case 'name':
                valA = a.name.toLowerCase();
                valB = b.name.toLowerCase();
                break;
            case 'facility':
                valA = a.facility?.name || '';
                valB = b.facility?.name || '';
                break;
            case 'type':
                valA = a.mission_type;
                valB = b.mission_type;
                break;
            case 'status':
                const statusOrder = ['RUNNING', 'PLANNED', 'COMPLETED', 'CANCELED', 'ABORTED'];
                valA = statusOrder.indexOf(a.status);
                valB = statusOrder.indexOf(b.status);
                break;
            case 'dates':
                valA = new Date(a.scheduled_start_at);
                valB = new Date(b.scheduled_start_at);
                break;
            case 'progress':
                valA = a.progress || 0;
                valB = b.progress || 0;
                break;
            default:
                valA = a.scheduled_start_at;
                valB = b.scheduled_start_at;
        }

        if (valA < valB) return direction === 'asc' ? -1 : 1;
        if (valA > valB) return direction === 'asc' ? 1 : -1;
        return 0;
    });

    if (render) renderMissions();
}

// Rendre la table des missions
function renderMissions() {
    const tbody = document.getElementById('missionsTableBody');
    const start = (currentPageNum - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageMissions = filteredMissions.slice(start, end);

    if (pageMissions.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="9" style="text-align: center; padding: var(--spacing-8);">
                    <div style="display: flex; flex-direction: column; align-items: center; gap: var(--spacing-4); color: var(--text-muted);">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <circle cx="11" cy="11" r="8"/>
                            <path d="m21 21-4.35-4.35"/>
                        </svg>
                        <p>Aucune mission trouvée</p>
                        <button class="btn btn-primary btn-sm" onclick="resetAllFilters()">
                            Réinitialiser les filtres
                        </button>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = pageMissions.map(mission => {
        const isSelected = selectedMissions.has(mission.id);
        const statusClass = window.ARSData.getMissionStatusClass(mission.status);
        const statusLabel = window.ARSData.getMissionStatusLabel(mission.status);
        const typeLabel = window.ARSData.getMissionTypeLabel(mission.mission_type);
        const typeClass = window.ARSData.getMissionTypeClass(mission.mission_type);

        return `
            <tr class="${isSelected ? 'selected' : ''}" data-id="${mission.id}">
                <td>
                    <label class="form-check">
                        <input type="checkbox" class="mission-checkbox" data-id="${mission.id}" ${isSelected ? 'checked' : ''}>
                    </label>
                </td>
                <td>
                    <a href="mission-detail.html?id=${mission.id}" style="font-weight: 500; color: var(--primary);">
                        ${mission.name}
                    </a>
                    ${mission.description ? `<div style="font-size: var(--text-xs); color: var(--text-muted); margin-top: 4px;">${truncateText(mission.description, 50)}</div>` : ''}
                </td>
                <td>
                    <div style="display: flex; align-items: center; gap: var(--spacing-2);">
                        ${mission.facility?.category === 'EH' ?
                            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M5 21V7l8-4 8 4v14M8 21v-2a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>' :
                            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/></svg>'
                        }
                        <span>${mission.facility?.name || '-'}</span>
                    </div>
                    ${mission.facility?.city ? `<div style="font-size: var(--text-xs); color: var(--text-muted);">${mission.facility.city}</div>` : ''}
                </td>
                <td><span class="badge ${typeClass}">${typeLabel}</span></td>
                <td><span class="badge ${statusClass}">${statusLabel}</span></td>
                <td>
                    <div style="font-size: var(--text-sm);">
                        <div>${window.ARSData.formatDate(mission.scheduled_start_at, 'short')}</div>
                        <div style="color: var(--text-muted);">au ${window.ARSData.formatDate(mission.scheduled_end_at, 'short')}</div>
                    </div>
                </td>
                <td style="width: 150px;">
                    ${mission.status === 'RUNNING' || mission.status === 'COMPLETED' ? `
                        <div class="progress" style="height: 6px;">
                            <div class="progress-bar ${mission.progress >= 75 ? 'success' : mission.progress >= 50 ? '' : 'warning'}"
                                 style="width: ${mission.progress}%"></div>
                        </div>
                        <div style="font-size: var(--text-xs); color: var(--text-muted); margin-top: 2px;">${mission.progress}%</div>
                    ` : `
                        <span style="color: var(--text-muted); font-size: var(--text-sm);">-</span>
                    `}
                </td>
                <td>
                    <div class="investigators-avatars">
                        ${mission.investigators?.slice(0, 3).map(inv => {
                            const initials = getInitials(inv.firstname, inv.lastname);
                            return `<span class="avatar avatar-sm" title="${inv.firstname} ${inv.lastname}">${initials}</span>`;
                        }).join('') || '<span style="color: var(--text-muted); font-size: var(--text-sm);">Non assigné</span>'}
                        ${mission.investigators?.length > 3 ? `<span class="avatar avatar-sm" style="background: var(--gray-300); color: var(--gray-600);">+${mission.investigators.length - 3}</span>` : ''}
                    </div>
                </td>
                <td class="actions-col">
                    <div class="dropdown">
                        <button class="btn btn-outline btn-sm" onclick="toggleRowMenu(${mission.id})">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="1"/>
                                <circle cx="12" cy="5" r="1"/>
                                <circle cx="12" cy="19" r="1"/>
                            </svg>
                        </button>
                        <div class="dropdown-menu" id="rowMenu${mission.id}">
                            ${mission.status === 'PLANNED' ? `
                                <a href="#" class="dropdown-item" onclick="startMission(${mission.id})">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <polygon points="5 3 19 12 5 21 5 3"/>
                                    </svg>
                                    Démarrer
                                </a>
                            ` : ''}
                            ${mission.status === 'RUNNING' ? `
                                <a href="evaluation.html?missionId=${mission.id}" class="dropdown-item">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                                        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                                    </svg>
                                    Évaluer
                                </a>
                            ` : ''}
                            ${mission.status === 'COMPLETED' ? `
                                <a href="#" class="dropdown-item" onclick="viewReport(${mission.id})">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                                        <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>
                                    </svg>
                                    Voir le rapport
                                </a>
                            ` : ''}
                            <div class="dropdown-divider"></div>
                            <a href="mission-detail.html?id=${mission.id}" class="dropdown-item">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                                    <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                                </svg>
                                Voir détails
                            </a>
                            <a href="#" class="dropdown-item" onclick="editMission(${mission.id})">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                                    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                                </svg>
                                Modifier
                            </a>
                            ${mission.status === 'PLANNED' ? `
                                <a href="#" class="dropdown-item text-danger" onclick="deleteMission(${mission.id})">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                                    </svg>
                                    Supprimer
                                </a>
                            ` : ''}
                        </div>
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    updatePagination();
}

// Mettre à jour les statistiques
function updateStats() {
    const allMissions = window.ARSData.missions;
    const filtered = filteredMissions;

    document.getElementById('totalCount').textContent = filtered.length;
    document.getElementById('plannedCount').textContent = filtered.filter(m => m.status === 'PLANNED').length;
    document.getElementById('runningCount').textContent = filtered.filter(m => m.status === 'RUNNING').length;
    document.getElementById('completedCount').textContent = filtered.filter(m => m.status === 'COMPLETED').length;
    document.getElementById('canceledCount').textContent = filtered.filter(m => m.status === 'CANCELED').length;
    document.getElementById('abortedCount').textContent = filtered.filter(m => m.status === 'ABORTED').length;
}

// Mettre à jour la pagination
function updatePagination() {
    const totalPages = Math.ceil(filteredMissions.length / itemsPerPage);
    const start = (currentPageNum - 1) * itemsPerPage + 1;
    const end = Math.min(currentPageNum * itemsPerPage, filteredMissions.length);

    document.getElementById('showingFrom').textContent = filteredMissions.length > 0 ? start : 0;
    document.getElementById('showingTo').textContent = end;
    document.getElementById('showingTotal').textContent = filteredMissions.length;

    // Boutons précédent/suivant
    document.getElementById('prevPage').disabled = currentPageNum === 1;
    document.getElementById('nextPage').disabled = currentPageNum === totalPages || totalPages === 0;

    // Pages
    const pagesContainer = document.getElementById('paginationPages');
    let pagesHTML = '';

    if (totalPages <= 7) {
        for (let i = 1; i <= totalPages; i++) {
            pagesHTML += `<button class="page-btn ${i === currentPageNum ? 'active' : ''}" data-page="${i}">${i}</button>`;
        }
    } else {
        if (currentPageNum <= 3) {
            for (let i = 1; i <= 5; i++) {
                pagesHTML += `<button class="page-btn ${i === currentPageNum ? 'active' : ''}" data-page="${i}">${i}</button>`;
            }
            pagesHTML += '<span class="page-ellipsis">...</span>';
            pagesHTML += `<button class="page-btn" data-page="${totalPages}">${totalPages}</button>`;
        } else if (currentPageNum >= totalPages - 2) {
            pagesHTML += `<button class="page-btn" data-page="1">1</button>`;
            pagesHTML += '<span class="page-ellipsis">...</span>';
            for (let i = totalPages - 4; i <= totalPages; i++) {
                pagesHTML += `<button class="page-btn ${i === currentPageNum ? 'active' : ''}" data-page="${i}">${i}</button>`;
            }
        } else {
            pagesHTML += `<button class="page-btn" data-page="1">1</button>`;
            pagesHTML += '<span class="page-ellipsis">...</span>';
            for (let i = currentPageNum - 1; i <= currentPageNum + 1; i++) {
                pagesHTML += `<button class="page-btn ${i === currentPageNum ? 'active' : ''}" data-page="${i}">${i}</button>`;
            }
            pagesHTML += '<span class="page-ellipsis">...</span>';
            pagesHTML += `<button class="page-btn" data-page="${totalPages}">${totalPages}</button>`;
        }
    }

    pagesContainer.innerHTML = pagesHTML;

    // Attacher les événements aux boutons de page
    pagesContainer.querySelectorAll('.page-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            currentPageNum = parseInt(btn.dataset.page);
            renderMissions();
        });
    });
}

// Initialiser les événements
function initMissionEvents() {
    // Recherche
    const searchInput = document.getElementById('searchInput');
    let searchTimeout;
    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => filterMissions(), 300);
    });

    // Filtres
    document.getElementById('statusFilter').addEventListener('change', filterMissions);
    document.getElementById('typeFilter').addEventListener('change', filterMissions);
    document.getElementById('facilityFilter').addEventListener('change', filterMissions);
    document.getElementById('departmentFilter').addEventListener('change', filterMissions);

    // Réinitialiser les filtres
    document.getElementById('resetFilters').addEventListener('click', resetAllFilters);

    // Pagination
    document.getElementById('prevPage').addEventListener('click', () => {
        if (currentPageNum > 1) {
            currentPageNum--;
            renderMissions();
        }
    });

    document.getElementById('nextPage').addEventListener('click', () => {
        const totalPages = Math.ceil(filteredMissions.length / itemsPerPage);
        if (currentPageNum < totalPages) {
            currentPageNum++;
            renderMissions();
        }
    });

    // Sélection
    document.getElementById('selectAll').addEventListener('change', (e) => {
        const checkboxes = document.querySelectorAll('.mission-checkbox');
        if (e.target.checked) {
            checkboxes.forEach(cb => {
                cb.checked = true;
                selectedMissions.add(parseInt(cb.dataset.id));
            });
        } else {
            checkboxes.forEach(cb => cb.checked = false);
            selectedMissions.clear();
        }
        updateSelectedRows();
        updateBulkActions();
    });

    // Checkboxes individuels
    document.getElementById('missionsTableBody').addEventListener('change', (e) => {
        if (e.target.classList.contains('mission-checkbox')) {
            const id = parseInt(e.target.dataset.id);
            if (e.target.checked) {
                selectedMissions.add(id);
            } else {
                selectedMissions.delete(id);
                document.getElementById('selectAll').checked = false;
            }
            updateSelectedRows();
            updateBulkActions();
        }
    });

    // Actions groupées
    document.getElementById('bulkExport').addEventListener('click', exportSelectedMissions);
    document.getElementById('bulkDelete').addEventListener('click', deleteSelectedMissions);

    // Modal de création
    document.getElementById('createMissionBtn').addEventListener('click', openMissionModal);
    document.getElementById('closeModal').addEventListener('click', closeMissionModal);
    document.getElementById('cancelMission').addEventListener('click', closeMissionModal);

    // Formulaire
    document.getElementById('missionForm').addEventListener('submit', saveMission);
    document.getElementById('missionModalContent').addEventListener('click', (e) => {
        if (e.target.id === 'missionModalContent') closeMissionModal();
    });

    // Export
    document.getElementById('exportBtn').addEventListener('click', exportAllMissions);

    // Tri
    document.querySelectorAll('.sort-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const field = btn.dataset.sort;
            const direction = currentSort.field === field && currentSort.direction === 'asc' ? 'desc' : 'asc';
            sortMissions(field, direction);
        });
    });
}

// Mettre à jour les lignes sélectionnées
function updateSelectedRows() {
    document.querySelectorAll('#missionsTableBody tr').forEach(row => {
        const id = parseInt(row.dataset.id);
        if (selectedMissions.has(id)) {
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

    if (selectedMissions.size > 0) {
        bulkActions.style.display = 'flex';
        selectedCount.textContent = selectedMissions.size;
    } else {
        bulkActions.style.display = 'none';
    }
}

// Toggle menu ligne
function toggleRowMenu(id) {
    // Fermer tous les autres menus
    document.querySelectorAll('.dropdown-menu').forEach(menu => {
        if (menu.id !== `rowMenu${id}`) {
            menu.parentElement.classList.remove('show');
        }
    });

    const row = document.querySelector(`tr[data-id="${id}"]`);
    const dropdown = row.querySelector('.dropdown');
    dropdown.classList.toggle('show');
}

// Réinitialiser tous les filtres
function resetAllFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('statusFilter').value = '';
    document.getElementById('typeFilter').value = '';
    document.getElementById('facilityFilter').value = '';
    document.getElementById('departmentFilter').value = '';
    filterMissions();
}

// Ouvrir le modal de mission
function openMissionModal(missionId = null) {
    const modal = document.getElementById('missionModal');
    const modalContent = document.getElementById('missionModalContent');
    const title = document.getElementById('modalTitle');
    const form = document.getElementById('missionForm');

    // Reset form
    form.reset();

    if (missionId) {
        // Mode édition
        const mission = window.ARSData.getMissionById(missionId);
        title.textContent = 'Modifier la mission';
        // TODO: Remplir le formulaire avec les données de la mission
    } else {
        // Mode création
        title.textContent = 'Nouvelle mission';
        // Date par défaut
        const today = new Date();
        const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
        document.getElementById('missionStart').value = today.toISOString().split('T')[0];
        document.getElementById('missionEnd').value = nextWeek.toISOString().split('T')[0];
    }

    modal.style.display = 'block';
    setTimeout(() => {
        modal.classList.add('show');
        modalContent.classList.add('show');
    }, 10);
}

// Fermer le modal
function closeMissionModal() {
    const modal = document.getElementById('missionModal');
    const modalContent = document.getElementById('missionModalContent');

    modal.classList.remove('show');
    modalContent.classList.remove('show');

    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
}

// Sauvegarder la mission
function saveMission(e) {
    e.preventDefault();

    const name = document.getElementById('missionName').value;
    const description = document.getElementById('missionDescription').value;
    const type = document.getElementById('missionType').value;
    const facility = document.getElementById('missionFacility').value;
    const start = document.getElementById('missionStart').value;
    const end = document.getElementById('missionEnd').value;

    // Créer une nouvelle mission (simulation)
    const newMission = {
        id: window.ARSData.missions.length + 1,
        name,
        description,
        status: 'PLANNED',
        mission_type: type,
        facility_id: parseInt(facility),
        facility: window.ARSData.getFacilityById(facility),
        evaluation_form_id: parseInt(document.getElementById('missionForm').value) || 1,
        scheduled_start_at: start,
        scheduled_end_at: end,
        started_at: null,
        ended_at: null,
        investigators: [],
        progress: 0,
        current_score: null
    };

    // Ajouter aux données
    window.ARSData.missions.unshift(newMission);

    // Fermer le modal
    closeMissionModal();

    // Rafraîchir
    filterMissions();

    // Notification
    showToast('Mission créée avec succès', 'success');
}

// Démarrer une mission
function startMission(id) {
    const mission = window.ARSData.getMissionById(id);
    if (mission) {
        mission.status = 'RUNNING';
        mission.started_at = new Date().toISOString().split('T')[0];
        filterMissions();
        showToast(`Mission "${mission.name}" démarrée`, 'success');
    }
}

// Modifier une mission
function editMission(id) {
    openMissionModal(id);
}

// Supprimer une mission
function deleteMission(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette mission ?')) {
        const index = window.ARSData.missions.findIndex(m => m.id === id);
        if (index !== -1) {
            window.ARSData.missions.splice(index, 1);
            filterMissions();
            showToast('Mission supprimée', 'success');
        }
    }
}

// Supprimer les missions sélectionnées
function deleteSelectedMissions() {
    if (confirm(`Êtes-vous sûr de vouloir supprimer ${selectedMissions.size} mission(s) ?`)) {
        selectedMissions.forEach(id => {
            const index = window.ARSData.missions.findIndex(m => m.id === id);
            if (index !== -1) {
                window.ARSData.missions.splice(index, 1);
            }
        });
        selectedMissions.clear();
        document.getElementById('selectAll').checked = false;
        filterMissions();
        showToast('Missions supprimées', 'success');
    }
}

// Exporter les missions sélectionnées
function exportSelectedMissions() {
    showToast('Export en cours...', 'info');
    // Simulation d'export
    setTimeout(() => {
        showToast(`${selectedMissions.size} mission(s) exportée(s)`, 'success');
    }, 1000);
}

// Exporter toutes les missions
function exportAllMissions() {
    showToast('Export en cours...', 'info');
    setTimeout(() => {
        showToast('Liste des missions exportée', 'success');
    }, 1000);
}

// Voir le rapport
function viewReport(id) {
    window.location.href = `reports.html?mission=${id}`;
}

// Utilitaires
function getInitials(firstname, lastname) {
    return ((firstname?.charAt(0) || '') + (lastname?.charAt(0) || '')).toUpperCase();
}

function truncateText(text, maxLength) {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
}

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
document.addEventListener('DOMContentLoaded', initMissions);

// Fermer les menus dropdown en cliquant ailleurs
document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown')) {
        document.querySelectorAll('.dropdown.show').forEach(d => d.classList.remove('show'));
    }
});
