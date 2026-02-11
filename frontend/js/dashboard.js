/**
 * Dashboard Module - ARS Evaluation Platform
 * Logique du tableau de bord
 */

// Données de démonstration pour le dashboard
const dashboardData = {
    stats: {
        totalMissions: 12,
        runningMissions: 5,
        completedMissions: 47,
        plannedMissions: 8
    },
    runningMissions: [
        {
            id: 1,
            name: "Évaluation QSS 2024",
            facility: { id: 1, name: "CHU Ambroise Paré" },
            type: "EVALUATION",
            progress: 75,
            startDate: "2024-01-15",
            endDate: "2024-01-20"
        },
        {
            id: 2,
            name: "Contrôle hygiène",
            facility: { id: 2, name: "Clinique Hartmann" },
            type: "CONTROL",
            progress: 45,
            startDate: "2024-01-10",
            endDate: "2024-01-18"
        },
        {
            id: 3,
            name: "Auto-évaluation sécurité",
            facility: { id: 3, name: "Hôpital Beaujon" },
            type: "AUTO_EVALUATION",
            progress: 90,
            startDate: "2024-01-08",
            endDate: "2024-01-15"
        },
        {
            id: 4,
            name: "Évaluation gestion des risques",
            facility: { id: 4, name: "CHU Raymond Poincaré" },
            type: "EVALUATION",
            progress: 30,
            startDate: "2024-01-12",
            endDate: "2024-01-22"
        },
        {
            id: 5,
            name: "Visite de certification",
            facility: { id: 5, name: "Centre hospitalier de Nanterre" },
            type: "CONTROL",
            progress: 60,
            startDate: "2024-01-14",
            endDate: "2024-01-19"
        }
    ],
    recentEvaluations: [
        {
            id: 101,
            mission: "Évaluation QSS Annuelle",
            facility: "CHU Bicêtre",
            score: 3.4,
            maxScore: 4,
            date: "2024-01-10",
            evaluator: "Marie Martin"
        },
        {
            id: 102,
            mission: "Contrôle qualité",
            facility: "Clinique des Lilas",
            score: 3.8,
            maxScore: 4,
            date: "2024-01-08",
            evaluator: "Pierre Bernard"
        },
        {
            id: 103,
            mission: "Évaluation sécurité patient",
            facility: "Hôpital Saint-Denis",
            score: 2.9,
            maxScore: 4,
            date: "2024-01-05",
            evaluator: "Sophie Petit"
        },
        {
            id: 104,
            mission: "Auto-évaluation hygiène",
            facility: "Centre médico-chirurgical",
            score: 3.6,
            maxScore: 4,
            date: "2024-01-03",
            evaluator: "Jean Dupont"
        }
    ],
    departmentScores: [
        { name: "Hauts-de-Seine", score: 3.42, facilities: 24, evaluations: 18 },
        { name: "Seine-Saint-Denis", score: 3.28, facilities: 31, evaluations: 24 },
        { name: "Val-de-Marne", score: 3.51, facilities: 19, evaluations: 15 },
        { name: "Yvelines", score: 3.35, facilities: 27, evaluations: 21 }
    ],
    alerts: [
        {
            type: "warning",
            title: "Échéance proche",
            message: "3 missions se terminent dans les 48h",
            link: "missions.html?status=RUNNING"
        },
        {
            type: "danger",
            title: "Score critique",
            message: "CHU Saint-Denis : score 2.9/4",
            link: "mission-detail.html?id=103"
        },
        {
            type: "info",
            title: "Nouveau formulaire",
            message: "Formulaire QSS 2024 disponible",
            link: "#"
        }
    ],
    upcomingEvaluations: [
        {
            id: 201,
            facility: "CHU Antoine Béclère",
            date: "2024-01-22",
            type: "EVALUATION"
        },
        {
            id: 202,
            facility: "Clinique du Parc",
            date: "2024-01-25",
            type: "CONTROL"
        },
        {
            id: 203,
            facility: "Hôpital de Cormeilles",
            date: "2024-01-28",
            type: "EVALUATION"
        }
    ],
    chartData: {
        labels: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin"],
        values: [12, 19, 15, 25, 22, 30]
    }
};

// Initialisation du dashboard
function initDashboard() {
    const session = window.ARSNavigation?.getSession();

    if (!session) {
        window.location.href = 'login.html';
        return;
    }

    // Message de bienvenue personnalisé
    updateWelcomeMessage(session.user);

    // Mettre à jour les statistiques
    updateStats();

    // Remplir les différentes sections
    renderRunningMissions();
    renderChart();
    renderRecentEvaluations();
    renderDepartmentScores();
    renderAlerts();
    renderUpcomingEvaluations();

    // Adapter l'affichage selon le rôle
    adaptDashboardForRole(session.user.role);
}

// Message de bienvenue
function updateWelcomeMessage(user) {
    const welcomeEl = document.getElementById('welcomeMessage');
    const hour = new Date().getHours();
    let greeting = 'Bonjour';

    if (hour >= 6 && hour < 12) {
        greeting = 'Bonjour';
    } else if (hour >= 12 && hour < 18) {
        greeting = 'Bon après-midi';
    } else {
        greeting = 'Bonsoir';
    }

    welcomeEl.textContent = `${greeting} ${user.firstname}, voici votre tableau de bord`;
}

// Mettre à jour les statistiques
function updateStats() {
    animateValue('totalMissions', 0, dashboardData.stats.totalMissions, 1000);
    animateValue('runningMissions', 0, dashboardData.stats.runningMissions, 1000);
    animateValue('completedMissions', 0, dashboardData.stats.completedMissions, 1000);
    animateValue('plannedMissions', 0, dashboardData.stats.plannedMissions, 1000);
}

// Animation des valeurs
function animateValue(elementId, start, end, duration) {
    const element = document.getElementById(elementId);
    if (!element) return;

    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            element.textContent = end;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Rendre les missions en cours
function renderRunningMissions() {
    const tbody = document.getElementById('runningMissionsTable');
    if (!tbody) return;

    tbody.innerHTML = dashboardData.runningMissions.map(mission => {
        const typeLabel = getMissionTypeLabel(mission.type);
        const typeClass = getMissionTypeClass(mission.type);

        return `
            <tr>
                <td>
                    <a href="mission-detail.html?id=${mission.id}" style="font-weight: 500; color: var(--primary);">
                        ${mission.name}
                    </a>
                </td>
                <td>${mission.facility.name}</td>
                <td><span class="badge ${typeClass}">${typeLabel}</span></td>
                <td style="width: 150px;">
                    <div class="progress">
                        <div class="progress-bar ${mission.progress >= 75 ? 'success' : mission.progress >= 50 ? '' : 'warning'}"
                             style="width: ${mission.progress}%"></div>
                    </div>
                    <span style="font-size: var(--text-xs); color: var(--text-muted);">${mission.progress}%</span>
                </td>
                <td>
                    <a href="evaluation.html?missionId=${mission.id}" class="btn btn-primary btn-sm">
                        Évaluer
                    </a>
                </td>
            </tr>
        `;
    }).join('');
}

// Rendre le graphique
function renderChart() {
    const chartBars = document.getElementById('chartBars');
    if (!chartBars) return;

    const maxValue = Math.max(...dashboardData.chartData.values);

    chartBars.innerHTML = dashboardData.chartData.values.map((value, index) => {
        const height = (value / maxValue) * 100;
        return `
            <div class="chart-bar" style="height: ${height}%;">
                <div class="chart-bar-value">${value}</div>
            </div>
        `;
    }).join('');
}

// Rendre les évaluations récentes
function renderRecentEvaluations() {
    const container = document.getElementById('recentEvaluations');
    if (!container) return;

    container.innerHTML = dashboardData.recentEvaluations.map(eval => {
        const scorePercent = (eval.score / eval.maxScore) * 100;
        const scoreClass = eval.score >= 3.5 ? 'success' : eval.score >= 3 ? '' : 'danger';

        return `
            <div class="evaluation-item">
                <div class="evaluation-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3zM7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3"/>
                    </svg>
                </div>
                <div class="evaluation-content">
                    <div class="evaluation-title">${eval.mission}</div>
                    <div class="evaluation-facility">${eval.facility}</div>
                </div>
                <div class="evaluation-score">
                    <span class="score-value ${scoreClass}">${eval.score}/${eval.maxScore}</span>
                    <span class="evaluation-date">${formatDate(eval.date)}</span>
                </div>
            </div>
        `;
    }).join('');
}

// Rendre les scores par département
function renderDepartmentScores() {
    const container = document.getElementById('departmentScores');
    if (!container) return;

    container.innerHTML = dashboardData.departmentScores.map(dept => {
        const scorePercent = (dept.score / 4) * 100;
        const scoreClass = dept.score >= 3.5 ? 'success' : dept.score >= 3 ? 'warning' : 'danger';

        return `
            <div class="department-score-item">
                <div class="dept-info">
                    <span class="dept-name">${dept.name}</span>
                    <span class="dept-stats">${dept.evaluations}/${dept.facilities} évalués</span>
                </div>
                <div class="dept-score">
                    <span class="dept-score-value ${scoreClass}">${dept.score}/4</span>
                    <div class="progress" style="width: 60px; height: 6px;">
                        <div class="progress-bar ${scoreClass}" style="width: ${scorePercent}%"></div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Rendre les alertes
function renderAlerts() {
    const container = document.getElementById('alertsList');
    if (!container) return;

    container.innerHTML = dashboardData.alerts.map(alert => {
        const icon = getAlertIcon(alert.type);

        return `
            <div class="alert-item">
                <div class="alert-icon alert-${alert.type}">
                    ${icon}
                </div>
                <div class="alert-content">
                    <div class="alert-title">${alert.title}</div>
                    <div class="alert-message">${alert.message}</div>
                </div>
                <a href="${alert.link}" class="alert-link" aria-label="Voir">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M9 18l6-6-6-6"/>
                    </svg>
                </a>
            </div>
        `;
    }).join('');
}

// Rendre les évaluations à venir
function renderUpcomingEvaluations() {
    const container = document.getElementById('upcomingList');
    if (!container) return;

    container.innerHTML = dashboardData.upcomingEvaluations.map(eval => {
        const daysLeft = getDaysUntil(eval.date);
        const typeClass = eval.type === 'EVALUATION' ? 'primary' : 'warning';

        return `
            <div class="upcoming-item">
                <div class="upcoming-date">
                    <span class="upcoming-day">${formatDay(eval.date)}</span>
                    <span class="upcoming-month">${formatMonth(eval.date)}</span>
                </div>
                <div class="upcoming-content">
                    <div class="upcoming-facility">${eval.facility}</div>
                    <div class="upcoming-type">
                        <span class="badge badge-${typeClass}">${getMissionTypeLabel(eval.type)}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Adapter selon le rôle
function adaptDashboardForRole(role) {
    // Cacher/montrer des éléments selon le rôle
    const quickActions = document.querySelector('.quick-actions');

    if (role === 'INVESTIGATEUR') {
        // Masquer certaines actions pour les investigateurs
        const createBtn = document.querySelector('.page-actions .btn-primary');
        if (createBtn) {
            createBtn.style.display = 'none';
        }
    }

    if (role === 'COORDINATEUR') {
        // Adapter les données pour ne montrer que la zone
        // Pour la démo, on laisse tel quel
    }
}

// Utilitaires
function getMissionTypeLabel(type) {
    const labels = {
        'CONTROL': 'Contrôle',
        'EVALUATION': 'Évaluation',
        'AUTO_EVALUATION': 'Auto-éval'
    };
    return labels[type] || type;
}

function getMissionTypeClass(type) {
    const classes = {
        'CONTROL': 'badge-warning',
        'EVALUATION': 'badge-primary',
        'AUTO_EVALUATION': 'badge-info'
    };
    return classes[type] || 'badge-secondary';
}

function getAlertIcon(type) {
    const icons = {
        'warning': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
        'danger': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
        'info': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
        'success': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3"/></svg>'
    };
    return icons[type] || icons['info'];
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    const options = { day: 'numeric', month: 'short' };
    return date.toLocaleDateString('fr-FR', options);
}

function formatDay(dateStr) {
    const date = new Date(dateStr);
    return date.getDate();
}

function formatMonth(dateStr) {
    const date = new Date(dateStr);
    const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'];
    return months[date.getMonth()];
}

function getDaysUntil(dateStr) {
    const date = new Date(dateStr);
    const today = new Date();
    const diff = date - today;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

// Initialisation au chargement
document.addEventListener('DOMContentLoaded', initDashboard);

// Styles CSS additionnels pour le dashboard
const dashboardStyles = `
    /* Chart CSS */
    .css-chart {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-4);
        padding: var(--spacing-4) 0;
    }

    .chart-bars {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        height: 200px;
        gap: var(--spacing-4);
    }

    .chart-bar {
        flex: 1;
        background: linear-gradient(to top, var(--primary), var(--primary-light));
        border-radius: var(--radius-md) var(--radius-md) 0 0;
        position: relative;
        transition: all var(--transition-normal);
        cursor: pointer;
    }

    .chart-bar:hover {
        opacity: 0.8;
        transform: scaleY(1.02);
    }

    .chart-bar-value {
        position: absolute;
        top: -25px;
        left: 50%;
        transform: translateX(-50%);
        font-size: var(--text-sm);
        font-weight: var(--font-semibold);
        color: var(--primary);
    }

    .chart-labels {
        display: flex;
        justify-content: space-between;
        padding: 0 var(--spacing-2);
    }

    .chart-labels span {
        font-size: var(--text-xs);
        color: var(--text-muted);
        text-align: center;
    }

    /* Evaluation items */
    .evaluations-list {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-4);
    }

    .evaluation-item {
        display: flex;
        align-items: center;
        gap: var(--spacing-4);
        padding: var(--spacing-4);
        background: var(--gray-50);
        border-radius: var(--radius-md);
        transition: all var(--transition-fast);
    }

    .evaluation-item:hover {
        background: var(--gray-100);
    }

    .evaluation-icon {
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--success-light);
        color: var(--success);
        border-radius: var(--radius-md);
    }

    .evaluation-content {
        flex: 1;
    }

    .evaluation-title {
        font-weight: var(--font-medium);
        color: var(--text-primary);
    }

    .evaluation-facility {
        font-size: var(--text-sm);
        color: var(--text-muted);
    }

    .evaluation-score {
        text-align: right;
    }

    .score-value {
        font-size: var(--text-lg);
        font-weight: var(--font-bold);
    }

    .score-value.success {
        color: var(--success);
    }

    .score-value.warning {
        color: var(--warning);
    }

    .score-value.danger {
        color: var(--danger);
    }

    .evaluation-date {
        font-size: var(--text-xs);
        color: var(--text-muted);
    }

    /* Department scores */
    .department-scores {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-4);
    }

    .department-score-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: var(--spacing-3);
        background: var(--gray-50);
        border-radius: var(--radius-md);
    }

    .dept-info {
        display: flex;
        flex-direction: column;
        gap: 2px;
    }

    .dept-name {
        font-weight: var(--font-medium);
        color: var(--text-primary);
    }

    .dept-stats {
        font-size: var(--text-xs);
        color: var(--text-muted);
    }

    .dept-score {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 4px;
    }

    .dept-score-value {
        font-size: var(--text-sm);
        font-weight: var(--font-semibold);
    }

    .dept-score-value.success {
        color: var(--success);
    }

    .dept-score-value.warning {
        color: var(--warning);
    }

    .dept-score-value.danger {
        color: var(--danger);
    }

    /* Alert items */
    .alerts-list {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-3);
    }

    .alert-item {
        display: flex;
        align-items: start;
        gap: var(--spacing-3);
        padding: var(--spacing-3);
        border-radius: var(--radius-md);
        border-left: 3px solid;
    }

    .alert-item.alert-warning {
        background: var(--warning-light);
        border-left-color: var(--warning);
    }

    .alert-item.alert-danger {
        background: var(--danger-light);
        border-left-color: var(--danger);
    }

    .alert-item.alert-info {
        background: var(--info-light);
        border-left-color: var(--info);
    }

    .alert-icon {
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        flex-shrink: 0;
    }

    .alert-icon.alert-warning {
        background: rgba(255, 193, 7, 0.2);
        color: #856404;
    }

    .alert-icon.alert-danger {
        background: rgba(220, 53, 69, 0.2);
        color: #721c24;
    }

    .alert-icon.alert-info {
        background: rgba(23, 162, 184, 0.2);
        color: #0c5460;
    }

    .alert-content {
        flex: 1;
    }

    .alert-title {
        font-weight: var(--font-medium);
        font-size: var(--text-sm);
    }

    .alert-message {
        font-size: var(--text-xs);
        color: var(--text-muted);
        margin-top: 2px;
    }

    .alert-link {
        color: var(--text-muted);
        transition: color var(--transition-fast);
    }

    .alert-link:hover {
        color: var(--primary);
    }

    /* Upcoming items */
    .upcoming-list {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-3);
    }

    .upcoming-item {
        display: flex;
        align-items: center;
        gap: var(--spacing-3);
        padding: var(--spacing-3);
        background: var(--gray-50);
        border-radius: var(--radius-md);
    }

    .upcoming-date {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        width: 48px;
        height: 48px;
        background: var(--primary);
        color: white;
        border-radius: var(--radius-md);
        flex-shrink: 0;
    }

    .upcoming-day {
        font-size: var(--text-xl);
        font-weight: var(--font-bold);
        line-height: 1;
    }

    .upcoming-month {
        font-size: var(--text-xs);
        text-transform: uppercase;
    }

    .upcoming-content {
        flex: 1;
    }

    .upcoming-facility {
        font-weight: var(--font-medium);
        color: var(--text-primary);
    }

    .upcoming-type {
        margin-top: 2px;
    }

    /* Quick actions */
    .quick-actions {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: var(--spacing-3);
    }

    .quick-action {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: var(--spacing-2);
        padding: var(--spacing-4);
        background: var(--gray-50);
        border: 1px solid var(--border);
        border-radius: var(--radius-md);
        color: var(--text-primary);
        text-align: center;
        transition: all var(--transition-fast);
    }

    .quick-action:hover {
        background: var(--primary-light);
        border-color: var(--primary);
        color: var(--primary);
    }

    .quick-action svg {
        color: var(--primary);
    }

    .quick-action span {
        font-size: var(--text-sm);
        font-weight: var(--font-medium);
    }

    /* Btn group */
    .btn-group {
        display: flex;
        gap: 2px;
    }

    .btn-group .btn {
        border-radius: 0;
    }

    .btn-group .btn:first-child {
        border-radius: var(--radius-md) 0 0 var(--radius-md);
    }

    .btn-group .btn:last-child {
        border-radius: 0 var(--radius-md) var(--radius-md) 0;
    }

    .btn-group .btn.active {
        background: var(--primary);
        color: var(--text-white);
        border-color: var(--primary);
    }
`;

// Injecter les styles
const styleSheet = document.createElement('style');
styleSheet.textContent = dashboardStyles;
document.head.appendChild(styleSheet);
