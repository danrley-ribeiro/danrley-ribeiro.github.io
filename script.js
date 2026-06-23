// --- Theme Management ---
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.querySelector('.theme-icon');

// Check for saved theme preference or system preference
const savedTheme = localStorage.getItem('theme');
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

const setTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    themeIcon.className = theme === 'light' ? 'ph ph-sun theme-icon' : 'ph ph-moon theme-icon';
};

// Initialize theme
if (savedTheme) {
    setTheme(savedTheme);
} else {
    setTheme(systemPrefersDark ? 'dark' : 'light');
}

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    setTheme(currentTheme === 'dark' ? 'light' : 'dark');
});


// --- i18n Translations ---
const translations = {
    pt: {
        title: "Danrley Ribeiro | Desenvolvedor e Analista de Dados",
        nav_home: "Home",
        nav_exp: "Experiência",
        nav_edu: "Educação",
        nav_skills: "Habilidades",
        hero_greeting: "Olá, eu sou",
        hero_role: "Desenvolvedor & Analista de Dados",
        btn_contact: "Entrar em contato",
        exp_title: "Experiência Profissional",
        exp1_role: "Desenvolvedor e Analista de Dados",
        exp1_date: "2024 - Presente",
        exp1_desc: "Atuação com Power BI, ETL, Snowflake, BigQuery, Flutter, React, Python, Bizagi, Firebase e Google Cloud Platform.",
        exp2_role: "Estagiário de Dados",
        exp2_date: "2023 - 2024",
        exp2_desc: "Criação de Dashboards, processos de ETL e desenvolvimento de Views e Queries para análise de dados.",
        exp3_role: "Estagiário de Suporte em TI",
        exp3_desc: "Instalação, manutenção e suporte em laboratórios Linux/Windows de informática no Instituto Federal.",
        edu_title: "Formação Acadêmica",
        edu1_course: "Bacharelado em Sistemas de Informação",
        edu1_inst: "UFSC - Universidade Federal de Santa Catarina",
        edu1_status: "Em andamento",
        edu2_course: "Técnico Integrado em Informática",
        edu2_inst: "Instituto Federal do Pará (IFPA)",
        edu2_status: "Concluído",
        skills_title: "Habilidades Técnicas",
        skills_extra: "+ Bizagi, Bonita BPM, LLMs (Local & API), SQL/NoSQL, Coolify",
        lang_title: "Idiomas",
        lang_pt: "Português",
        lang_en: "Inglês",
        lang_de: "Alemão",
        lvl_native: "Nativo",
        lvl_advanced: "Avançado",
        soft_title: "Soft Skills",
        soft1: "Trabalho em equipe",
        soft2: "Resolução de problemas",
        soft3: "Curiosidade",
        soft4: "Flexibilidade",
        footer: "&copy; 2026 Danrley Moreira Ribeiro."
    },
    en: {
        title: "Danrley Ribeiro | Developer & Data Analyst",
        nav_home: "Home",
        nav_exp: "Experience",
        nav_edu: "Education",
        nav_skills: "Skills",
        hero_greeting: "Hello, I am",
        hero_role: "Developer & Data Analyst",
        btn_contact: "Get in touch",
        exp_title: "Professional Experience",
        exp1_role: "Developer & Data Analyst",
        exp1_date: "2024 - Present",
        exp1_desc: "Worked with Power BI, ETL, Snowflake, BigQuery, Flutter, React, Python, Bizagi, Firebase and Google Cloud Platform.",
        exp2_role: "Data Intern",
        exp2_date: "2023 - 2024",
        exp2_desc: "Dashboard creation, ETL processes and development of Views and Queries for data analysis.",
        exp3_role: "IT Support Intern",
        exp3_desc: "Installation, maintenance and support for Linux/Windows computer labs at the Federal Institute.",
        edu_title: "Education",
        edu1_course: "Bachelor of Information Systems",
        edu1_inst: "UFSC - Federal University of Santa Catarina",
        edu1_status: "In progress",
        edu2_course: "Integrated Technical Degree in IT",
        edu2_inst: "Federal Institute of Pará (IFPA)",
        edu2_status: "Completed",
        skills_title: "Technical Skills",
        skills_extra: "+ Bizagi, Bonita BPM, LLMs (Local & API), SQL/NoSQL, Coolify",
        lang_title: "Languages",
        lang_pt: "Portuguese",
        lang_en: "English",
        lang_de: "German",
        lvl_native: "Native",
        lvl_advanced: "Advanced",
        soft_title: "Soft Skills",
        soft1: "Teamwork",
        soft2: "Problem Solving",
        soft3: "Curiosity",
        soft4: "Flexibility",
        footer: "&copy; 2026 Danrley Moreira Ribeiro."
    },
    de: {
        title: "Danrley Ribeiro | Entwickler & Datenanalyst",
        nav_home: "Startseite",
        nav_exp: "Erfahrung",
        nav_edu: "Bildung",
        nav_skills: "Fähigkeiten",
        hero_greeting: "Hallo, ich bin",
        hero_role: "Entwickler & Datenanalyst",
        btn_contact: "Kontakt aufnehmen",
        exp_title: "Berufserfahrung",
        exp1_role: "Entwickler und Datenanalyst",
        exp1_date: "2024 - Heute",
        exp1_desc: "Arbeit mit Power BI, ETL, Snowflake, BigQuery, Flutter, React, Python, Bizagi, Firebase und Google Cloud Platform.",
        exp2_role: "Datenpraktikant",
        exp2_date: "2023 - 2024",
        exp2_desc: "Erstellung von Dashboards, ETL-Prozessen und Entwicklung von Views und Queries zur Datenanalyse.",
        exp3_role: "IT-Support-Praktikant",
        exp3_desc: "Installation, Wartung und Support von Linux/Windows-Computerlaboren am Federal Institute.",
        edu_title: "Akademische Bildung",
        edu1_course: "Bachelor in Informationssystemen",
        edu1_inst: "UFSC - Bundesuniversität Santa Catarina",
        edu1_status: "In Bearbeitung",
        edu2_course: "Integrierter technischer Abschluss in IT",
        edu2_inst: "Bundesinstitut von Pará (IFPA)",
        edu2_status: "Abgeschlossen",
        skills_title: "Technische Fähigkeiten",
        skills_extra: "+ Bizagi, Bonita BPM, LLMs (Lokal & API), SQL/NoSQL, Coolify",
        lang_title: "Sprachen",
        lang_pt: "Portugiesisch",
        lang_en: "Englisch",
        lang_de: "Deutsch",
        lvl_native: "Muttersprache",
        lvl_advanced: "Fortgeschritten",
        soft_title: "Soft Skills",
        soft1: "Teamfähigkeit",
        soft2: "Problemlösung",
        soft3: "Neugierde",
        soft4: "Flexibilität",
        footer: "&copy; 2026 Danrley Moreira Ribeiro."
    }
};

const langSelect = document.getElementById('lang-select');

// Set language function
const setLanguage = (lang) => {
    document.documentElement.lang = lang;
    localStorage.setItem('lang', lang);
    langSelect.value = lang;
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            if (el.tagName === 'TITLE') {
                document.title = translations[lang][key];
            } else {
                el.innerHTML = translations[lang][key];
            }
        }
    });
};

// Initialize language
const savedLang = localStorage.getItem('lang') || 'pt';
setLanguage(savedLang);

langSelect.addEventListener('change', (e) => {
    setLanguage(e.target.value);
});


// --- UI Interactions ---

// Smooth Scrolling for navigation links
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Offset for fixed header
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for fade-in animations on scroll
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
});

// Add a slight interactive movement to the blobs based on mouse position
document.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    const blob1 = document.querySelector('.blob-1');
    const blob2 = document.querySelector('.blob-2');
    
    if(blob1 && blob2) {
        blob1.style.transform = `translate(${x * 30}px, ${y * 30}px)`;
        blob2.style.transform = `translate(-${x * 30}px, -${y * 30}px)`;
    }
});

// --- Photo Modal ---
const photoModal = document.getElementById('photo-modal');
const openModalBtn = document.getElementById('open-photo-modal');
const closeModalBtn = document.getElementById('close-photo-modal');

if (openModalBtn && photoModal && closeModalBtn) {
    openModalBtn.addEventListener('click', () => {
        photoModal.classList.add('show');
    });

    closeModalBtn.addEventListener('click', () => {
        photoModal.classList.remove('show');
    });

    // Close modal when clicking outside the image
    photoModal.addEventListener('click', (e) => {
        if (e.target === photoModal) {
            photoModal.classList.remove('show');
        }
    });
}
