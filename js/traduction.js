/*========== LANGUAGE SWITCH ==========*/

const translations = {
  fr: {
    nav_home: "Accueil",
    nav_education: "Parcours",
    nav_skills: "Compétences",
    nav_internships: "Stages",
    nav_events: "Expérience",
    nav_courses: "Matières & TP",
    nav_interests: "Passions",
    nav_quiz: "Quiz",
    nav_contact: "Contact",
    nav_testimonial: "Témoignage IIT",
    home_subtitle:
      "Bonjour ! Je suis Bechir Najjar, étudiant en cycle ingénieur en Informatique à l'IIT, diplômé en Sciences Informatiques, spécialité Big Data & Analyse de Données.",
    home_title_prefix: "Futur Ingénieur en",
    home_typed: "Intelligence Artificielle",
    home_desc:
      "Passionné par l'informatique et les nouvelles technologies, je m'intéresse au développement logiciel, au Big Data et à l'Intelligence Artificielle. À travers mes projets et expériences professionnelles, je cherche à concevoir des solutions innovantes, performantes et adaptées aux besoins réels.",
    home_btn: "Découvrir mon parcours",
    qualification_title: "Mon Parcours Académique",
    qualification_subtitle: "Diplômes & Formations",

    degree_1: "Cycle Ingénieur en Génie Informatique",
    school_1: "Institut International de Technologie (IIT) - Sfax",
    date_1: "2026 - Présent",

    degree_2: "Licence en Sciences Informatiques",
    school_2:
      "Institut Supérieur d'Informatique et de Multimédia de Sfax (ISIMS)",
    date_2: "2023 - 2026",

    degree_3: "Baccalauréat en Mathématiques",
    school_3: "Lycée Secondaire Mongi Slim",
    date_3: "2023",

    diploma_btn: "Voir le diplôme",
    skills_title: "Mes Compétences Techniques",
    skills_subtitle: "Outils & Technologies",
    skills_programming: "Programmation & Développement Web",
    skills_frameworks: "Frameworks & Développement",
    skills_database: "Bases de Données",
    skills_ai: "IA, Data & Machine Learning",
    skills_systems: "Systèmes & Outils",
    skills_networks: "Réseaux & Méthodologies",

    certifications_title: "Certifications & Formations",
    certifications_subtitle: "Formations, attestations & distinctions",
    experience_title: "Stages & Expériences Professionnelles",
    experience_subtitle: "Mon parcours professionnel",

    experience_1_title:
      "Projet de Fin d'Études — Système prédictif d'incidents",
    experience_1_duration: "Projet de fin d'études · 2026",
    experience_1_desc:
      "Développement d'une plateforme de supervision et de prédiction des incidents Home Gateway à l'aide de CatBoost et LSTM. Utilisation de FastAPI, React, TimescaleDB, Docker et Grafana.",

    experience_2_title: "Stage Full Stack — Application Home Gateway",
    experience_2_duration: "Juillet – Août 2025 · 2 mois",
    experience_2_desc:
      "Développement d'une application MERN avec API REST, gestion MongoDB, tableau de bord en temps réel et lecture de codes-barres. Découverte d'OpenWrt, TR-069 et TR-369.",

    experience_3_title: "Stage d'initiation — Informatique & Systèmes",
    experience_3_duration: "Juillet 2024 · 1 mois",
    experience_3_desc:
      "Découverte de l'administration informatique, utilisation de SCCM, Active Directory et SQL Server, déploiement d'applications et intégration de postes dans un domaine Windows.",
    /* ===== PAGE 5 : EVENTS ===== */

    events_title: "Manifestations Scientifiques & Formations",
    events_subtitle: "Participation, apprentissage & développement personnel",
    filter_all: "Tout",
    filter_competition: "Compétitions",
    filter_workshop: "Formations",
    event_1_desc:
      "Participation à une compétition internationale de programmation organisée par IEEE, mettant à l'épreuve la logique, l'algorithmique et la résolution de problèmes.",
    event_2_desc:
      "Participation à une activité de formation ou d'accompagnement dans le cadre du PPP 2024.",
    event_3_desc:
      "Participation à une activité autour du self-branding et de la valorisation de son identité professionnelle.",

    /* ===== PAGE 6 : SUBJECTS ===== */

    subjects_title: "Matières Étudiées & Projets Réalisés",
    subjects_subtitle: "Connaissances théoriques et réalisations pratiques",
    tab_courses: "Matières étudiées",
    tab_projects: "TP & Projets",
    subject_1: "Programmation Web I",
    subject_2: "Algorithmique",
    subject_3: "Bases de Données",
    subject_4: "Architecture des Ordinateurs",
    subject_5: "Mathématiques",
    subject_6: "Systèmes d'Exploitation",
    project_1_desc:
      "Mini-projet de gestion et d'organisation intelligente des fichiers.",
    project_2_title: "Prédiction d'incidents Home Gateway",
    project_2_desc:
      "Système de supervision et de prédiction des incidents des Home Gateways grâce aux modèles de Machine Learning.",
    project_3_desc:
      "Solution d'analyse d'images automobiles pour détecter les dommages, identifier les pièces et estimer leur gravité.",

    /* ===== PAGE 7 : PASSIONS ===== */

    passions_title: "Passions, Sports & Qualités Personnelles",
    passions_subtitle: "Ce qui me motive au quotidien",
    passion_1: "Handball",
    passion_1_desc:
      "Pratiqué pendant huit ans, le handball m'a permis de développer l'esprit d'équipe, la discipline et la persévérance.",
    passion_2: "Intelligence Artificielle",
    passion_2_desc:
      "Je m'intéresse au Machine Learning, au Deep Learning et à la création de solutions intelligentes.",
    passion_3: "Technologie & Jeux vidéo",
    passion_3_desc:
      "J'apprécie les nouvelles technologies, le développement logiciel et l'univers des jeux vidéo.",
    qualities_title: "Mes qualités personnelles",
    quality_1: "Esprit d'équipe",
    quality_2: "Curiosité",
    quality_3: "Rigueur",
    quality_4: "Persévérance",
    quality_5: "Créativité",
    quality_6: "Autonomie",

    /* ===== PAGE 8 : QUIZ ===== */

    quiz_title: "Quiz Informatique",
    quiz_subtitle: "Testez vos connaissances en informatique",
    quiz_submit: "Valider mes réponses",
    quiz_retry: "Recommencer",

    /* ===== PAGE 9 : CONTACT ===== */

    contact_title: "Me Contacter",
    contact_subtitle: "Envoyez-moi un message",
    contact_location_title: "Localisation",
    contact_name: "Nom complet",
    contact_email: "Adresse Email",
    contact_subject: "Sujet",
    contact_message: "Votre message",
    contact_send: "Envoyer le message",
    contact_mail:"Email",
    contact_phone:"Téléphone",
    country:"Sfax, Tunisie",

    /* ===== PAGE 10 : TESTIMONIAL ===== */

    testimonial_title: "Mon Témoignage sur l'IIT",
    testimonial_subtitle: "Institut International de Technologie",
    testimonial_description:
      "Mon expérience à l'Institut International de Technologie (IIT) est jusqu'à présent très positive. Actuellement en première année du cycle ingénieur en Génie Informatique, je découvre de nouvelles connaissances et approfondis progressivement mes compétences dans différents domaines de l'informatique. J'apprécie particulièrement l'aspect pratique de la formation ainsi que les opportunités d'apprentissage et de découverte de nouvelles technologies. Je suis motivé à poursuivre ce parcours, à relever de nouveaux défis et à continuer de développer mes compétences afin d'atteindre mes objectifs professionnels.",
    testimonial_role: "Cycle Ingénieur en Génie Informatique — IIT",
  },

  en: {
    nav_home: "Home",
    nav_education: "Education",
    nav_skills: "Skills",
    nav_internships: "Internships",
    nav_events: "Events",
    nav_courses: "Courses & Labs",
    nav_interests: "Interests",
    nav_quiz: "Quiz",
    nav_contact: "Contact",
    nav_testimonial: "IIT Testimonial",
    home_subtitle:
      "Hi! I'm Bechir Najjar, a Computer Engineering student at IIT, holding a Bachelor's degree in Computer Science, specializing in Big Data & Data Analytics.",
    home_title_prefix: "Aspiring Engineer in",
    home_typed: "Artificial Intelligence",
    home_desc:
      "Passionate about computer science and emerging technologies, I am interested in software development, Big Data, and Artificial Intelligence. Through my projects and professional experiences, I strive to build innovative, efficient, and practical solutions.",
    home_btn: "Explore my background",
    qualification_title: "Academic Background",
    qualification_subtitle: "Degrees & Education",

    degree_1: "Engineering Degree in Computer Science",
    school_1: "International Institute of Technology (IIT) - Sfax",
    date_1: "2026 - Present",

    degree_2: "Bachelor's Degree in Computer Science",
    school_2:
      "Higher Institute of Computer Science and Multimedia of Sfax (ISIMS)",
    date_2: "2023 - 2026",

    degree_3: "Mathematics Baccalaureate",
    school_3: "Mongi Slim Secondary School",
    date_3: "2023",

    diploma_btn: "View Diploma",
    skills_title: "My Technical Skills",
    skills_subtitle: "Tools & Technologies",
    skills_programming: "Programming & Web Development",
    skills_frameworks: "Frameworks & Development",
    skills_database: "Databases",
    skills_ai: "AI, Data & Machine Learning",
    skills_systems: "Systems & Tools",
    skills_networks: "Networking & Methodologies",

    certifications_title: "Certifications & Training",
    certifications_subtitle: "Courses, certificates & achievements",
    experience_title: "Internships & Professional Experience",
    experience_subtitle: "My Professional Journey",

    experience_1_title:
      "Final Year Project — Predictive Home Gateway Incident System",
    experience_1_duration: "Final Year Project · 2026",
    experience_1_desc:
      "Development of a monitoring and incident prediction platform for Home Gateways using CatBoost and LSTM. Technologies: FastAPI, React, TimescaleDB, Docker and Grafana.",

    experience_2_title: "Full Stack Internship — Home Gateway Application",
    experience_2_duration: "July – August 2025 · 2 months",
    experience_2_desc:
      "Development of a MERN application with REST APIs, MongoDB data management, a real-time dashboard and barcode scanning. Exposure to OpenWrt, TR-069 and TR-369.",

    experience_3_title: "Introductory IT Internship — Systems & IT",
    experience_3_duration: "July 2024 · 1 month",
    experience_3_desc:
      "Introduction to IT administration, working with SCCM, Active Directory and SQL Server, application deployment and integrating workstations into a Windows domain.",
    events_title: "Scientific Events & Training Workshops",
    events_subtitle: "Participation, learning & personal development",
    filter_all: "All",
    filter_competition: "Competitions",
    filter_workshop: "Workshops",
    event_1_desc:
      "Participation in an international programming competition organized by IEEE, challenging problem-solving, algorithmic thinking and logical reasoning.",
    event_2_desc:
      "Participation in a training or support activity as part of PPP 2024.",
    event_3_desc:
      "Participation in an activity focused on self-branding and developing a professional identity.",

    subjects_title: "Studied Courses & Completed Projects",
    subjects_subtitle: "Theoretical knowledge and practical achievements",
    tab_courses: "Studied Courses",
    tab_projects: "Labs & Projects",
    subject_1: "Web Programming I",
    subject_2: "Algorithms",
    subject_3: "Databases",
    subject_4: "Computer Architecture",
    subject_5: "Mathematics",
    subject_6: "Operating Systems",
    project_1_desc:
      "A mini-project for intelligent file management and organization.",
    project_2_title: "Home Gateway Incident Prediction",
    project_2_desc:
      "A monitoring and incident prediction system for Home Gateways using Machine Learning models.",
    project_3_desc:
      "An image analysis solution for detecting vehicle damage, identifying parts and estimating damage severity.",

    passions_title: "Passions, Sports & Personal Qualities",
    passions_subtitle: "What motivates me every day",
    passion_1: "Handball",
    passion_1_desc:
      "Practiced for eight years, handball helped me develop teamwork, discipline and perseverance.",
    passion_2: "Artificial Intelligence",
    passion_2_desc:
      "I am interested in Machine Learning, Deep Learning and building intelligent solutions.",
    passion_3: "Technology & Video Games",
    passion_3_desc:
      "I enjoy emerging technologies, software development and the world of video games.",
    qualities_title: "My Personal Qualities",
    quality_1: "Teamwork",
    quality_2: "Curiosity",
    quality_3: "Attention to Detail",
    quality_4: "Perseverance",
    quality_5: "Creativity",
    quality_6: "Autonomy",

    quiz_title: "Computer Science Quiz",
    quiz_subtitle: "Test your computer science knowledge",
    quiz_submit: "Submit my answers",
    quiz_retry: "Try Again",

    contact_title: "Contact Me",
    contact_subtitle: "Send me a message",
    contact_location_title: "Location",
    contact_name: "Full Name",
    contact_email: "Email Address",
    contact_subject: "Subject",
    contact_message: "Your Message",
    contact_send: "Send Message",
    contact_email:"Mail",
    contact_phone:"Phone",
    country:"Sfax, Tunisia",


    testimonial_title: "My Testimonial about IIT",
    testimonial_subtitle: "International Institute of Technology",
    testimonial_description:
      "My experience at the International Institute of Technology (IIT) has been very positive so far. I am currently in my first year of the Computer Engineering program, where I am gaining new knowledge and gradually strengthening my skills in various areas of computer science. I particularly appreciate the practical aspect of the program, as well as the learning opportunities and the chance to explore new technologies. I am motivated to continue this journey, take on new challenges, and keep developing my skills in order to achieve my professional goals.",
    testimonial_role: "Computer Engineering Student — IIT",
  },
};

/* Change language */

function changeLanguage(lang) {
  const elements = document.querySelectorAll("[data-i18n]");

  elements.forEach((element) => {
    const key = element.dataset.i18n;

    if (translations[lang][key]) {
      element.textContent = translations[lang][key];
    }
  });

  document.documentElement.lang = lang;

  localStorage.setItem("language", lang);
  restartTyping(lang);
}

/* Language buttons */

const btnFR = document.getElementById("lang-fr");
const btnEN = document.getElementById("lang-en");

btnFR.addEventListener("click", () => {
  changeLanguage("fr");
});

btnEN.addEventListener("click", () => {
  changeLanguage("en");
});

/* Load saved language */

const savedLanguage = localStorage.getItem("language") || "fr";

/*========== MOBILE MENU ==========*/

const navMenu = document.getElementById("navbar");
const navToggle = document.getElementById("nav-toggle");
const navClose = document.getElementById("nav-close");

/* Open menu */

navToggle.addEventListener("click", () => {
  navMenu.classList.add("show-menu");
});

/* Close menu */

navClose.addEventListener("click", () => {
  navMenu.classList.remove("show-menu");
});

/* Close menu after clicking a link */

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
  });
});

/*========== TYPING EFFECT ==========*/

const typedElement = document.getElementById("home-typed");

const typedWords = {
  fr: [
    "Développement Full Stack",
    "Intelligence Artificielle",
    "Big Data & Analyse de Données",
    "Développement Logiciel",
    "Systèmes & Technologies",
  ],

  en: [
    "Full Stack Development",
    "Artificial Intelligence",
    "Big Data & Data Analytics",
    "Software Development",
    "Systems & Technologies",
  ],
};

let typingTimer;
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function restartTyping(lang) {
  if (!typedElement) return;

  clearTimeout(typingTimer);

  wordIndex = 0;
  charIndex = 0;
  deleting = false;

  typeText(lang);
}

function typeText(lang) {
  const words = typedWords[lang] || typedWords.fr;
  const currentWord = words[wordIndex];

  typedElement.textContent = currentWord.substring(0, charIndex);

  let delay = deleting ? 45 : 100;

  if (!deleting && charIndex < currentWord.length) {
    charIndex++;
  } else if (deleting && charIndex > 0) {
    charIndex--;
  } else if (!deleting) {
    deleting = true;
    delay = 1200;
  } else {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    delay = 300;
  }

  typingTimer = setTimeout(() => {
    typeText(lang);
  }, delay);
}

/* Start typing effect */

restartTyping(document.documentElement.lang);
changeLanguage(savedLanguage);
