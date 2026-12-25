// Tout le contenu "pro" du portfolio est ici : modifie les textes sans toucher aux composants.

export const profile = {
  name: "Imane Arroub",
  title: "Développeuse IA & Data",
  subtitle: "Machine Learning · Vision par ordinateur · Full Stack",
  location: "Casablanca, Maroc",
  email: "arroubimane43@gmail.com",
  phone: "+212 668-673900",
  github: "https://github.com/imane-pro",
  linkedin: "#", // TODO: mets ton lien LinkedIn
  cv: "/CV_Imane_Arroub.pdf",
  intro:
    "Développeuse IA et Data avec 2 ans d'expérience en conditions réelles, spécialisée en machine learning, deep learning et vision par ordinateur. J'ai conçu, entraîné et évalué des modèles de segmentation d'instances (YOLOv11) pour l'analyse automatique des dommages automobiles, de la préparation des données jusqu'à la mise en production. Je conçois aussi des agents IA basés sur les LLM (RAG, n8n) et des applications full stack.",
};

export const stats = [
  { value: "2 ans", label: "d'expérience en conditions réelles" },
  { value: "3", label: "modèles de deep learning en production" },
  { value: "85,9 %", label: "mAP@50 mask (segmentation des pièces)" },
  { value: "~3 400", label: "images annotées (25 classes de pièces)" },
];

export const proProjects = [
  {
    id: "autovision",
    title: "AutoVision — analyse des dommages automobiles par IA",
    context: "Projet principal · Cabek (expertise automobile) · CDMA Solutions",
    desc: "Système d'aide à l'analyse préliminaire des photos de véhicules : détection des pièces et des dommages, calcul de la gravité et chiffrage automatisé, avec validation humaine par l'expert avant toute décision.",
    metrics: [
      { value: "85,9 %", label: "mAP@50 mask · pièces (25 classes)" },
      { value: "62,5 %", label: "mAP@50 mask · dommages (8 classes)" },
      { value: "~3 400", label: "images annotées (pièces)" },
    ],
    highlights: [
      "3 modèles YOLOv11-seg (segmentation d'instances) : pièces, dommages et zones critiques (~370 images).",
      "Pipeline complet : inférence, association dommages / pièces, indice de gravité (règles métier), chiffrage automatisé des réparations.",
      "Application Streamlit pour l'analyse préliminaire, avec validation humaine par l'expert.",
      "Réduction des fausses détections : fusion des sous-classes de gravité et déduplication par confiance sur les détections multi-images.",
      "Responsable de l'annotation (CVAT, Roboflow, pré-annotation Gemini) et formation de l'équipe Cabek pour des résultats homogènes.",
      "Présentation du système aux futurs utilisateurs (experts) : fonctionnalités, limites et recueil de retours.",
    ],
    tags: ["YOLOv11-seg", "PyTorch", "OpenCV", "pandas", "Streamlit", "CVAT", "Roboflow", "Gemini"],
  },
  {
    id: "agents-ia",
    title: "Agents IA & automatisation",
    context: "Cabek · CDMA Solutions",
    desc: "Agents basés sur les LLM pour l'information client et le suivi de dossiers.",
    highlights: [
      "Assistant RAG d'information client : chunks, embeddings, base vectorielle, prompt système structuré contre les hallucinations.",
      "Agent de suivi de dossier connecté à la base de données, avec appels d'outils.",
      "Automatisations avec n8n, API et webhooks.",
    ],
    tags: ["n8n", "Gemini", "Claude API", "RAG", "Base vectorielle", "Webhooks"],
  },
  {
    id: "frmpas",
    title: "FRMPAS — site web & application mobile",
    context: "Fédération de plongée · frmpas.org",
    desc: "Front-end du site web, API Laravel et application mobile Flutter reliée à cette API, en collaboration avec l'équipe backend.",
    highlights: [
      "Site web : Laravel, HTML, CSS, JavaScript.",
      "Application mobile Flutter connectée à l'API Laravel.",
      "Bases de données MySQL.",
    ],
    tags: ["Laravel", "PHP", "MySQL", "Flutter", "Dart", "JavaScript"],
  },
  {
    id: "flutter-cabek",
    title: "Applications mobiles Flutter d'expertise automobile",
    context: "Cabek Messaging · CDMA Pro",
    desc: "Applications mobiles pour la gestion et le suivi des dossiers d'expertise.",
    highlights: [
      "Gestion et suivi des dossiers, missions et affectation des intervenants.",
      "Interfaces de chiffrage et suivi documentaire (photos, PDF).",
      "Firebase et intégration d'API REST (Dio).",
    ],
    tags: ["Flutter", "Dart", "Firebase", "Dio", "API REST"],
  },
  {
    id: "web-metier",
    title: "Applications web métier & API",
    context: "CDMA Solutions",
    desc: "Sites et applications web sur mesure, avec API sécurisées.",
    highlights: [
      "Sites et applications en Laravel, PHP, MySQL.",
      "API REST en Node.js avec sécurisation des accès et des droits.",
      "Intégration de fonctionnalités d'IA via API et JSON.",
    ],
    tags: ["Laravel", "Node.js", "PHP", "MySQL", "API REST"],
  },
];

export const personalProjects = [
  { id: 1, title: "Tic Tac Toe Game", desc: "Projet React js.", image: "/tictac.png" },
  { id: 2, title: "Pomodoro Timer and Todo List", desc: "Projet React js.", image: "/todo.png" },
  { id: 3, title: "Site Web de Pâtisserie", desc: "Projet Laravel.", image: "/donut.png" },
];

export const skillGroups = [
  {
    title: "Machine Learning & Deep Learning",
    items: ["Apprentissage supervisé", "CNN", "Entraînement & réentraînement", "Évaluation (mAP)", "Analyse d'erreurs", "scikit-learn", "PyTorch"],
  },
  {
    title: "Vision par ordinateur",
    items: ["Segmentation d'instances (YOLOv11-seg)", "Détection d'objets", "OpenCV", "OCR", "CVAT", "Roboflow", "Pré-annotation IA (Gemini)", "Streamlit"],
  },
  {
    title: "Data & BI",
    items: ["Python", "pandas", "NumPy", "Matplotlib", "SQL", "Excel", "Power BI", "Entrepôts de données (DWH)", "ETL", "Data Mining", "Statistiques", "Qualité & gouvernance des données"],
  },
  {
    title: "LLM, RAG & agents IA",
    items: ["n8n", "Gemini", "Claude API", "Prompts structurés", "Appels d'outils", "RAG (chunks, embeddings, base vectorielle)", "API & webhooks"],
  },
  {
    title: "Développement web & API",
    items: ["Laravel", "PHP", "Node.js", "JavaScript", "React", "HTML / CSS", "API REST sécurisées", "Intégration d'API tierces"],
  },
  {
    title: "Bases de données",
    items: ["SQL", "MySQL", "PostgreSQL / Supabase", "Firestore", "SQL Server"],
  },
  {
    title: "Mobile & outils",
    items: ["Flutter", "Dart", "Dio", "Git / GitHub", "Vercel", "Docker", "CI/CD", "Tests automatisés", "Claude Code (relecture, tests, validation)"],
  },
];

export const experience = [
  {
    role: "Développeuse en Intelligence Artificielle & Full Stack",
    org: "CDMA Solutions, Casablanca",
    period: "Nov. 2024 – Oct. 2026",
    note: "Projets pour Cabek (expertise automobile)",
  },
  {
    role: "Stagiaire Développeuse Full Stack",
    org: "CDMA Solutions, Casablanca",
    period: "Avr. 2024 – Mai 2024",
    note: "Site e-commerce Laravel + MySQL (commande et paiement en ligne).",
  },
];

export const education = [
  { title: "Licence professionnelle, Ingénierie des données", place: "ENSAM Casablanca", period: "2026", note: "Data Mining, statistiques, Python pour la Data Science, SQL, entrepôts de données, Power BI, Big Data, gouvernance des données." },
  { title: "Technicien Spécialisé, Développement Digital Full Stack", place: "ISGI Casablanca", period: "2022 – 2024" },
  { title: "Baccalauréat, Sciences Physiques", place: "Lycée Khadija, Casablanca", period: "2021 – 2022" },
];

export const languages = ["Arabe (langue maternelle)", "Français B2", "Anglais B2"];
