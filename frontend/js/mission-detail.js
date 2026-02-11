/**
 * Mission Detail Module - ARS Evaluation Platform
 * Page de détail d'une mission
 */

let currentMission = null;
let missionTimeline = [];

// Initialisation
function initMissionDetail() {
    const session = window.ARSNavigation?.getSession();

    if (!session) {
        window.location.href = 'login.html';
        return;
    }

    // Récupérer l'ID de la mission
    const params = new URLSearchParams(window.location.search);
    const missionId = params.get('id');

    if (!missionId) {
        showToast('ID de mission manquant', 'error');
        window.location.href = 'missions.html';
        return;
    }

    // Charger la mission
    currentMission = window.ARSData.getMissionById(missionId);

    if (!currentMission) {
        showToast('Mission non trouvée', 'error');
        window.location.href = 'missions.html';
        return;
    }

    // Générer le timeline
    generateTimeline();

    // Afficher les détails
    renderMissionDetail();

    // Initialiser les événements
    initMissionDetailEvents();
}

// Générer le timeline d'activité
function generateTimeline() {
    const mission = currentMission;

    missionTimeline = [
        {
            date: mission.scheduled_start_at,
            type: 'info',
            title: 'Mission planifiée',
            description: `Mission "${mission.name}" planifiée du ${window.ARSData.formatDate(mission.scheduled_start_at)} au ${window.ARSData.formatDate(mission.scheduled_end_at)}`
        }
    ];

    if (mission.started_at) {
        missionTimeline.push({
            date: mission.started_at,
            type: 'success',
            title: 'Mission démarrée',
            description: 'La mission a été officiellement démarrée'
        });
    }

    // Ajouter des événements factices pour les missions en cours
    if (mission.status === 'RUNNING') {
        const startDate = new Date(mission.started_at || mission.scheduled_start_at);
        const today = new Date();

        // Ajouter quelques étapes d'évaluation
        missionTimeline.push({
            date: new Date(startDate.getTime() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            type: 'info',
            title: 'Évaluation Gestion et organisation',
            description: 'Domaine "Gestion et organisation" évalué'
        });

        if (mission.progress > 50) {
            missionTimeline.push({
                date: new Date(startDate.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                type: 'info',
                title: 'Évaluation Ressources humaines',
                description: 'Domaine "Ressources humaines" évalué'
            });
        }

        if (mission.progress > 75) {
            missionTimeline.push({
                date: new Date(startDate.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                type: 'warning',
                title: 'Observations requises',
                description: 'Certains critères nécessitent des observations complémentaires'
            });
        }
    }

    if (mission.ended_at) {
        missionTimeline.push({
            date: mission.ended_at,
            type: mission.status === 'COMPLETED' ? 'success' : 'error',
            title: mission.status === 'COMPLETED' ? 'Mission terminée' : 'Mission interrompue',
            description: mission.status === 'COMPLETED'
                ? `La mission s'est terminée avec un score de ${mission.current_score}/4`
                : 'La mission a été interrompue'
        });
    }

    // Trier par date
    missionTimeline.sort((a, b) => new Date(b.date) - new Date(a.date));
}

// Afficher les détails de la mission
function renderMissionDetail() {
    const mission = currentMission;

    // Titre et description
    document.title = `${mission.name} - ARS Evaluation Platform`;
    document.getElementById('missionName').textContent = mission.name;
    document.getElementById('missionDescription').textContent = mission.description || 'Aucune description';

    // Badges
    const typeBadge = document.getElementById('missionTypeBadge');
    const statusBadge = document.getElementById('missionStatusBadge');

    typeBadge.className = `badge ${window.ARSData.getMissionTypeClass(mission.mission_type)}`;
    typeBadge.textContent = window.ARSData.getMissionTypeLabel(mission.mission_type);

    statusBadge.className = `badge ${window.ARSData.getMissionStatusClass(mission.status)}`;
    statusBadge.textContent = window.ARSData.getMissionStatusLabel(mission.status);

    // Actions
    renderMissionActions(mission);

    // Informations générales
    document.getElementById('facilityName').textContent = mission.facility?.name || '-';

    const facility = mission.facility || {};
    const addressParts = [facility.address, facility.zip_code, facility.city].filter(Boolean);
    document.getElementById('facilityAddress').textContent = addressParts.join(', ') || '-';

    document.getElementById('startDate').textContent = window.ARSData.formatDate(mission.scheduled_start_at);
    document.getElementById('endDate').textContent = window.ARSData.formatDate(mission.scheduled_end_at);

    // Durée
    const start = new Date(mission.scheduled_start_at);
    const end = new Date(mission.scheduled_end_at);
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    document.getElementById('duration').textContent = `${days} jour${days > 1 ? 's' : ''}`;

    // Formulaire
    const form = window.ARSData.evaluationForms.find(f => f.id === mission.evaluation_form_id);
    document.getElementById('formName').textContent = form?.name || '-';

    // Date de création (estimée)
    document.getElementById('createdDate').textContent = window.ARSData.formatDate(mission.scheduled_start_at);

    // Progression
    renderProgress(mission);

    // Progression par domaine
    renderDomainsProgress(mission);

    // Investigateurs
    renderInvestigators(mission);

    // Documents
    renderDocuments(mission);

    // Carte établissement
    renderFacilityCard(mission.facility);

    // Timeline
    renderTimeline();
}

// Afficher les actions selon le statut
function renderMissionActions(mission) {
    const container = document.getElementById('missionActions');

    let actions = '';

    if (mission.status === 'PLANNED') {
        actions = `
            <button class="btn btn-outline" onclick="window.location.href='missions.html'">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M15 18l-6-6 6-6"/>
                </svg>
                Annuler
            </button>
            <button class="btn btn-success" onclick="startMissionFromDetail()">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="5 3 19 12 5 21 5 3"/>
                </svg>
                Démarrer la mission
            </button>
        `;
    } else if (mission.status === 'RUNNING') {
        actions = `
            <button class="btn btn-outline" onclick="pauseMission()">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="6" y="4" width="4" height="16"/>
                    <rect x="14" y="4" width="4" height="16"/>
                </svg>
                Pause
            </button>
            <a href="evaluation.html?missionId=${mission.id}" class="btn btn-primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
                Continuer l'évaluation
            </a>
            <button class="btn btn-success" onclick="completeMission()">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3"/>
                </svg>
                Terminer
            </button>
        `;
    } else if (mission.status === 'COMPLETED') {
        actions = `
            <button class="btn btn-outline" onclick="window.location.href='reports.html?mission=${mission.id}'">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                </svg>
                Télécharger le rapport
            </button>
            <button class="btn btn-outline" onclick="duplicateMission()">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="9" y="9" width="13" height="13" rx="2"/>
                    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                </svg>
                Dupliquer
            </button>
        `;
    } else {
        actions = `
            <button class="btn btn-outline" onclick="window.location.href='missions.html'">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M15 18l-6-6 6-6"/>
                </svg>
                Retour
            </button>
        `;
    }

    container.innerHTML = actions;
}

// Afficher la progression
function renderProgress(mission) {
    const progress = mission.progress || 0;
    const score = mission.current_score;

    // Cercle de progression
    const circumference = 2 * Math.PI * 45;
    const offset = circumference - (progress / 100) * circumference;

    document.getElementById('progressCirclePath').style.strokeDashoffset = offset;
    document.getElementById('progressNumber').textContent = progress;

    // Statistiques
    document.getElementById('currentScore').textContent = score ? `${score}/4` : '-';
    document.getElementById('currentScore').className = `progress-stat-value ${score >= 3.5 ? 'success' : score >= 3 ? 'warning' : score ? 'danger' : ''}`;

    // Critères évalués (estimation)
    const totalCriteria = 12; // Valeur fictive
    const evaluatedCriteria = Math.round(totalCriteria * progress / 100);
    document.getElementById('evaluatedCriteria').textContent = `${evaluatedCriteria}/${totalCriteria}`;

    // Preuves vérifiées (estimation)
    const totalProofs = 25; // Valeur fictive
    const checkedProofs = Math.round(totalProofs * progress / 100);
    document.getElementById('checkedProofs').textContent = `${checkedProofs}/${totalProofs}`;

    // Temps passé (estimation)
    const daysSpent = mission.started_at
        ? Math.max(1, Math.ceil((new Date() - new Date(mission.started_at)) / (1000 * 60 * 60 * 24)))
        : 0;
    document.getElementById('timeSpent').textContent = daysSpent > 0 ? `${daysSpent} jour${daysSpent > 1 ? 's' : ''}` : '-';

    // Adapter les boutons d'action rapide
    const startEvalBtn = document.getElementById('startEvalBtn');
    if (mission.status === 'RUNNING') {
        startEvalBtn.onclick = () => window.location.href = `evaluation.html?missionId=${mission.id}`;
        startEvalBtn.querySelector('span').textContent = 'Continuer l\'évaluation';
    } else if (mission.status === 'PLANNED') {
        startEvalBtn.onclick = () => {
            showToast('La mission doit être démarrée d\'abord', 'warning');
        };
        startEvalBtn.disabled = true;
    } else {
        startEvalBtn.style.display = 'none';
    }
}

// Afficher la progression par domaine
function renderDomainsProgress(mission) {
    const container = document.getElementById('domainsProgress');
    const domains = window.ARSData.dataDomains;

    // Simuler une progression différente par domaine
    const baseProgress = mission.progress || 0;
    const variations = [-15, -5, 0, 10, 5];

    container.innerHTML = domains.map((domain, index) => {
        const progress = Math.min(100, Math.max(0, baseProgress + variations[index] || 0));
        const progressClass = progress >= 75 ? 'success' : progress >= 50 ? '' : 'warning';

        return `
            <div class="domain-progress-item">
                <div class="domain-info">
                    <span class="domain-name">${domain.name}</span>
                    <span class="domain-progress">${progress}%</span>
                </div>
                <div class="progress" style="height: 8px;">
                    <div class="progress-bar ${progressClass}" style="width: ${progress}%"></div>
                </div>
            </div>
        `;
    }).join('');
}

// Afficher les investigateurs
function renderInvestigators(mission) {
    const container = document.getElementById('investigatorsList');

    if (!mission.investigators || mission.investigators.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="text-align: center; padding: var(--spacing-4); color: var(--text-muted);">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="display: block; margin: 0 auto var(--spacing-2);">
                    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M16 3.13a4 4 0 010 7.75"/>
                </svg>
                <p style="font-size: var(--text-sm);">Aucun investigateur assigné</p>
            </div>
        `;
        return;
    }

    container.innerHTML = mission.investigators.map(inv => {
        const initials = getInitials(inv.firstname, inv.lastname);
        return `
            <div class="investigator-card">
                <div class="investigator-avatar">${initials}</div>
                <div class="investigator-info">
                    <div class="investigator-name">${inv.firstname} ${inv.lastname}</div>
                    <div class="investigator-role">Investigateur</div>
                </div>
                ${mission.status === 'PLANNED' ? `
                    <button class="investigator-remove" onclick="removeInvestigator(${inv.id})" title="Retirer">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M18 6L6 18M6 6l12 12"/>
                        </svg>
                    </button>
                ` : ''}
            </div>
        `;
    }).join('');
}

// Afficher les documents
function renderDocuments(mission) {
    const container = document.getElementById('documentsList');

    // Pour la démo, pas de documents
    // En production, charger depuis les données
}

// Afficher la carte établissement
function renderFacilityCard(facility) {
    const container = document.getElementById('facilityMiniCard');

    if (!facility) {
        container.innerHTML = '<p style="color: var(--text-muted);">Aucun établissement associé</p>';
        return;
    }

    const scoreClass = facility.last_score >= 3.5 ? 'success' : facility.last_score >= 3 ? 'warning' : 'danger';

    container.innerHTML = `
        <div class="facility-mini-header">
            <div class="facility-mini-icon">
                ${facility.category === 'EH' ?
                    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M5 21V7l8-4 8 4v14M8 21v-2a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>' :
                    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/></svg>'
                }
            </div>
            <div class="facility-mini-info">
                <div class="facility-mini-name">${facility.name}</div>
                <div class="facility-mini-city">${facility.city}</div>
            </div>
        </div>
        <div class="facility-mini-stats">
            <div class="facility-mini-stat">
                <span class="stat-label">Dernier score</span>
                <span class="stat-value ${scoreClass}">${facility.last_score || '-'}/4</span>
            </div>
            <div class="facility-mini-stat">
                <span class="stat-label">Capacité</span>
                <span class="stat-value">${facility.capacity || '-'} lits</span>
            </div>
        </div>
        <a href="facilities.html?id=${facility.id}" class="btn btn-outline btn-sm btn-block" style="margin-top: var(--spacing-3);">
            Voir la fiche établissement
        </a>
    `;
}

// Afficher le timeline
function renderTimeline() {
    const container = document.getElementById('missionTimeline');

    container.innerHTML = missionTimeline.map((event, index) => {
        const icon = getTimelineIcon(event.type);

        return `
            <div class="timeline-item">
                <div class="timeline-marker timeline-${event.type}">
                    ${icon}
                </div>
                <div class="timeline-content">
                    <div class="timeline-date">${window.ARSData.formatDate(event.date, 'long')}</div>
                    <div class="timeline-title">${event.title}</div>
                    <div class="timeline-description">${event.description}</div>
                </div>
            </div>
        `;
    }).join('');
}

// Icone du timeline
function getTimelineIcon(type) {
    const icons = {
        'info': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
        'success': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3"/></svg>',
        'warning': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
        'error': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>'
    };
    return icons[type] || icons['info'];
}

// Initialiser les événements
function initMissionDetailEvents() {
    document.getElementById('startEvalBtn')?.addEventListener('click', () => {
        if (currentMission.status === 'RUNNING') {
            window.location.href = `evaluation.html?missionId=${currentMission.id}`;
        }
    });

    document.getElementById('sendReminderBtn')?.addEventListener('click', () => {
        showToast('Rappel envoyé aux investigateurs', 'success');
    });

    document.getElementById('duplicateMissionBtn')?.addEventListener('click', duplicateMission);
    document.getElementById('duplicateMission')?.addEventListener('click', duplicateMission);

    document.getElementById('addInvestigatorBtn')?.addEventListener('click', () => {
        showToast('Fonctionnalité à venir', 'info');
    });

    document.getElementById('addDocumentBtn')?.addEventListener('click', () => {
        showToast('Fonctionnalité à venir', 'info');
    });

    document.getElementById('editMissionBtn')?.addEventListener('click', () => {
        showToast('Fonctionnalité à venir', 'info');
    });
}

// Actions
function startMissionFromDetail() {
    if (currentMission && confirm(`Démarrer la mission "${currentMission.name}" ?`)) {
        currentMission.status = 'RUNNING';
        currentMission.started_at = new Date().toISOString().split('T')[0];
        currentMission.progress = 0;

        generateTimeline();
        renderMissionDetail();
        showToast('Mission démarrée avec succès', 'success');
    }
}

function pauseMission() {
    showToast('Fonctionnalité de pause à venir', 'info');
}

function completeMission() {
    if (currentMission && confirm(`Terminer la mission "${currentMission.name}" ?`)) {
        currentMission.status = 'COMPLETED';
        currentMission.ended_at = new Date().toISOString().split('T')[0];
        currentMission.progress = 100;

        if (!currentMission.current_score) {
            // Générer un score aléatoire entre 2.5 et 4
            currentMission.current_score = (2.5 + Math.random() * 1.5).toFixed(1);
        }

        generateTimeline();
        renderMissionDetail();
        showToast('Mission terminée avec succès', 'success');
    }
}

function duplicateMission() {
    if (currentMission) {
        showToast('Duplication de mission en cours...', 'info');
        // Simulation
        setTimeout(() => {
            showToast('Mission dupliquée avec succès', 'success');
        }, 1000);
    }
}

function removeInvestigator(id) {
    if (confirm('Retirer cet investigateur de la mission ?')) {
        currentMission.investigators = currentMission.investigators.filter(i => i.id !== id);
        renderInvestigators(currentMission);
        showToast('Investigateur retiré', 'success');
    }
}

// Utilitaires
function getInitials(firstname, lastname) {
    return ((firstname?.charAt(0) || '') + (lastname?.charAt(0) || '')).toUpperCase();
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
document.addEventListener('DOMContentLoaded', initMissionDetail);
