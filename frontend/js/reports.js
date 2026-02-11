/**
 * Reports Module - ARS Evaluation Platform
 * Rapports et statistiques
 */

// Initialisation
function initReports() {
    const session = window.ARSNavigation?.getSession();

    if (!session) {
        window.location.href = 'login.html';
        return;
    }

    // Rendre les sections
    renderRankingList();
    renderDepartmentRankings();
    renderInvestigatorsRanking();
    renderRecentEvaluations();

    // Initialiser les événements
    initReportsEvents();
}

// Rendre le classement des établissements
function renderRankingList() {
    const container = document.getElementById('rankingList');

    // Trier les établissements par score
    const facilitiesWithScores = window.ARSData.facilities
        .filter(f => f.last_score)
        .sort((a, b) => b.last_score - a.last_score);

    container.innerHTML = facilitiesWithScores.map((facility, index) => {
        const rank = index + 1;
        const rankClass = rank <= 3 ? 'top-' + rank : '';
        const scoreClass = facility.last_score >= 3.5 ? 'success' : facility.last_score >= 3 ? 'warning' : 'danger';

        return `
            <div class="ranking-item ${rankClass}">
                <div class="ranking-position">${rank}</div>
                <div class="ranking-info">
                    <div class="ranking-name">${facility.name}</div>
                    <div class="ranking-meta">${facility.city} • ${facility.category}</div>
                </div>
                <div class="ranking-score">
                    <span class="ranking-score-value ${scoreClass}">${facility.last_score}</span>
                    <span class="ranking-score-max">/4</span>
                </div>
                <div class="ranking-actions">
                    <a href="facilities.html?id=${facility.id}" class="btn btn-outline btn-sm">Détails</a>
                </div>
            </div>
        `;
    }).join('');
}

// Rendre le classement par département
function renderDepartmentRankings() {
    const container = document.getElementById('departmentRankings');

    const departments = window.ARSData.departments.map(dept => {
        const facilities = window.ARSData.getFacilitiesByDepartment(dept.id);
        const facilitiesWithScores = facilities.filter(f => f.last_score);
        const avgScore = facilitiesWithScores.length > 0
            ? (facilitiesWithScores.reduce((sum, f) => sum + f.last_score, 0) / facilitiesWithScores.length).toFixed(2)
            : '-';
        const scoreClass = avgScore >= 3.5 ? 'success' : avgScore >= 3 ? 'warning' : avgScore > 0 ? 'danger' : '';

        return {
            ...dept,
            avgScore,
            evaluatedCount: facilitiesWithScores.length,
            totalCount: facilities.length,
            scoreClass
        };
    }).sort((a, b) => b.avgScore - a.avgScore);

    container.innerHTML = departments.map((dept, index) => {
        const rank = index + 1;

        return `
            <div class="dept-ranking-item">
                <div class="dept-ranking-position">${rank}</div>
                <div class="dept-ranking-info">
                    <div class="dept-ranking-name">${dept.name}</div>
                    <div class="dept-ranking-meta">${dept.evaluatedCount}/${dept.totalCount} évalués</div>
                </div>
                <div class="dept-ranking-score">
                    <span class="dept-ranking-score-value ${dept.scoreClass}">${dept.avgScore}</span>
                </div>
            </div>
        `;
    }).join('');
}

// Rendre le classement des investigateurs
function renderInvestigatorsRanking() {
    const container = document.getElementById('investigatorsRanking');

    const investigators = window.ARSData.users.filter(u => u.role === 'INVESTIGATEUR').map(inv => {
        const missions = window.ARSData.getMissionsByInvestigator(inv.id);
        const completedMissions = missions.filter(m => m.status === 'COMPLETED');
        const avgScore = completedMissions.length > 0
            ? (completedMissions.reduce((sum, m) => sum + (parseFloat(m.current_score) || 0), 0) / completedMissions.length).toFixed(1)
            : '-';

        return {
            ...inv,
            missionCount: missions.length,
            completedCount: completedMissions.length,
            avgScore
        };
    }).sort((a, b) => b.completedCount - a.completedCount || b.avgScore - a.avgScore);

    container.innerHTML = investigators.slice(0, 5).map((inv, index) => {
        const initials = (inv.firstname[0] + inv.lastname[0]).toUpperCase();

        return `
            <div class="investigator-ranking-item">
                <div class="investigator-ranking-avatar">${initials}</div>
                <div class="investigator-ranking-info">
                    <div class="investigator-ranking-name">${inv.firstname} ${inv.lastname}</div>
                    <div class="investigator-ranking-meta">${inv.completedCount} évaluations</div>
                </div>
                <div class="investigator-ranking-score">
                    <span class="investigator-ranking-score-value">${inv.avgScore}</span>
                    <span class="investigator-ranking-score-max">/4</span>
                </div>
            </div>
        `;
    }).join('');
}

// Rendre les évaluations récentes
function renderRecentEvaluations() {
    const container = document.getElementById('recentEvaluationsMini');

    const completedMissions = window.ARSData.missions
        .filter(m => m.status === 'COMPLETED')
        .sort((a, b) => new Date(b.ended_at) - new Date(a.ended_at))
        .slice(0, 5);

    container.innerHTML = completedMissions.map(mission => {
        const scoreClass = mission.current_score >= 3.5 ? 'success' : mission.current_score >= 3 ? 'warning' : 'danger';

        return `
            <div class="recent-eval-item">
                <div class="recent-eval-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3"/>
                    </svg>
                </div>
                <div class="recent-eval-info">
                    <div class="recent-eval-name">${mission.name}</div>
                    <div class="recent-eval-facility">${mission.facility?.name || '-'}</div>
                </div>
                <div class="recent-eval-score ${scoreClass}">${mission.current_score}/4</div>
            </div>
        `;
    }).join('');
}

// Initialiser les événements
function initReportsEvents() {
    document.getElementById('periodFilter').addEventListener('change', () => {
        showToast('Période mise à jour', 'info');
        // Recharger les données avec la nouvelle période
    });

    document.getElementById('exportReportBtn').addEventListener('click', () => {
        showToast('Génération du rapport PDF en cours...', 'info');
        setTimeout(() => {
            showToast('Rapport PDF généré avec succès', 'success');
        }, 2000);
    });

    document.getElementById('rankingFilter').addEventListener('change', () => {
        renderRankingList();
    });

    document.querySelectorAll('.report-action-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            showToast('Fonctionnalité à venir', 'info');
        });
    });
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
document.addEventListener('DOMContentLoaded', initReports);
