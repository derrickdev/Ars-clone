/**
 * Evaluation Module - ARS Evaluation Platform
 * Interface d'évaluation des critères
 */

// État de l'évaluation
let currentMission = null;
let currentDomainId = 1;
let currentCriteriaIndex = 0;
let evaluationScores = {}; // { criteriaId: { score: number, observations: string, proofs: Set<number> } }

// Initialisation
function initEvaluation() {
    const session = window.ARSNavigation?.getSession();

    if (!session) {
        window.location.href = 'login.html';
        return;
    }

    // Récupérer l'ID de la mission
    const params = new URLSearchParams(window.location.search);
    const missionId = params.get('missionId');

    if (missionId) {
        currentMission = window.ARSData.getMissionById(missionId);
    }

    // Utiliser une mission par défaut
    if (!currentMission) {
        currentMission = window.ARSData.missions.find(m => m.status === 'RUNNING') || window.ARSData.missions[0];
    }

    // Initialiser les scores d'évaluation
    initializeEvaluationScores();

    // Rendre l'interface
    renderMissionInfo();
    renderEvaluationTree();
    renderCriteriaList();

    // Initialiser les événements
    initEvaluationEvents();
}

// Initialiser les scores d'évaluation
function initializeEvaluationScores() {
    const domains = window.ARSData.dataDomains;

    domains.forEach(domain => {
        domain.data_norms.forEach(norm => {
            norm.data_criterias.forEach(criteria => {
                evaluationScores[criteria.id] = {
                    score: null,
                    observations: '',
                    proofs: new Set()
                };
            });
        });
    });
}

// Rendre les infos de la mission
function renderMissionInfo() {
    document.getElementById('missionName').textContent = currentMission.name;
    document.getElementById('missionFacility').textContent = currentMission.facility?.name || '-';

    // Progression
    const progress = currentMission.progress || 0;
    document.getElementById('missionProgressBar').style.width = progress + '%';
    document.getElementById('missionProgressText').textContent = progress + '%';
}

// Rendre l'arborescence d'évaluation
function renderEvaluationTree() {
    const container = document.getElementById('evaluationTree');
    const domains = window.ARSData.dataDomains;

    container.innerHTML = domains.map(domain => {
        const totalCriteria = countDomainCriteria(domain);
        const evaluatedCriteria = countEvaluatedCriteria(domain);
        const isCurrent = domain.id === currentDomainId;

        return `
            <div class="tree-item ${isCurrent ? 'active' : ''}" data-domain="${domain.id}">
                <div class="tree-header" onclick="selectDomain(${domain.id})">
                    <svg class="tree-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M9 18l6-6-6-6"/>
                    </svg>
                    <span class="tree-label">${domain.name}</span>
                    <span class="tree-badge">${evaluatedCriteria}/${totalCriteria}</span>
                </div>
            </div>
        `;
    }).join('');
}

// Compter les critères d'un domaine
function countDomainCriteria(domain) {
    let count = 0;
    domain.data_norms.forEach(norm => {
        count += norm.data_criterias.length;
    });
    return count;
}

// Compter les critères évalués d'un domaine
function countEvaluatedCriteria(domain) {
    let count = 0;
    domain.data_norms.forEach(norm => {
        norm.data_criterias.forEach(criteria => {
            if (evaluationScores[criteria.id]?.score !== null) {
                count++;
            }
        });
    });
    return count;
}

// Sélectionner un domaine
function selectDomain(domainId) {
    currentDomainId = domainId;
    currentCriteriaIndex = 0;

    const domain = window.ARSData.dataDomains.find(d => d.id === domainId);

    // Mettre à jour le titre
    document.getElementById('currentDomainTitle').textContent = domain.name;
    document.getElementById('currentDomainDescription').textContent = domain.description;

    // Mettre à jour l'arbre
    renderEvaluationTree();

    // Rendre les critères
    renderCriteriaList();
}

// Rendre la liste des critères
function renderCriteriaList() {
    const container = document.getElementById('criteriaList');
    const domain = window.ARSData.dataDomains.find(d => d.id === currentDomainId);

    if (!domain) return;

    let allCriteria = [];
    domain.data_norms.forEach(norm => {
        norm.data_criterias.forEach(criteria => {
            allCriteria.push({
                ...criteria,
                norm_name: norm.name,
                domain_id: domain.id
            });
        });
    });

    container.innerHTML = allCriteria.map((criteria, index) => {
        const scoreData = evaluationScores[criteria.id];
        const categoryClass = getCategoryClass(criteria.criteria_category);
        const categoryLabel = window.ARSData.getCriteriaCategoryLabel(criteria.criteria_category);
        const checkedProofs = scoreData?.proofs?.size || 0;
        const totalProofs = criteria.proofs?.length || 0;

        // Calculer le score suggéré
        let suggestedScore = 0;
        if (checkedProofs === 0) suggestedScore = 0;
        else if (checkedProofs === totalProofs) suggestedScore = 1;
        else suggestedScore = 0.5;

        return `
            <div class="criteria-card" data-criteria="${criteria.id}" style="${index === currentCriteriaIndex ? 'border-color: var(--primary);' : ''}">
                <div class="criteria-header">
                    <div class="criteria-header-left">
                        <div class="criteria-number">Critère ${criteria.id}</div>
                        <div class="criteria-title">${criteria.name}</div>
                    </div>
                    <span class="badge ${categoryClass}">${categoryLabel}</span>
                </div>
                <div class="criteria-description">${criteria.description}</div>

                <div class="criteria-body">
                    <div class="proofs-list">
                        <div class="proofs-header">
                            <span>Preuves à vérifier (${checkedProofs}/${totalProofs})</span>
                        </div>
                        ${criteria.proofs.map(proof => {
                            const isChecked = scoreData?.proofs?.has(proof.id);
                            return `
                                <label class="proof-item ${isChecked ? 'checked' : ''}">
                                    <input type="checkbox" class="proof-checkbox"
                                           data-criteria="${criteria.id}" data-proof="${proof.id}"
                                           ${isChecked ? 'checked' : ''}>
                                    <div class="proof-content">
                                        <div class="proof-name">${proof.name}</div>
                                        ${proof.description ? `<div class="proof-description">${proof.description}</div>` : ''}
                                    </div>
                                </label>
                            `;
                        }).join('')}
                    </div>
                </div>

                <div class="criteria-footer">
                    <div class="score-selector">
                        <label>Score du critère</label>
                        <div class="score-buttons">
                            <button type="button" class="score-btn ${scoreData?.score === 0 ? 'active' : ''}"
                                    onclick="setCriteriaScore(${criteria.id}, 0)">0</button>
                            <button type="button" class="score-btn ${scoreData?.score === 0.5 ? 'active' : ''}"
                                    onclick="setCriteriaScore(${criteria.id}, 0.5)">0.5</button>
                            <button type="button" class="score-btn ${scoreData?.score === 1 ? 'active' : ''}"
                                    onclick="setCriteriaScore(${criteria.id}, 1)">1</button>
                        </div>
                    </div>
                    <div class="suggested-score">
                        <span class="suggested-label">Score suggéré:</span>
                        <span class="suggested-value" id="suggested-${criteria.id}">${suggestedScore}</span>
                    </div>
                </div>

                <div class="criteria-observations">
                    <label class="form-label">Observations</label>
                    <textarea class="form-textarea" rows="2" placeholder="Ajoutez vos observations pour ce critère..."
                                                      data-criteria="${criteria.id}">${scoreData?.observations || ''}</textarea>
                </div>
            </div>
        `;
    }).join('');

    updateScoreSummary();
}

// Classe de catégorie
function getCategoryClass(category) {
    const classes = {
        'ESSENTIAL': 'category-essential',
        'FUNDAMENTAL': 'category-fundamental',
        'ADVANCED': 'category-advanced'
    };
    return classes[category] || 'badge-secondary';
}

// Définir le score d'un critère
function setCriteriaScore(criteriaId, score) {
    evaluationScores[criteriaId].score = score;

    // Mettre à jour l'affichage
    const card = document.querySelector(`.criteria-card[data-criteria="${criteriaId}"]`);
    if (card) {
        card.querySelectorAll('.score-btn').forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');
    }

    updateScoreSummary();
}

// Mettre à jour le résumé des scores
function updateScoreSummary() {
    let totalScore = 0;
    let evaluatedCount = 0;
    let totalCount = 0;
    let checkedProofs = 0;
    let totalProofs = 0;

    const domains = window.ARSData.dataDomains;

    domains.forEach(domain => {
        domain.data_norms.forEach(norm => {
            norm.data_criterias.forEach(criteria => {
                totalCount++;
                totalProofs += criteria.proofs?.length || 0;

                const scoreData = evaluationScores[criteria.id];
                if (scoreData?.score !== null) {
                    totalScore += scoreData.score;
                    evaluatedCount++;
                }
                if (scoreData?.proofs) {
                    checkedProofs += scoreData.proofs.size;
                }
            });
        });
    });

    const avgScore = evaluatedCount > 0 ? (totalScore / evaluatedCount * 4).toFixed(1) : '0.0';

    document.getElementById('currentScore').textContent = avgScore;
    document.getElementById('evaluatedCriteria').textContent = `${evaluatedCount}/${totalCount}`;
    document.getElementById('checkedProofs').textContent = `${checkedProofs}/${totalProofs}`;
    document.getElementById('estimatedScore').textContent = `${avgScore}/4`;
}

// Initialiser les événements
function initEvaluationEvents() {
    // Checkboxes des preuves
    document.getElementById('criteriaList').addEventListener('change', (e) => {
        if (e.target.classList.contains('proof-checkbox')) {
            const criteriaId = parseInt(e.target.dataset.criteria);
            const proofId = parseInt(e.target.dataset.proof);
            const proofItem = e.target.closest('.proof-item');

            if (e.target.checked) {
                evaluationScores[criteriaId].proofs.add(proofId);
                proofItem.classList.add('checked');
            } else {
                evaluationScores[criteriaId].proofs.delete(proofId);
                proofItem.classList.remove('checked');
            }

            // Mettre à jour le score suggéré
            updateSuggestedScore(criteriaId);
            updateScoreSummary();
        }
    });

    // Textarea des observations
    document.getElementById('criteriaList').addEventListener('input', (e) => {
        if (e.target.classList.contains('form-textarea')) {
            const criteriaId = parseInt(e.target.dataset.criteria);
            evaluationScores[criteriaId].observations = e.target.value;
        }
    });

    // Sauvegarder
    document.getElementById('saveEvaluationBtn').addEventListener('click', saveEvaluation);

    // Brouillon
    document.getElementById('saveDraftBtn').addEventListener('click', () => {
        saveEvaluation(true);
    });

    // Critère suivant
    document.getElementById('nextCriteriaBtn').addEventListener('click', nextCriteria);

    // Soumettre
    document.getElementById('submitEvaluationBtn').addEventListener('click', openSubmitModal);
    document.getElementById('closeSubmitModal').addEventListener('click', closeSubmitModal);
    document.getElementById('cancelSubmit').addEventListener('click', closeSubmitModal);
    document.getElementById('confirmSubmit').addEventListener('click', submitEvaluation);

    // Modal backdrop
    document.getElementById('submitModalContent').addEventListener('click', (e) => {
        if (e.target.id === 'submitModalContent') closeSubmitModal();
    });
}

// Mettre à jour le score suggéré
function updateSuggestedScore(criteriaId) {
    const scoreData = evaluationScores[criteriaId];
    const checkedCount = scoreData.proofs.size;

    // Trouver le nombre total de preuves
    let totalProofs = 0;
    window.ARSData.dataDomains.forEach(domain => {
        domain.data_norms.forEach(norm => {
            const criteria = norm.data_criterias.find(c => c.id === criteriaId);
            if (criteria) {
                totalProofs = criteria.proofs?.length || 0;
            }
        });
    });

    let suggestedScore = 0;
    if (checkedCount === 0) suggestedScore = 0;
    else if (checkedCount === totalProofs) suggestedScore = 1;
    else suggestedScore = 0.5;

    const suggestedEl = document.getElementById(`suggested-${criteriaId}`);
    if (suggestedEl) {
        suggestedEl.textContent = suggestedScore;
    }
}

// Sauvegarder l'évaluation
function saveEvaluation(isDraft = false) {
    // Simuler la sauvegarde
    const message = isDraft ? 'Brouillon sauvegardé' : 'Évaluation sauvegardée';
    showToast(message, 'success');

    // Mettre à jour la progression de la mission
    const evaluatedCount = Object.values(evaluationScores).filter(s => s.score !== null).length;
    const totalCount = Object.keys(evaluationScores).length;
    const progress = Math.round((evaluatedCount / totalCount) * 100);

    currentMission.progress = progress;
    document.getElementById('missionProgressBar').style.width = progress + '%';
    document.getElementById('missionProgressText').textContent = progress + '%';
    renderEvaluationTree();
}

// Critère suivant
function nextCriteria() {
    currentCriteriaIndex++;

    const domain = window.ARSData.dataDomains.find(d => d.id === currentDomainId);
    let allCriteria = [];
    domain.data_norms.forEach(norm => {
        allCriteria = allCriteria.concat(norm.data_criterias);
    });

    if (currentCriteriaIndex >= allCriteria.length) {
        // Passer au domaine suivant
        const nextDomainId = currentDomainId + 1;
        if (nextDomainId <= window.ARSData.dataDomains.length) {
            selectDomain(nextDomainId);
        } else {
            showToast('Fin de l\'évaluation', 'info');
        }
    } else {
        renderCriteriaList();
        // Scroll vers le critère
        const card = document.querySelector(`.criteria-card[data-criteria="${allCriteria[currentCriteriaIndex].id}"]`);
        if (card) {
            card.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
}

// Ouvrir le modal de soumission
function openSubmitModal() {
    const evaluatedCount = Object.values(evaluationScores).filter(s => s.score !== null).length;
    const totalCount = Object.keys(evaluationScores).length;

    let totalScore = 0;
    Object.values(evaluationScores).forEach(s => {
        if (s.score !== null) totalScore += s.score;
    });
    const avgScore = evaluatedCount > 0 ? (totalScore / evaluatedCount * 4).toFixed(1) : '0.0';

    document.getElementById('submitEvaluatedCriteria').textContent = `${evaluatedCount}/${totalCount}`;
    document.getElementById('submitFinalScore').textContent = `${avgScore}/4`;

    // Niveau de conformité
    let level = 'Non conforme';
    let levelClass = 'danger';
    if (avgScore >= 4) { level = 'Excellence'; levelClass = 'success'; }
    else if (avgScore >= 3) { level = 'Conforme'; levelClass = 'success'; }
    else if (avgScore >= 2) { level = 'Partiellement conforme'; levelClass = 'warning'; }

    const levelEl = document.getElementById('submitLevel');
    levelEl.textContent = level;
    levelEl.className = levelClass;

    const modal = document.getElementById('submitModal');
    const modalContent = document.getElementById('submitModalContent');

    modal.style.display = 'block';
    setTimeout(() => {
        modal.classList.add('show');
        modalContent.classList.add('show');
    }, 10);
}

// Fermer le modal de soumission
function closeSubmitModal() {
    const modal = document.getElementById('submitModal');
    const modalContent = document.getElementById('submitModalContent');

    modal.classList.remove('show');
    modalContent.classList.remove('show');

    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
}

// Soumettre l'évaluation
function submitEvaluation() {
    closeSubmitModal();

    // Simuler la soumission
    showToast('Évaluation soumise avec succès', 'success');

    // Mettre à jour la mission
    currentMission.status = 'COMPLETED';
    currentMission.progress = 100;
    currentMission.ended_at = new Date().toISOString().split('T')[0];

    // Calculer le score final
    let totalScore = 0;
    let evaluatedCount = 0;
    Object.values(evaluationScores).forEach(s => {
        if (s.score !== null) {
            totalScore += s.score;
            evaluatedCount++;
        }
    });
    if (evaluatedCount > 0) {
        currentMission.current_score = (totalScore / evaluatedCount * 4).toFixed(1);
    }

    // Rediriger vers le détail de la mission
    setTimeout(() => {
        window.location.href = `mission-detail.html?id=${currentMission.id}`;
    }, 1500);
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
document.addEventListener('DOMContentLoaded', initEvaluation);
