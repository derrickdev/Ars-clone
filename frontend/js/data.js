/**
 * Data Module - ARS Evaluation Platform
 * Données fictives pour l'application - BÉNIN
 */

// ============================================
// UTILISATEURS
// ============================================
const usersData = [
    {
        id: 1,
        firstname: "Alassane",
        lastname: "Kora",
        username: "akora",
        email: "admin@ars.bj",
        password: "admin123",
        is_active: true,
        role: "ADMIN",
        healthcarefacility_id: null
    },
    {
        id: 2,
        firstname: "Adjara",
        lastname: "Sogbossi",
        username: "asogbossi",
        email: "gestionnaire@ars.bj",
        password: "gest123",
        is_active: true,
        role: "GESTIONNAIRE",
        healthcarefacility_id: null
    },
    {
        id: 3,
        firstname: "Fortuné",
        lastname: "Agbo",
        username: "fagbo",
        email: "investigateur@ars.bj",
        password: "inv123",
        is_active: true,
        role: "INVESTIGATEUR",
        healthcarefacility_id: 1
    },
    {
        id: 4,
        firstname: "Ramatou",
        lastname: "Gbadji",
        username: "rgbadji",
        email: "coordinateur@ars.bj",
        password: "coord123",
        is_active: true,
        role: "COORDINATEUR",
        healthcarefacility_id: null,
        health_area_id: 1
    },
    {
        id: 5,
        firstname: "Cosme",
        lastname: "Dossa",
        username: "cdossa",
        email: "c.dossa@ars.bj",
        is_active: true,
        role: "INVESTIGATEUR",
        healthcarefacility_id: null
    },
    {
        id: 6,
        firstname: "Bernadette",
        lastname: "Zannou",
        username: "bzannou",
        email: "b.zannou@ars.bj",
        is_active: true,
        role: "INVESTIGATEUR",
        healthcarefacility_id: null
    },
    {
        id: 7,
        firstname: "Théophile",
        lastname: "Houngbo",
        username: "thoungbo",
        email: "t.houngbo@ars.bj",
        is_active: true,
        role: "GESTIONNAIRE",
        healthcarefacility_id: null
    },
    {
        id: 8,
        firstname: "Véronique",
        lastname: "Kpadonou",
        username: "vkpadonou",
        email: "v.kpadonou@ars.bj",
        is_active: false,
        role: "INVESTIGATEUR",
        healthcarefacility_id: null
    }
];

// ============================================
// DÉPARTEMENTS (BÉNIN)
// ============================================
const departmentsData = [
    {
        id: 1,
        name: "Atlantique",
        code: "09",
        director_id: 2,
        region: "Atlantique"
    },
    {
        id: 2,
        name: "Littoral",
        code: "06",
        director_id: 7,
        region: "Littoral"
    },
    {
        id: 3,
        name: "Ouémé",
        code: "05",
        director_id: 2,
        region: "Ouémé"
    },
    {
        id: 4,
        name: "Borgou",
        code: "10",
        director_id: 7,
        region: "Borgou"
    },
    {
        id: 5,
        name: "Zou",
        code: "11",
        director_id: 2,
        region: "Zou"
    },
    {
        id: 6,
        name: "Collines",
        code: "07",
        director_id: 7,
        region: "Collines"
    },
    {
        id: 7,
        name: "Plateau",
        code: "08",
        director_id: 2,
        region: "Plateau"
    },
    {
        id: 8,
        name: "Donga",
        code: "12",
        director_id: 7,
        region: "Donga"
    },
    {
        id: 9,
        name: "Atacora",
        code: "01",
        director_id: 2,
        region: "Atacora"
    },
    {
        id: 10,
        name: "Alibori",
        code: "02",
        director_id: 7,
        region: "Alibori"
    },
    {
        id: 11,
        name: "Mono",
        code: "03",
        director_id: 2,
        region: "Mono"
    },
    {
        id: 12,
        name: "Couffo",
        code: "04",
        director_id: 7,
        region: "Couffo"
    }
];

// ============================================
// COMMUNES (BÉNIN)
// ============================================
const communesData = [
    // Atlantique
    { id: 1, name: "Cotonou", health_area_id: 1, code_insee: "005" },
    { id: 2, name: "Ouidah", health_area_id: 2, code_insee: "009" },
    { id: 3, name: "Abomey-Calavi", health_area_id: 1, code_insee: "002" },
    { id: 4, name: "Porto-Novo", health_area_id: 3, code_insee: "003" },
    { id: 5, name: "Allada", health_area_id: 4, code_insee: "004" },
    // Littoral
    { id: 6, name: "Cotonou", health_area_id: 5, code_insee: "005" },
    { id: 7, name: "Ouidah", health_area_id: 6, code_insee: "009" },
    { id: 8, name: "Sèmè-Kpodji", health_area_id: 5, code_insee: "008" },
    // Ouémé
    { id: 9, name: "Porto-Novo", health_area_id: 7, code_insee: "003" },
    { id: 10, name: "Adjarra", health_area_id: 8, code_insee: "001" },
    { id: 11, name: "Avrankou", health_area_id: 7, code_insee: "007" },
    { id: 12, name: "Dangbo", health_area_id: 9, code_insee: "006" },
    // Zou
    { id: 13, name: "Bohicon", health_area_id: 10, code_insee: "010" },
    { id: 14, name: "Zagnanado", health_area_id: 11, code_insee: "011" },
    { id: 15, name: "Covè", health_area_id: 10, code_insee: "012" },
    // Borgou
    { id: 16, name: "Parakou", health_area_id: 12, code_insee: "013" },
    { id: 17, name: "Bembéréké", health_area_id: 13, code_insee: "014" },
    { id: 18, name: "Tchaourou", health_area_id: 12, code_insee: "015" },
    // Collines
    { id: 19, name: "Savalou", health_area_id: 14, code_insee: "016" },
    { id: 20, name: "Dassa-Zoumè", health_area_id: 15, code_insee: "017" },
    { id: 21, name: "Ouessè", health_area_id: 14, code_insee: "018" },
    // Plateau
    { id: 22, name: "Sakété", health_area_id: 16, code_insee: "019" },
    { id: 23, name: "Pobè", health_area_id: 17, code_insee: "020" },
    { id: 24, name: "Kandi", health_area_id: 18, code_insee: "021" }
];

// ============================================
// ZONES DE SANTÉ (BÉNIN)
// ============================================
const healthAreasData = [
    // Atlantique
    {
        id: 1,
        name: "Cotonou I",
        department_id: 1,
        coordinator_id: 4,
        population: 680000
    },
    {
        id: 2,
        name: "Ouidah",
        department_id: 1,
        coordinator_id: null,
        population: 250000
    },
    {
        id: 3,
        name: "Abomey-Calavi",
        department_id: 1,
        coordinator_id: null,
        population: 350000
    },
    {
        id: 4,
        name: "Allada",
        department_id: 1,
        coordinator_id: null,
        population: 120000
    },
    // Littoral
    {
        id: 5,
        name: "Cotonou II",
        department_id: 2,
        coordinator_id: null,
        population: 650000
    },
    {
        id: 6,
        name: "Ouidah-Atlantique",
        department_id: 2,
        coordinator_id: null,
        population: 180000
    },
    // Ouémé
    {
        id: 7,
        name: "Porto-Novo",
        department_id: 3,
        coordinator_id: null,
        population: 280000
    },
    {
        id: 8,
        name: "Adjarra",
        department_id: 3,
        coordinator_id: null,
        population: 150000
    },
    {
        id: 9,
        name: "Dangbo",
        department_id: 3,
        coordinator_id: null,
        population: 200000
    },
    // Zou
    {
        id: 10,
        name: "Bohicon",
        department_id: 5,
        coordinator_id: null,
        population: 400000
    },
    {
        id: 11,
        name: "Zagnanado",
        department_id: 5,
        coordinator_id: null,
        population: 100000
    },
    // Borgou
    {
        id: 12,
        name: "Parakou",
        department_id: 4,
        coordinator_id: null,
        population: 180000
    },
    {
        id: 13,
        name: "Bembéréké",
        department_id: 4,
        coordinator_id: null,
        population: 150000
    },
    // Collines
    {
        id: 14,
        name: "Savalou",
        department_id: 6,
        coordinator_id: null,
        population: 120000
    },
    {
        id: 15,
        name: "Dassa-Zoumè",
        department_id: 6,
        coordinator_id: null,
        population: 200000
    },
    // Plateau
    {
        id: 16,
        name: "Sakété",
        department_id: 7,
        coordinator_id: null,
        population: 180000
    },
    {
        id: 17,
        name: "Pobè",
        department_id: 7,
        coordinator_id: null,
        population: 250000
    },
    {
        id: 18,
        name: "Kandi",
        department_id: 7,
        coordinator_id: null,
        population: 200000
    }
];

// ============================================
// ÉTABLISSEMENTS DE SANTÉ (BÉNIN)
// ============================================
const facilitiesData = [
    {
        id: 1,
        name: "CHU-CNHU Cotonou",
        is_public: true,
        category: "EH",
        code_finess: "0900501",
        address: "01 Rue 09",
        zip_code: "001",
        city: "Cotonou",
        phone: "+229 21 33 22 22",
        email: "contact@chu-cnhu.bj",
        health_area_id: 1,
        commune_id: 1,
        manager_id: 3,
        capacity: 650,
        last_evaluation: "2024-01-15",
        last_score: 3.4
    },
    {
        id: 2,
        name: "Clinique Bénin Air Inter",
        is_public: false,
        category: "ESPC",
        code_finess: "0901201",
        address: "Route de l'Aéroport",
        zip_code: "001",
        city: "Cotonou",
        phone: "+229 21 35 50 50",
        email: "contact@beninair.bj",
        health_area_id: 5,
        commune_id: 6,
        manager_id: null,
        capacity: 180,
        last_evaluation: "2023-12-01",
        last_score: 3.8
    },
    {
        id: 3,
        name: "Hôpital de Zone d'Abomey-Calavi",
        is_public: true,
        category: "EH",
        code_finess: "0902001",
        address: "Place du Marché",
        zip_code: "002",
        city: "Abomey-Calavi",
        phone: "+229 22 50 10 10",
        email: "contact@hz-abomey.bj",
        health_area_id: 3,
        commune_id: 3,
        manager_id: 3,
        capacity: 320,
        last_evaluation: "2024-01-05",
        last_score: 3.2
    },
    {
        id: 4,
        name: "CHN d'Ouidah",
        is_public: true,
        category: "EH",
        code_finess: "0903001",
        address: "Boulevard Jean-Paul II",
        zip_code: "009",
        city: "Ouidah",
        phone: "+229 22 10 20 20",
        email: "contact@chn-ouidah.bj",
        health_area_id: 2,
        commune_id: 2,
        manager_id: 5,
        capacity: 480,
        last_evaluation: "2023-10-20",
        last_score: 3.5
    },
    {
        id: 5,
        name: "Hôpital de la Mère et de l'Enfant (HME)",
        is_public: true,
        category: "EH",
        code_finess: "0904001",
        address: "Route de Porto-Novo",
        zip_code: "005",
        city: "Cotonou",
        phone: "+229 21 30 15 15",
        email: "contact@hme.bj",
        health_area_id: 1,
        commune_id: 1,
        manager_id: null,
        capacity: 250,
        last_evaluation: "2023-09-10",
        last_score: 2.9
    },
    {
        id: 6,
        name: "Hôpital Universitaire de Porto-Novo",
        is_public: true,
        category: "EH",
        code_finess: "0905001",
        address: "Avenue de l'Hôpital",
        zip_code: "003",
        city: "Porto-Novo",
        phone: "+229 22 20 10 10",
        email: "contact@hupn.bj",
        health_area_id: 7,
        commune_id: 9,
        manager_id: 5,
        capacity: 420,
        last_evaluation: "2024-01-08",
        last_score: 3.1
    },
    {
        id: 7,
        name: "CHUD (Cardiologique) de Cotonou",
        is_public: true,
        category: "EH",
        code_finess: "0906001",
        address: "Route des Pêcheurs",
        zip_code: "001",
        city: "Cotonou",
        phone: "+229 21 33 55 55",
        email: "contact@chud.bj",
        health_area_id: 5,
        commune_id: 6,
        manager_id: 6,
        capacity: 380,
        last_evaluation: "2024-01-10",
        last_score: 3.6
    },
    {
        id: 8,
        name: "Clinique des Nations",
        is_public: false,
        category: "ESPC",
        code_finess: "0907001",
        address: "Place de l'Étoile",
        zip_code: "002",
        city: "Cotonou",
        phone: "+229 21 40 40 40",
        email: "contact@cliniquedesnations.bj",
        health_area_id: 5,
        commune_id: 6,
        manager_id: null,
        capacity: 150,
        last_evaluation: "2023-12-15",
        last_score: 3.6
    },
    {
        id: 9,
        name: "Hôpital de Zone de Porto-Novo",
        is_public: true,
        category: "EH",
        code_finess: "0908001",
        address: "Quartier Awans",
        zip_code: "003",
        city: "Porto-Novo",
        phone: "+229 22 30 30 30",
        email: "contact@hz-porto-novo.bj",
        health_area_id: 7,
        commune_id: 9,
        manager_id: 6,
        capacity: 350,
        last_evaluation: "2023-11-05",
        last_score: 3.3
    },
    {
        id: 10,
        name: "CHU de Parakou",
        is_public: true,
        category: "EH",
        code_finess: "0909001",
        address: "Route de Nikki",
        zip_code: "013",
        city: "Parakou",
        phone: "+229 23 40 40 40",
        email: "contact@chu-parakou.bj",
        health_area_id: 12,
        commune_id: 16,
        manager_id: null,
        capacity: 450,
        last_evaluation: "2023-10-30",
        last_score: 3.2
    },
    {
        id: 11,
        name: "Hôpital de Zone de Bohicon",
        is_public: true,
        category: "EH",
        code_finess: "0910001",
        address: "Avenue du Bénin",
        zip_code: "010",
        city: "Bohicon",
        phone: "+229 23 50 50 50",
        email: "contact@hz-bohicon.bj",
        health_area_id: 10,
        commune_id: 13,
        manager_id: 3,
        capacity: 380,
        last_evaluation: "2024-01-02",
        last_score: 3.5
    },
    {
        id: 12,
        name: "Clinique Bethesda",
        is_public: false,
        category: "ESPC",
        code_finess: "0911001",
        address: "Route de l'Aéroport",
        zip_code: "010",
        city: "Bohicon",
        phone: "+229 23 51 51 51",
        email: "contact@bethesda.bj",
        health_area_id: 10,
        commune_id: 13,
        manager_id: null,
        capacity: 120,
        last_evaluation: "2023-12-20",
        last_score: 3.4
    },
    {
        id: 13,
        name: "Hôpital Universitaire de Zou-Collino",
        is_public: true,
        category: "EH",
        code_finess: "0912001",
        address: "Zone hospitalière",
        zip_code: "008",
        city: "Sèmè-Kpodji",
        phone: "+229 21 36 36 36",
        email: "contact@huzc.bj",
        health_area_id: 5,
        commune_id: 8,
        manager_id: 5,
        capacity: 520,
        last_evaluation: "2024-01-12",
        last_score: 3.7
    },
    {
        id: 14,
        name: "CHN de Dassa",
        is_public: true,
        category: "EH",
        code_finess: "0913001",
        address: "Boulevard de l'Indépendance",
        zip_code: "017",
        city: "Dassa-Zoumè",
        phone: "+229 23 60 60 60",
        email: "contact@chn-dassa.bj",
        health_area_id: 15,
        commune_id: 20,
        manager_id: null,
        capacity: 280,
        last_evaluation: "2023-11-28",
        last_score: 3.0
    },
    {
        id: 15,
        name: "Hôpital de Bembéréké",
        is_public: true,
        category: "EH",
        code_finess: "0914001",
        address: "Avenue de la Liberté",
        zip_code: "014",
        city: "Bembéréké",
        phone: "+229 23 70 70 70",
        email: "contact@hz-bembereke.bj",
        health_area_id: 13,
        commune_id: 17,
        manager_id: null,
        capacity: 220,
        last_evaluation: "2024-01-05",
        last_score: 2.8
    },
    {
        id: 16,
        name: "Clinique Good Life",
        is_public: false,
        category: "ESPC",
        code_finess: "0915001",
        address: "Quartier Ganhi",
        zip_code: "019",
        city: "Sakété",
        phone: "+229 24 50 50 50",
        email: "contact@goodlife.bj",
        health_area_id: 16,
        commune_id: 22,
        manager_id: null,
        capacity: 90,
        last_evaluation: "2023-12-10",
        last_score: 3.6
    },
    {
        id: 17,
        name: "Hôpital de Zone d'Allada",
        is_public: true,
        category: "EH",
        code_finess: "0916001",
        address: "Place de l'Indépendance",
        zip_code: "004",
        city: "Allada",
        phone: "+229 22 45 45 45",
        email: "contact@hz-allada.bj",
        health_area_id: 4,
        commune_id: 5,
        manager_id: null,
        capacity: 200,
        last_evaluation: null,
        last_score: null
    },
    {
        id: 18,
        name: "Centre Hospitalier Universitaire de Pobè",
        is_public: true,
        category: "EH",
        code_finess: "0917001",
        address: "Route de Kandi",
        zip_code: "020",
        city: "Pobè",
        phone: "+229 24 30 30 30",
        email: "contact@chupobe.bj",
        health_area_id: 17,
        commune_id: 23,
        manager_id: null,
        capacity: 320,
        last_evaluation: "2023-10-15",
        last_score: 3.1
    }
];

// ============================================
// FORMULAIRES D'ÉVALUATION
// ============================================
const evaluationFormsData = [
    {
        id: 1,
        name: "QSS 2024 - Qualité et Sécurité des Soins",
        description: "Formulaire d'évaluation annuelle de la qualité et sécurité des soins",
        version: "2024.1",
        evaluation_grid_id: 1,
        is_active: true,
        created_at: "2024-01-01"
    },
    {
        id: 2,
        name: "Hygiène et prévention des IAS",
        description: "Évaluation des pratiques d'hygiène et de prévention des infections associées aux soins",
        version: "2023.2",
        evaluation_grid_id: 1,
        is_active: true,
        created_at: "2023-06-15"
    },
    {
        id: 3,
        name: "Gestion du médicament",
        description: "Évaluation du circuit du médicament",
        version: "2023.1",
        evaluation_grid_id: 1,
        is_active: true,
        created_at: "2023-03-10"
    }
];

// ============================================
// GRILLES D'ÉVALUATION
// ============================================
const evaluationGridsData = [
    {
        id: 1,
        name: "Grille standard ANSS",
        description: "Grille d'évaluation standard pour les établissements de santé",
        levels: [
            { id: 1, name: "Non conforme", min_essential: 0, min_advanced: 0, min_fundamental: 0, score: 1 },
            { id: 2, name: "Partiellement conforme", min_essential: 50, min_advanced: 30, min_fundamental: 40, score: 2 },
            { id: 3, name: "Conforme", min_essential: 75, min_advanced: 60, min_fundamental: 70, score: 3 },
            { id: 4, name: "Excellence", min_essential: 90, min_advanced: 85, min_fundamental: 88, score: 4 }
        ]
    }
];

// ============================================
// DOMAINES DE DONNÉES
// ============================================
const dataDomainsData = [
    {
        id: 1,
        name: "Gestion et organisation",
        description: "Organisation interne, gouvernance, management",
        order_index: 1,
        data_norms: [
            {
                id: 1,
                name: "Norme 1.1 : Gouvernance",
                description: "Système de gouvernance et pilotage",
                order_index: 1,
                data_criterias: [
                    {
                        id: 1,
                        name: "Critère 1.1.1",
                        description: "L'établissement dispose d'une gouvernance clairement définie",
                        criteria_category: "ESSENTIAL",
                        order_index: 1,
                        proofs: [
                            { id: 1, name: "Organigramme à jour", description: "Organigramme daté et signé", checked: false },
                            { id: 2, name: "Procès-verbal CA", description: "PV du dernier conseil d'administration", checked: false },
                            { id: 3, name: "Règlement intérieur", description: "Règlement intérieur validé", checked: false }
                        ]
                    },
                    {
                        id: 2,
                        name: "Critère 1.1.2",
                        description: "Les responsabilités sont clairement assignées",
                        criteria_category: "FUNDAMENTAL",
                        order_index: 2,
                        proofs: [
                            { id: 4, name: "Fiches de poste", description: "Fiches de poste à jour", checked: false },
                            { id: 5, name: "Matrice des compétences", description: "Matrice des responsabilités", checked: false }
                        ]
                    }
                ]
            },
            {
                id: 2,
                name: "Norme 1.2 : Management de la qualité",
                description: "Système de management de la qualité",
                order_index: 2,
                data_criterias: [
                    {
                        id: 3,
                        name: "Critère 1.2.1",
                        description: "Démarche d'amélioration continue en place",
                        criteria_category: "ESSENTIAL",
                        order_index: 1,
                        proofs: [
                            { id: 6, name: "Programme d'amélioration", description: "Plan d'actions annuel", checked: false },
                            { id: 7, name: "Grille d'analyse", description: "Grille d'analyse des risques", checked: false }
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 2,
        name: "Ressources humaines",
        description: "Gestion des ressources humaines et compétences",
        order_index: 2,
        data_norms: [
            {
                id: 3,
                name: "Norme 2.1 : Compétences",
                description: "Gestion des compétences et formations",
                order_index: 1,
                data_criterias: [
                    {
                        id: 4,
                        name: "Critère 2.1.1",
                        description: "Plan de formation annuel élaboré et mis en œuvre",
                        criteria_category: "FUNDAMENTAL",
                        order_index: 1,
                        proofs: [
                            { id: 8, name: "Plan de formation", description: "Document de planification", checked: false },
                            { id: 9, name: "Bilan de formation", description: "Bilan de l'année précédente", checked: false }
                        ]
                    },
                    {
                        id: 5,
                        name: "Critère 2.1.2",
                        description: "Évaluation des pratiques professionnelles",
                        criteria_category: "ADVANCED",
                        order_index: 2,
                        proofs: [
                            { id: 10, name: "Grille d'évaluation", description: "Outil d'évaluation", checked: false },
                            { id: 11, name: "Plan d'action EPP", description: "Plan d'amélioration", checked: false }
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 3,
        name: "Hygiène et sécurité",
        description: "Prévention des risques et infections associées aux soins",
        order_index: 3,
        data_norms: [
            {
                id: 4,
                name: "Norme 3.1 : Hygiène des mains",
                description: "Respect des pratiques d'hygiène des mains",
                order_index: 1,
                data_criterias: [
                    {
                        id: 6,
                        name: "Critère 3.1.1",
                        description: "Disponibilité des produits hydro-alcooliques",
                        criteria_category: "ESSENTIAL",
                        order_index: 1,
                        proofs: [
                            { id: 12, name: "Plan de fluide", description: "Emplacements des distributeurs", checked: false },
                            { id: 13, name: "Rapports de consommation", description: "Suivi des consommations", checked: false }
                        ]
                    },
                    {
                        id: 7,
                        name: "Critère 3.1.2",
                        description: "Observance à l'hygiène des mains",
                        criteria_category: "FUNDAMENTAL",
                        order_index: 2,
                        proofs: [
                            { id: 14, name: "Audits d'observance", description: "Résultats des audits", checked: false },
                            { id: 15, name: "Actions correctives", description: "Plans d'amélioration", checked: false }
                        ]
                    }
                ]
            },
            {
                id: 5,
                name: "Norme 3.2 : Prévention des IAS",
                description: "Programme de prévention des infections associées aux soins",
                order_index: 2,
                data_criterias: [
                    {
                        id: 8,
                        name: "Critère 3.2.1",
                        description: "Programme de surveillance des IAS",
                        criteria_category: "ESSENTIAL",
                        order_index: 1,
                        proofs: [
                            { id: 16, name: "Rapport CLIN", description: "Rapport annuel du CLIN", checked: false },
                            { id: 17, name: "Taux d'infection", description: "Indicateurs de surveillance", checked: false }
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 4,
        name: "Gestion du médicament",
        description: "Circuit du médicament et dispositifs médicaux",
        order_index: 4,
        data_norms: [
            {
                id: 6,
                name: "Norme 4.1 : Sécurité du circuit",
                description: "Sécurisation du circuit du médicament",
                order_index: 1,
                data_criterias: [
                    {
                        id: 9,
                        name: "Critère 4.1.1",
                        description: "Procédures de prescription validées",
                        criteria_category: "ESSENTIAL",
                        order_index: 1,
                        proofs: [
                            { id: 18, name: "Guide de prescription", description: "Référentiel de prescription", checked: false },
                            { id: 19, name: "Audits de pratique", description: "Résultats des audits", checked: false }
                        ]
                    },
                    {
                        id: 10,
                        name: "Critère 4.1.2",
                        description: "Gestion des produits à risque",
                        criteria_category: "FUNDAMENTAL",
                        order_index: 2,
                        proofs: [
                            { id: 20, name: "Liste des médicaments à risque", description: "Référentiel interne", checked: false },
                            { id: 21, name: "Procédures spécifiques", description: "Procédures de sécurisation", checked: false }
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 5,
        name: "Prise en charge du patient",
        description: "Qualité de la prise en charge et parcours patient",
        order_index: 5,
        data_norms: [
            {
                id: 7,
                name: "Norme 5.1 : Parcours patient",
                description: "Organisation du parcours de soins",
                order_index: 1,
                data_criterias: [
                    {
                        id: 11,
                        name: "Critère 5.1.1",
                        description: "Prise en charge globale et personnalisée",
                        criteria_category: "FUNDAMENTAL",
                        order_index: 1,
                        proofs: [
                            { id: 22, name: "Dossier patient", description: "Modèle de dossier", checked: false },
                            { id: 23, name: "Plan de soins", description: "Tracabilité des soins", checked: false }
                        ]
                    },
                    {
                        id: 12,
                        name: "Critère 5.1.2",
                        description: "Éducation thérapeutique du patient",
                        criteria_category: "ADVANCED",
                        order_index: 2,
                        proofs: [
                            { id: 24, name: "Programme ETP", description: "Programme d'éducation thérapeutique", checked: false },
                            { id: 25, name: "Ateliers patients", description: "Planning et contenus", checked: false }
                        ]
                    }
                ]
            }
        ]
    }
];

// ============================================
// MISSIONS
// ============================================
const missionsData = [
    {
        id: 1,
        name: "Évaluation QSS 2024 - CHU Cotonou",
        description: "Évaluation annuelle Qualité et Sécurité des Soins selon le nouveau référentiel ANSS 2024",
        status: "RUNNING",
        mission_type: "EVALUATION",
        facility_id: 1,
        facility: facilitiesData[0],
        evaluation_form_id: 1,
        scheduled_start_at: "2024-01-15",
        scheduled_end_at: "2024-01-25",
        started_at: "2024-01-15",
        ended_at: null,
        investigators: [usersData[2], usersData[4]],
        progress: 75,
        current_score: 2.8
    },
    {
        id: 2,
        name: "Contrôle hygiène clinique",
        description: "Contrôle des pratiques d'hygiène et prévention des IAS",
        status: "RUNNING",
        mission_type: "CONTROL",
        facility_id: 2,
        facility: facilitiesData[1],
        evaluation_form_id: 2,
        scheduled_start_at: "2024-01-10",
        scheduled_end_at: "2024-01-18",
        started_at: "2024-01-10",
        ended_at: null,
        investigators: [usersData[4]],
        progress: 45,
        current_score: null
    },
    {
        id: 3,
        name: "Auto-évaluation HZ Abomey-Calavi",
        description: "Auto-évaluation de la sécurité des soins",
        status: "RUNNING",
        mission_type: "AUTO_EVALUATION",
        facility_id: 3,
        facility: facilitiesData[2],
        evaluation_form_id: 1,
        scheduled_start_at: "2024-01-08",
        scheduled_end_at: "2024-01-15",
        started_at: "2024-01-08",
        ended_at: null,
        investigators: [usersData[2]],
        progress: 90,
        current_score: 3.1
    },
    {
        id: 4,
        name: "Évaluation gestion des risques",
        description: "Évaluation du système de gestion des risques",
        status: "RUNNING",
        mission_type: "EVALUATION",
        facility_id: 4,
        facility: facilitiesData[3],
        evaluation_form_id: 1,
        scheduled_start_at: "2024-01-12",
        scheduled_end_at: "2024-01-22",
        started_at: "2024-01-12",
        ended_at: null,
        investigators: [usersData[5], usersData[4]],
        progress: 30,
        current_score: null
    },
    {
        id: 5,
        name: "Visite de certification HME Cotonou",
        description: "Visite de certification prévue",
        status: "RUNNING",
        mission_type: "CONTROL",
        facility_id: 5,
        facility: facilitiesData[4],
        evaluation_form_id: 1,
        scheduled_start_at: "2024-01-14",
        scheduled_end_at: "2024-01-19",
        started_at: "2024-01-14",
        ended_at: null,
        investigators: [usersData[5]],
        progress: 60,
        current_score: 2.5
    },
    {
        id: 6,
        name: "Évaluation QSS HUP Porto-Novo",
        description: "Évaluation qualité et sécurité de l'HUP",
        status: "COMPLETED",
        mission_type: "EVALUATION",
        facility_id: 6,
        facility: facilitiesData[5],
        evaluation_form_id: 1,
        scheduled_start_at: "2024-01-05",
        scheduled_end_at: "2024-01-10",
        started_at: "2024-01-05",
        ended_at: "2024-01-10",
        investigators: [usersData[5], usersData[2]],
        progress: 100,
        current_score: 2.9
    },
    {
        id: 7,
        name: "Contrôle qualité Clinique Bénin Air",
        description: "Contrôle qualité des pratiques cliniques",
        status: "COMPLETED",
        mission_type: "CONTROL",
        facility_id: 2,
        facility: facilitiesData[1],
        evaluation_form_id: 2,
        scheduled_start_at: "2024-01-03",
        scheduled_end_at: "2024-01-05",
        started_at: "2024-01-03",
        ended_at: "2024-01-05",
        investigators: [usersData[2]],
        progress: 100,
        current_score: 3.8
    },
    {
        id: 8,
        name: "Évaluation CHUD Cotonou",
        description: "Évaluation complète du CHUD",
        status: "COMPLETED",
        mission_type: "EVALUATION",
        facility_id: 7,
        facility: facilitiesData[6],
        evaluation_form_id: 1,
        scheduled_start_at: "2023-11-15",
        scheduled_end_at: "2023-11-22",
        started_at: "2023-11-15",
        ended_at: "2023-11-22",
        investigators: [usersData[5], usersData[6], usersData[2]],
        progress: 100,
        current_score: 3.6
    },
    {
        id: 9,
        name: "Auto-évaluation gestion médicament",
        description: "Auto-évaluation du circuit du médicament",
        status: "COMPLETED",
        mission_type: "AUTO_EVALUATION",
        facility_id: 11,
        facility: facilitiesData[10],
        evaluation_form_id: 3,
        scheduled_start_at: "2023-12-10",
        scheduled_end_at: "2023-12-15",
        started_at: "2023-12-10",
        ended_at: "2023-12-15",
        investigators: [usersData[2]],
        progress: 100,
        current_score: 3.5
    },
    {
        id: 10,
        name: "Évaluation Clinique Bethesda",
        description: "Évaluation de la clinique Bethesda",
        status: "COMPLETED",
        mission_type: "EVALUATION",
        facility_id: 8,
        facility: facilitiesData[7],
        evaluation_form_id: 1,
        scheduled_start_at: "2023-12-18",
        scheduled_end_at: "2023-12-22",
        started_at: "2023-12-18",
        ended_at: "2023-12-22",
        investigators: [usersData[4]],
        progress: 100,
        current_score: 3.4
    },
    {
        id: 11,
        name: "Évaluation QSS 2024 - Hôpital de Bohicon",
        description: "Évaluation QSS de l'hôpital de zone",
        status: "PLANNED",
        mission_type: "EVALUATION",
        facility_id: 11,
        facility: facilitiesData[10],
        evaluation_form_id: 1,
        scheduled_start_at: "2024-02-05",
        scheduled_end_at: "2024-02-12",
        started_at: null,
        ended_at: null,
        investigators: [],
        progress: 0,
        current_score: null
    },
    {
        id: 12,
        name: "Contrôle hygiène HZ Porto-Novo",
        description: "Contrôle hygiène de l'hôpital de zone",
        status: "PLANNED",
        mission_type: "CONTROL",
        facility_id: 9,
        facility: facilitiesData[8],
        evaluation_form_id: 2,
        scheduled_start_at: "2024-02-15",
        scheduled_end_at: "2024-02-18",
        started_at: null,
        ended_at: null,
        investigators: [usersData[6]],
        progress: 0,
        current_score: null
    },
    {
        id: 13,
        name: "Évaluation HZ Abomey-Calavi - Phase 2",
        description: "Seconde phase d'évaluation",
        status: "PLANNED",
        mission_type: "EVALUATION",
        facility_id: 3,
        facility: facilitiesData[2],
        evaluation_form_id: 1,
        scheduled_start_at: "2024-03-01",
        scheduled_end_at: "2024-03-08",
        started_at: null,
        ended_at: null,
        investigators: [usersData[2], usersData[5]],
        progress: 0,
        current_score: null
    },
    {
        id: 14,
        name: "Évaluation HUZC Zou-Collino",
        description: "Évaluation complète de l'HUZC",
        status: "PLANNED",
        mission_type: "EVALUATION",
        facility_id: 13,
        facility: facilitiesData[12],
        evaluation_form_id: 1,
        scheduled_start_at: "2024-03-10",
        scheduled_end_at: "2024-03-17",
        started_at: null,
        ended_at: null,
        investigators: [usersData[5], usersData[6]],
        progress: 0,
        current_score: null
    },
    {
        id: 15,
        name: "Contrôle clinique Bénin Air",
        description: "Contrôle inopiné prévu",
        status: "PLANNED",
        mission_type: "CONTROL",
        facility_id: 2,
        facility: facilitiesData[1],
        evaluation_form_id: 2,
        scheduled_start_at: "2024-02-28",
        scheduled_end_at: "2024-03-01",
        started_at: null,
        ended_at: null,
        investigators: [],
        progress: 0,
        current_score: null
    },
    {
        id: 16,
        name: "Évaluation CHN Ouidah - Suite",
        description: "Suite de l'évaluation suite aux non-conformités",
        status: "PLANNED",
        mission_type: "EVALUATION",
        facility_id: 4,
        facility: facilitiesData[3],
        evaluation_form_id: 1,
        scheduled_start_at: "2024-04-01",
        scheduled_end_at: "2024-04-08",
        started_at: null,
        ended_at: null,
        investigators: [usersData[4]],
        progress: 0,
        current_score: null
    },
    {
        id: 17,
        name: "Contrôle HZ Dassa",
        description: "Contrôle annulé pour raison administrative",
        status: "CANCELED",
        mission_type: "CONTROL",
        facility_id: 14,
        facility: facilitiesData[13],
        evaluation_form_id: 2,
        scheduled_start_at: "2023-12-01",
        scheduled_end_at: "2023-12-05",
        started_at: null,
        ended_at: null,
        investigators: [usersData[2]],
        progress: 0,
        current_score: null
    },
    {
        id: 18,
        name: "Évaluation HME Cotonou",
        description: "Évaluation interrompue pour cause de grève",
        status: "ABORTED",
        mission_type: "EVALUATION",
        facility_id: 5,
        facility: facilitiesData[4],
        evaluation_form_id: 1,
        scheduled_start_at: "2023-10-10",
        scheduled_end_at: "2023-10-17",
        started_at: "2023-10-10",
        ended_at: "2023-10-12",
        investigators: [usersData[5]],
        progress: 35,
        current_score: null
    }
];

// ============================================
// SCORES D'ÉVALUATION
// ============================================
const scoresData = [
    {
        id: 1,
        mission_id: 6,
        investigator_id: 5,
        criteria_id: 1,
        score: 0.5,
        observations: "Organigramme partiellement à jour"
    },
    {
        id: 2,
        mission_id: 6,
        investigator_id: 5,
        criteria_id: 2,
        score: 1,
        observations: null
    },
    {
        id: 3,
        mission_id: 6,
        investigator_id: 2,
        criteria_id: 3,
        score: 0,
        observations: "Pas de programme d'amélioration identifié"
    }
];

// ============================================
// FONCTIONS UTILES
// ============================================

// Obtenir un utilisateur par ID
function getUserById(id) {
    return usersData.find(u => u.id === parseInt(id));
}

// Obtenir un établissement par ID
function getFacilityById(id) {
    return facilitiesData.find(f => f.id === parseInt(id));
}

// Obtenir une mission par ID
function getMissionById(id) {
    return missionsData.find(m => m.id === parseInt(id));
}

// Obtenir les missions d'un investigateur
function getMissionsByInvestigator(investigatorId) {
    return missionsData.filter(m =>
        m.investigators.some(i => i.id === parseInt(investigatorId))
    );
}

// Obtenir les missions par statut
function getMissionsByStatus(status) {
    return missionsData.filter(m => m.status === status);
}

// Obtenir les établissements par zone de santé
function getFacilitiesByHealthArea(healthAreaId) {
    return facilitiesData.filter(f => f.health_area_id === parseInt(healthAreaId));
}

// Obtenir les établissements par département
function getFacilitiesByDepartment(departmentId) {
    const areas = healthAreasData
        .filter(a => a.department_id === parseInt(departmentId))
        .map(a => a.id);
    return facilitiesData.filter(f => areas.includes(f.health_area_id));
}

// Obtenir le département par ID
function getDepartmentById(id) {
    return departmentsData.find(d => d.id === parseInt(id));
}

// Obtenir la zone de santé par ID
function getHealthAreaById(id) {
    return healthAreasData.find(a => a.id === parseInt(id));
}

// Obtenir la commune par ID
function getCommuneById(id) {
    return communesData.find(c => c.id === parseInt(id));
}

// Formater une date
function formatDate(dateStr, format = 'short') {
    if (!dateStr) return '-';
    const date = new Date(dateStr);

    if (format === 'short') {
        return date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
    } else if (format === 'long') {
        return date.toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    } else if (format === 'time') {
        return date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    }
    return date.toLocaleDateString('fr-FR');
}

// Obtenir le label d'un statut de mission
function getMissionStatusLabel(status) {
    const labels = {
        'PLANNED': 'Planifiée',
        'RUNNING': 'En cours',
        'COMPLETED': 'Terminée',
        'CANCELED': 'Annulée',
        'ABORTED': 'Abandonnée'
    };
    return labels[status] || status;
}

// Obtenir la classe CSS d'un statut de mission
function getMissionStatusClass(status) {
    const classes = {
        'PLANNED': 'status-planned',
        'RUNNING': 'status-running',
        'COMPLETED': 'status-completed',
        'CANCELED': 'status-canceled',
        'ABORTED': 'status-aborted'
    };
    return classes[status] || 'badge-secondary';
}

// Obtenir le label d'un type de mission
function getMissionTypeLabel(type) {
    const labels = {
        'CONTROL': 'Contrôle',
        'EVALUATION': 'Évaluation',
        'AUTO_EVALUATION': 'Auto-évaluation'
    };
    return labels[type] || type;
}

// Obtenir la classe CSS d'un type de mission
function getMissionTypeClass(type) {
    const classes = {
        'CONTROL': 'badge-warning',
        'EVALUATION': 'badge-primary',
        'AUTO_EVALUATION': 'badge-info'
    };
    return classes[type] || 'badge-secondary';
}

// Obtenir le label d'une catégorie de critère
function getCriteriaCategoryLabel(category) {
    const labels = {
        'ESSENTIAL': 'Essentiel',
        'FUNDAMENTAL': 'Fondamental',
        'ADVANCED': 'Avancé'
    };
    return labels[category] || category;
}

// Export pour utilisation dans d'autres modules
window.ARSData = {
    users: usersData,
    departments: departmentsData,
    healthAreas: healthAreasData,
    communes: communesData,
    facilities: facilitiesData,
    evaluationForms: evaluationFormsData,
    evaluationGrids: evaluationGridsData,
    dataDomains: dataDomainsData,
    missions: missionsData,
    scores: scoresData,
    getUserById,
    getFacilityById,
    getMissionById,
    getMissionsByInvestigator,
    getMissionsByStatus,
    getFacilitiesByHealthArea,
    getFacilitiesByDepartment,
    getDepartmentById,
    getHealthAreaById,
    getCommuneById,
    formatDate,
    getMissionStatusLabel,
    getMissionStatusClass,
    getMissionTypeLabel,
    getMissionTypeClass,
    getCriteriaCategoryLabel
};
