/**
 * Facilities Module - ARS Evaluation Platform
 * Gestion des établissements de santé
 */

let filteredFacilities = [...window.ARSData.facilities];
let currentView = 'grid'; // 'grid' or 'list'

// Initialisation
function initFacilities() {
    const session = window.ARSNavigation?.getSession();

    if (!session) {
        window.location.href = 'login.html';
        return;
    }

    // Remplir les filtres
    populateAreaFilter();
    populateDepartmentInForm();

    // Appliquer les filtres de l'URL
    applyUrlFilters();

    // Rendre les établissements
    renderFacilities();

    // Initialiser les événements
    initFacilityEvents();
}

// Appliquer les filtres de l'URL
function applyUrlFilters() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if (id) {
        const facility = window.ARSData.getFacilityById(id);
        if (facility) {
            // Ouvrir le modal de détail
            openFacilityDetail(facility.id);
        }
    }
}

// Remplir le filtre de zone
function populateAreaFilter() {
    const select = document.getElementById('areaFilter');
    const areas = window.ARSData.healthAreas;

    select.innerHTML = '<option value="">Toutes les zones</option>' +
        areas.map(a => `<option value="${a.id}">${a.name}</option>`).join('');

    // Mise à jour dynamique selon département
    document.getElementById('departmentFilter').addEventListener('change', (e) => {
        const deptId = e.target.value;
        if (deptId) {
            const deptAreas = areas.filter(a => a.department_id === parseInt(deptId));
            select.innerHTML = '<option value="">Toutes les zones</option>' +
                deptAreas.map(a => `<option value="${a.id}">${a.name}</option>`).join('');
        } else {
            populateAreaFilter();
        }
    });
}

// Remplir le département dans le formulaire
function populateDepartmentInForm() {
    const deptSelect = document.getElementById('facilityDepartment');
    const areaSelect = document.getElementById('facilityArea');

    deptSelect.addEventListener('change', (e) => {
        const deptId = parseInt(e.target.value);
        if (deptId) {
            const areas = window.ARSData.healthAreas.filter(a => a.department_id === deptId);
            areaSelect.innerHTML = '<option value="">Sélectionner...</option>' +
                areas.map(a => `<option value="${a.id}">${a.name}</option>`).join('');
        } else {
            areaSelect.innerHTML = '<option value="">Sélectionner...</option>';
        }
    });
}

// Filtrer les établissements
function filterFacilities() {
    const search = document.getElementById('searchInput').value.toLowerCase().trim();
    const department = document.getElementById('departmentFilter').value;
    const area = document.getElementById('areaFilter').value;
    const category = document.getElementById('categoryFilter').value;
    const type = document.getElementById('typeFilter').value;
    const status = document.getElementById('statusFilter').value;

    filteredFacilities = window.ARSData.facilities.filter(facility => {
        // Recherche
        if (search) {
            const searchMatch =
                facility.name.toLowerCase().includes(search) ||
                facility.city?.toLowerCase().includes(search) ||
                facility.zip_code?.includes(search);
            if (!searchMatch) return false;
        }

        // Département
        if (department) {
            const deptFacilities = window.ARSData.getFacilitiesByDepartment(department);
            if (!deptFacilities.find(f => f.id === facility.id)) return false;
        }

        // Zone de santé
        if (area && facility.health_area_id !== parseInt(area)) return false;

        // Catégorie
        if (category && facility.category !== category) return false;

        // Type
        if (type) {
            const isPublic = type === 'public';
            if (facility.is_public !== isPublic) return false;
        }

        // Statut (score)
        if (status) {
            if (status === 'evaluated' && !facility.last_score) return false;
            if (status === 'pending' && facility.last_score) return false;
            if (status === 'critical' && facility.last_score >= 3) return false;
        }

        return true;
    });

    renderFacilities();
    updateStats();
}

// Rendre les établissements
function renderFacilities() {
    if (currentView === 'grid') {
        renderGridView();
    } else {
        renderTableView();
    }
}

// Vue grille
function renderGridView() {
    const container = document.getElementById('facilityGrid');

    if (filteredFacilities.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1/-1; text-align: center; padding: var(--spacing-12);">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="color: var(--text-muted); display: block; margin: 0 auto var(--spacing-4);">
                    <path d="M3 21h18M5 21V7l8-4 8 4v14M8 21v-2a2 2 0 012-2h4a2 2 0 012 2v2"/>
                </svg>
                <h3 style="color: var(--text-primary);">Aucun établissement trouvé</h3>
                <p style="color: var(--text-muted); margin-top: var(--spacing-2);">Essayez de modifier vos critères de recherche</p>
                <button class="btn btn-primary" onclick="resetAllFilters()" style="margin-top: var(--spacing-4);">
                    Réinitialiser les filtres
                </button>
            </div>
        `;
        return;
    }

    container.innerHTML = filteredFacilities.map(facility => {
        const scoreClass = getScoreClass(facility.last_score);
        const area = window.ARSData.getHealthAreaById(facility.health_area_id);
        const dept = area ? window.ARSData.getDepartmentById(area.department_id) : null;

        return `
            <div class="facility-card" onclick="openFacilityDetail(${facility.id})">
                <div class="facility-card-header">
                    <div class="facility-card-header-content">
                        <div class="facility-card-icon ${facility.is_public ? 'public' : 'private'}">
                            ${facility.category === 'EH' ?
                                '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M5 21V7l8-4 8 4v14M8 21v-2a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>' :
                                '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/></svg>'
                            }
                        </div>
                        <div>
                            <div class="facility-card-title">${facility.name}</div>
                            <div class="facility-card-category">${facility.category} - ${facility.is_public ? 'Public' : 'Privé'}</div>
                        </div>
                    </div>
                    <span class="facility-card-type">${facility.is_public ? 'Public' : 'Privé'}</span>
                </div>

                <div class="facility-card-body">
                    <div class="facility-info">
                        <div class="facility-info-row">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                            </svg>
                            <span>${facility.city || '-'} (${facility.zip_code || '-'})</span>
                        </div>
                        <div class="facility-info-row">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M3 21h18M5 21V7l8-4 8 4v14M8 21v-2a2 2 0 012-2h4a2 2 0 012 2v2"/>
                            </svg>
                            <span>${dept?.name || '-'} / ${area?.name || '-'}</span>
                        </div>
                        <div class="facility-info-row">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M4 19.5A2.5 2.5 0 016.5 17H20"/>
                                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>
                            </svg>
                            <span>${facility.capacity || '-'} lits</span>
                        </div>
                    </div>
                </div>

                <div class="facility-card-footer">
                    <div class="facility-score">
                        <div class="facility-score-value ${scoreClass}">${facility.last_score || '-'}/4</div>
                        <div class="facility-score-label">
                            ${facility.last_evaluation ? 'Évalué le ' + window.ARSData.formatDate(facility.last_evaluation, 'short') : 'Non évalué'}
                        </div>
                    </div>
                    <div class="facility-actions">
                        <button class="btn btn-sm btn-outline" onclick="event.stopPropagation(); createMissionForFacility(${facility.id})">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                                <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                            </svg>
                            Évaluer
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    updatePagination();
}

// Vue tableau
function renderTableView() {
    const tbody = document.getElementById('facilitiesTableBody');

    tbody.innerHTML = filteredFacilities.map(facility => {
        const scoreClass = getScoreClass(facility.last_score);
        const area = window.ARSData.getHealthAreaById(facility.health_area_id);
        const dept = area ? window.ARSData.getDepartmentById(area.department_id) : null;

        return `
            <tr>
                <td>
                    <div style="display: flex; align-items: center; gap: var(--spacing-2);">
                        <div class="facility-icon-small ${facility.is_public ? 'public' : 'private'}">
                            ${facility.category === 'EH' ?
                                '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M5 21V7l8-4 8 4v14M8 21v-2a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>' :
                                '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/></svg>'
                            }
                        </div>
                        <a href="#" onclick="openFacilityDetail(${facility.id}); return false;" style="font-weight: 500; color: var(--primary);">
                            ${facility.name}
                        </a>
                    </div>
                </td>
                <td><span class="badge badge-secondary">${facility.category}</span></td>
                <td>
                    <span class="badge ${facility.is_public ? 'badge-info' : 'badge-warning'}">
                        ${facility.is_public ? 'Public' : 'Privé'}
                    </span>
                </td>
                <td>${facility.city || '-'}</td>
                <td>${dept?.name || '-'}</td>
                <td>${area?.name || '-'}</td>
                <td>
                    <span class="facility-score-value ${scoreClass}">${facility.last_score || '-'}/4</span>
                </td>
                <td>
                    ${facility.last_evaluation ? window.ARSData.formatDate(facility.last_evaluation, 'short') : '-'}
                </td>
                <td>
                    <div class="btn-group">
                        <button class="btn btn-outline btn-sm" onclick="openFacilityDetail(${facility.id})" title="Voir">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                                <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                            </svg>
                        </button>
                        <button class="btn btn-outline btn-sm" onclick="event.stopPropagation(); createMissionForFacility(${facility.id})" title="Évaluer">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                                <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                            </svg>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    updatePagination();
}

// Classe de score
function getScoreClass(score) {
    if (!score) return '';
    if (score >= 3.5) return 'success';
    if (score >= 3) return 'warning';
    return 'danger';
}

// Mettre à jour les statistiques
function updateStats() {
    const filtered = filteredFacilities;

    document.getElementById('totalFacilities').textContent = filtered.length;
    document.getElementById('publicFacilities').textContent = filtered.filter(f => f.is_public).length;
    document.getElementById('privateFacilities').textContent = filtered.filter(f => !f.is_public).length;
    document.getElementById('criticalFacilities').textContent = filtered.filter(f => f.last_score && f.last_score < 3).length;
}

// Mettre à jour la pagination
function updatePagination() {
    document.getElementById('showingFrom').textContent = filteredFacilities.length > 0 ? 1 : 0;
    document.getElementById('showingTo').textContent = filteredFacilities.length;
    document.getElementById('showingTotal').textContent = filteredFacilities.length;

    const hasResults = filteredFacilities.length > 0;
    document.getElementById('prevPage').disabled = true;
    document.getElementById('nextPage').disabled = true;

    // Pagination pages vide (tout affiché)
    document.getElementById('paginationPages').innerHTML = hasResults ?
        '<button class="page-btn active">1</button>' : '';
}

// Ouvrir le détail d'un établissement
function openFacilityDetail(id) {
    const facility = window.ARSData.getFacilityById(id);
    if (!facility) return;

    const area = window.ARSData.getHealthAreaById(facility.health_area_id);
    const dept = area ? window.ARSData.getDepartmentById(area.department_id) : null;
    const scoreClass = getScoreClass(facility.last_score);

    // Missions associées
    const facilityMissions = window.ARSData.missions.filter(m => m.facility_id === id);

    const modal = document.getElementById('facilityModal');
    const modalContent = document.getElementById('facilityModalContent');
    const modalBody = document.getElementById('facilityModalBody');
    const modalFooter = document.getElementById('facilityModalFooter');

    document.getElementById('modalTitle').textContent = facility.name;

    modalBody.innerHTML = `
        <div class="facility-detail">
            <div class="facility-detail-header">
                <div class="facility-detail-icon ${facility.is_public ? 'public' : 'private'}">
                    ${facility.category === 'EH' ?
                        '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M5 21V7l8-4 8 4v14M8 21v-2a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>' :
                        '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/></svg>'
                    }
                </div>
                <div>
                    <div class="facility-detail-name">${facility.name}</div>
                    <div class="facility-detail-meta">
                        <span class="badge badge-secondary">${facility.category}</span>
                        <span class="badge ${facility.is_public ? 'badge-info' : 'badge-warning'}">${facility.is_public ? 'Public' : 'Privé'}</span>
                    </div>
                </div>
            </div>

            <div class="facility-detail-grid">
                <div class="facility-detail-section">
                    <h4 class="facility-detail-section-title">Informations</h4>
                    <div class="facility-detail-info">
                        <div class="facility-detail-row">
                            <span class="label">Adresse</span>
                            <span class="value">${facility.address || '-'} ${facility.zip_code || ''} ${facility.city || ''}</span>
                        </div>
                        <div class="facility-detail-row">
                            <span class="label">Code FINESS</span>
                            <span class="value">${facility.code_finess || '-'}</span>
                        </div>
                        <div class="facility-detail-row">
                            <span class="label">Département</span>
                            <span class="value">${dept?.name || '-'}</span>
                        </div>
                        <div class="facility-detail-row">
                            <span class="label">Zone de santé</span>
                            <span class="value">${area?.name || '-'}</span>
                        </div>
                        <div class="facility-detail-row">
                            <span class="label">Capacité</span>
                            <span class="value">${facility.capacity || '-'} lits</span>
                        </div>
                        <div class="facility-detail-row">
                            <span class="label">Téléphone</span>
                            <span class="value">${facility.phone || '-'}</span>
                        </div>
                        <div class="facility-detail-row">
                            <span class="label">Email</span>
                            <span class="value">${facility.email || '-'}</span>
                        </div>
                    </div>
                </div>

                <div class="facility-detail-section">
                    <h4 class="facility-detail-section-title">Dernière évaluation</h4>
                    <div class="facility-detail-score">
                        <div class="score-circle ${scoreClass}">
                            <span class="score-value">${facility.last_score || '-'}</span>
                            <span class="score-max">/4</span>
                        </div>
                        <div class="score-details">
                            ${facility.last_evaluation ? `
                                <div class="score-date">Évalué le ${window.ARSData.formatDate(facility.last_evaluation, 'long')}</div>
                                <div class="score-status ${scoreClass}">${getScoreLabel(facility.last_score)}</div>
                            ` : `
                                <div class="score-status text-muted">Non évalué</div>
                                <button class="btn btn-primary btn-sm" onclick="closeFacilityDetail(); createMissionForFacility(${facility.id})" style="margin-top: var(--spacing-2);">
                                    Lancer une évaluation
                                </button>
                            `}
                        </div>
                    </div>
                </div>
            </div>

            ${facilityMissions.length > 0 ? `
                <div class="facility-detail-section">
                    <h4 class="facility-detail-section-title">Missions associées (${facilityMissions.length})</h4>
                    <div class="facility-missions-list">
                        ${facilityMissions.slice(0, 5).map(mission => {
                            const statusClass = window.ARSData.getMissionStatusClass(mission.status);
                            return `
                                <div class="facility-mission-item">
                                    <a href="mission-detail.html?id=${mission.id}" class="facility-mission-name">${mission.name}</a>
                                    <span class="badge ${statusClass}">${window.ARSData.getMissionStatusLabel(mission.status)}</span>
                                    <span class="facility-mission-date">${window.ARSData.formatDate(mission.scheduled_start_at, 'short')}</span>
                                </div>
                            `;
                        }).join('')}
                        ${facilityMissions.length > 5 ? `
                            <a href="missions.html?facility=${facility.id}" class="view-all-link">
                                Voir toutes les missions →
                            </a>
                        ` : ''}
                    </div>
                </div>
            ` : ''}
        </div>
    `;

    modalFooter.innerHTML = `
        <button class="btn btn-outline" onclick="closeFacilityDetail()">Fermer</button>
        <button class="btn btn-primary" onclick="closeFacilityDetail(); createMissionForFacility(${facility.id})">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
            Nouvelle évaluation
        </button>
        <button class="btn btn-outline" onclick="closeFacilityDetail(); editFacility(${facility.id})">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
            Modifier
        </button>
    `;

    modal.style.display = 'block';
    setTimeout(() => {
        modal.classList.add('show');
        modalContent.classList.add('show');
    }, 10);
}

// Fermer le modal de détail
function closeFacilityDetail() {
    const modal = document.getElementById('facilityModal');
    const modalContent = document.getElementById('facilityModalContent');

    modal.classList.remove('show');
    modalContent.classList.remove('show');

    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
}

// Libellé de score
function getScoreLabel(score) {
    if (!score) return 'Non évalué';
    if (score >= 4) return 'Excellence';
    if (score >= 3) return 'Conforme';
    if (score >= 2) return 'Partiellement conforme';
    return 'Non conforme';
}

// Créer une mission pour un établissement
function createMissionForFacility(id) {
    window.location.href = `missions.html?action=create&facility=${id}`;
}

// Modifier un établissement
function editFacility(id) {
    showToast('Fonctionnalité de modification à venir', 'info');
}

// Réinitialiser tous les filtres
function resetAllFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('departmentFilter').value = '';
    document.getElementById('areaFilter').value = '';
    document.getElementById('categoryFilter').value = '';
    document.getElementById('typeFilter').value = '';
    document.getElementById('statusFilter').value = '';
    filterFacilities();
}

// Initialiser les événements
function initFacilityEvents() {
    // Recherche
    const searchInput = document.getElementById('searchInput');
    let searchTimeout;
    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(filterFacilities, 300);
    });

    // Filtres
    document.getElementById('departmentFilter').addEventListener('change', filterFacilities);
    document.getElementById('areaFilter').addEventListener('change', filterFacilities);
    document.getElementById('categoryFilter').addEventListener('change', filterFacilities);
    document.getElementById('typeFilter').addEventListener('change', filterFacilities);
    document.getElementById('statusFilter').addEventListener('change', filterFacilities);

    // Réinitialiser
    document.getElementById('resetFilters').addEventListener('click', resetAllFilters);

    // Toggle vue
    document.getElementById('viewToggle').addEventListener('click', () => {
        currentView = currentView === 'grid' ? 'list' : 'grid';

        const grid = document.getElementById('facilityGrid');
        const table = document.getElementById('facilityTableView');

        if (currentView === 'grid') {
            grid.style.display = 'grid';
            table.style.display = 'none';
            document.getElementById('viewToggle').innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
                    <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
                </svg>
                Vue grille
            `;
        } else {
            grid.style.display = 'none';
            table.style.display = 'block';
            document.getElementById('viewToggle').innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                    <path d="M3 9h18M3 15h18"/>
                </svg>
                Vue liste
            `;
        }

        renderFacilities();
    });

    // Ajouter établissement
    document.getElementById('addFacilityBtn').addEventListener('click', openCreateModal);
    document.getElementById('closeCreateModal').addEventListener('click', closeCreateModal);
    document.getElementById('cancelFacility').addEventListener('click', closeCreateModal);
    document.getElementById('facilityForm').addEventListener('submit', saveFacility);

    // Modal backdrop
    document.getElementById('facilityModalContent').addEventListener('click', (e) => {
        if (e.target.id === 'facilityModalContent') closeFacilityDetail();
    });

    document.getElementById('createFacilityModalContent').addEventListener('click', (e) => {
        if (e.target.id === 'createFacilityModalContent') closeCreateModal();
    });
}

// Modal de création
function openCreateModal() {
    const modal = document.getElementById('createFacilityModal');
    const modalContent = document.getElementById('createFacilityModalContent');

    document.getElementById('facilityForm').reset();

    modal.style.display = 'block';
    setTimeout(() => {
        modal.classList.add('show');
        modalContent.classList.add('show');
    }, 10);
}

function closeCreateModal() {
    const modal = document.getElementById('createFacilityModal');
    const modalContent = document.getElementById('createFacilityModalContent');

    modal.classList.remove('show');
    modalContent.classList.remove('show');

    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
}

// Sauvegarder l'établissement
function saveFacility(e) {
    e.preventDefault();

    const name = document.getElementById('facilityName').value;
    const category = document.getElementById('facilityCategory').value;
    const isPublic = document.getElementById('facilityType').value === 'true';

    const newFacility = {
        id: window.ARSData.facilities.length + 1,
        name,
        category,
        is_public: isPublic,
        code_finess: document.getElementById('facilityCode').value,
        address: document.getElementById('facilityAddress').value,
        zip_code: document.getElementById('facilityZip').value,
        city: document.getElementById('facilityCity').value,
        phone: document.getElementById('facilityPhone').value,
        email: document.getElementById('facilityEmail').value,
        capacity: parseInt(document.getElementById('facilityCapacity').value) || null,
        health_area_id: parseInt(document.getElementById('facilityArea').value) || null,
        last_score: null,
        last_evaluation: null
    };

    window.ARSData.facilities.push(newFacility);

    closeCreateModal();
    filterFacilities();
    showToast('Établissement créé avec succès', 'success');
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
document.addEventListener('DOMContentLoaded', initFacilities);
