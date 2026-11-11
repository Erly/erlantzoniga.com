// --- Dynamic Career Years ---
const START_YEAR = 2012;
const yearsExperience = Math.max(13, new Date().getFullYear() - START_YEAR);

// --- Translations Dictionary ---
const translations = {
    es: {
        // Navigation
        navStack: "Stack",
        navExperience: "Experiencia",
        navProjects: "Proyectos",
        navEducation: "Educación",
        navLanguages: "Idiomas",
        printLabel: "Imprimir o guardar PDF",
        themeToLight: "Cambiar a modo claro",
        themeToDark: "Cambiar a modo oscuro",

        // Hero
        heroBadge: "Arquitectura Cloud · Kubernetes · Ingeniería Backend",
        fullName: "Erlantz Oniga Ouro",
        jobTitle: "Ingeniero DevOps y Desarrollador Backend",
        location: "Bilbao, España",
        summaryContent: `Ingeniero DevOps y Desarrollador Backend con más de ${yearsExperience} años de experiencia en el diseño, desarrollo y despliegue de soluciones de software escalables y de alto rendimiento. Experto en la automatización de infraestructuras en la nube (Azure), orquestación de contenedores (Kubernetes, AKS) y prácticas de CI/CD. Sólida trayectoria en el ecosistema de Big Data (Spark, Kafka) y en la creación de microservicios robustos con C# (.NET) y Java (Spring Boot).`,
        metricYears: "Años de experiencia",
        metricCloudTitle: "Cloud & K8s Native",
        metricBackendTitle: "Backend & Big Data",

        // Tech Stack
        stackKicker: "Especialización Técnica",
        stackTitle: "Stack Tecnológico",
        stackCloudTitle: "Cloud e IaC",
        stackCloudDesc: "Arquitecturas escalables en la nube e infraestructura declarativa reproducible.",
        stackContainersTitle: "Contenedores y Orquestación",
        stackContainersDesc: "Plataformas contenerizadas de alta disponibilidad y empaquetado de cargas.",
        stackCicdTitle: "CI/CD y Automatización",
        stackCicdDesc: "Pipelines automatizados de integración, entrega continua y despliegues seguros.",
        stackBackendTitle: "Backend y Big Data",
        stackBackendDesc: "Microservicios, APIs REST de baja latencia y procesamiento en tiempo real.",

        // Experience
        experienceKicker: "Trayectoria Profesional",
        experienceTitle: "Experiencia Laboral",
        job1Title: "DevOps Engineer",
        job1Date: "Enero 2021 - Actualidad · Bilbao, España",
        job1Desc: "Responsable del diseño de arquitecturas cloud en Azure, automatizando el despliegue de infraestructura como código con Terraform y gestionando pipelines de CI/CD en Azure DevOps. Desarrollo de microservicios y APIs REST con C#, e implementación de soluciones IoT. Especializado en la orquestación de contenedores con Kubernetes (AKS/OpenShift) y el despliegue de aplicaciones mediante Helm.",
        job2Title: "Big Data / Backend Developer",
        job2Date: "Enero 2015 - Enero 2021 · Bilbao, España",
        job2Desc: "Creación de un pipeline de procesamiento de datos a gran escala utilizando Apache Spark, Kafka y Storm para el procesamiento en tiempo real. Desarrollo de APIs contenerizadas de alto rendimiento con Java (Spring Boot) y .NET Core, y construcción de un ERP a medida. Automatización del aprovisionamiento y despliegue de software con herramientas como Puppet y Gradle.",
        job3Title: "Software Developer",
        job3Date: "Septiembre 2012 - Enero 2015 · Bilbao, España",
        job3Desc: "Desarrollo de soluciones de gestión a medida, tanto para aplicaciones de escritorio como para plataformas web, utilizando principalmente el stack tecnológico de Microsoft (C#, ASP.NET, IIS, SQL Server) para satisfacer las necesidades de diversos clientes.",

        // GitHub Projects
        projectsKicker: "Código Abierto",
        projectsTitle: "Proyectos Destacados en GitHub",
        projectsViewAll: "Ver todos en GitHub",
        projectsError: "No se pudieron cargar los proyectos de GitHub en este momento.",
        noProjects: "No se encontraron proyectos públicos en GitHub.",
        noDescription: "Repositorio público sin descripción.",

        // Education
        educationKicker: "Formación Académica",
        educationTitle: "Educación y Formación",
        edu1Title: "Bachelor of Science (Honours) in Computing",
        edu1School: "University of Wales, Cardiff, Reino Unido",
        edu2Title: "Técnico Superior en Desarrollo de Aplicaciones Informáticas",
        edu2School: "C.F. Somorrostro, Muskiz, España",

        // Languages & Other
        skillsKicker: "Comunicación y Otros",
        skillsTitle: "Idiomas y Otros Datos",
        languagesTitle: "Idiomas",
        spanishName: "Español",
        basqueName: "Euskera",
        nativeBadge: "Nativo",
        englishName: "Inglés",
        englishLevelText: "Usuario Independiente / Avanzado (B2–C1)",
        listening: "Escucha: B2",
        reading: "Lectura: C1",
        writing: "Escritura: B2",
        speaking: "Producción Oral: B2",
        licenseTitle: "Permiso de Conducir",
        licenseType: "Permiso de tipo B",
        licenseSub: "Disponibilidad de vehículo y movilidad",

        // Footer
        footerBuilt: "Diseñado con HTML, CSS y"
    },
    en: {
        // Navigation
        navStack: "Stack",
        navExperience: "Experience",
        navProjects: "Projects",
        navEducation: "Education",
        navLanguages: "Languages",
        printLabel: "Print or save as PDF",
        themeToLight: "Switch to light mode",
        themeToDark: "Switch to dark mode",

        // Hero
        heroBadge: "Cloud Architecture · Kubernetes · Backend Engineering",
        fullName: "Erlantz Oniga Ouro",
        jobTitle: "DevOps Engineer & Backend Developer",
        location: "Bilbao, Spain",
        summaryContent: `DevOps Engineer and Backend Developer with over ${yearsExperience} years of experience designing, developing, and deploying scalable, high-performance software solutions. Expert in cloud infrastructure automation (Azure), container orchestration (Kubernetes, AKS), and CI/CD practices. Strong track record in the Big Data ecosystem (Spark, Kafka) and in building robust microservices with C# (.NET) and Java (Spring Boot).`,
        metricYears: "Years of experience",
        metricCloudTitle: "Cloud & K8s Native",
        metricBackendTitle: "Backend & Big Data",

        // Tech Stack
        stackKicker: "Technical Expertise",
        stackTitle: "Tech Stack",
        stackCloudTitle: "Cloud & IaC",
        stackCloudDesc: "Scalable cloud architectures and reproducible declarative infrastructure.",
        stackContainersTitle: "Containers & Orchestration",
        stackContainersDesc: "High-availability containerized platforms and workload packaging.",
        stackCicdTitle: "CI/CD & Automation",
        stackCicdDesc: "Automated continuous integration, delivery pipelines, and reliable rollouts.",
        stackBackendTitle: "Backend & Big Data",
        stackBackendDesc: "Low-latency REST APIs, microservices, and real-time stream processing.",

        // Experience
        experienceKicker: "Career Path",
        experienceTitle: "Work Experience",
        job1Title: "DevOps Engineer",
        job1Date: "January 2021 - Present · Bilbao, Spain",
        job1Desc: "Responsible for designing cloud architectures in Azure, automating infrastructure as code deployments with Terraform, and managing CI/CD pipelines in Azure DevOps. Developing microservices and REST APIs with C#, and implementing IoT solutions. Specialized in container orchestration with Kubernetes (AKS/OpenShift) and application delivery using Helm.",
        job2Title: "Big Data / Backend Developer",
        job2Date: "January 2015 - January 2021 · Bilbao, Spain",
        job2Desc: "Built a large-scale data processing pipeline using Apache Spark, Kafka, and Storm for real-time event streaming. Developed high-performance containerized APIs with Java (Spring Boot) and .NET Core, and engineered a custom ERP. Automated software provisioning and deployment with Puppet and Gradle.",
        job3Title: "Software Developer",
        job3Date: "September 2012 - January 2015 · Bilbao, Spain",
        job3Desc: "Developed custom business management solutions across desktop and web platforms, primarily utilizing the Microsoft technology stack (C#, ASP.NET, IIS, SQL Server) tailored to diverse client needs.",

        // GitHub Projects
        projectsKicker: "Open Source",
        projectsTitle: "Featured GitHub Projects",
        projectsViewAll: "View all on GitHub",
        projectsError: "Could not load GitHub projects at this time.",
        noProjects: "No public GitHub projects found.",
        noDescription: "Public repository without a description.",

        // Education
        educationKicker: "Academic Background",
        educationTitle: "Education & Training",
        edu1Title: "Bachelor of Science (Honours) in Computing",
        edu1School: "University of Wales, Cardiff, United Kingdom",
        edu2Title: "Higher National Diploma in Computer Application Development",
        edu2School: "C.F. Somorrostro, Muskiz, Spain",

        // Languages & Other
        skillsKicker: "Communication & Credentials",
        skillsTitle: "Languages & Other Info",
        languagesTitle: "Languages",
        spanishName: "Spanish",
        basqueName: "Basque",
        nativeBadge: "Native",
        englishName: "English",
        englishLevelText: "Independent / Advanced User (B2–C1)",
        listening: "Listening: B2",
        reading: "Reading: C1",
        writing: "Writing: B2",
        speaking: "Spoken Production: B2",
        licenseTitle: "Driving License",
        licenseType: "Type B License",
        licenseSub: "Full mobility & vehicle availability",

        // Footer
        footerBuilt: "Built with HTML, CSS &"
    }
};

// --- Language Color Palette for GitHub Cards ---
const LANGUAGE_COLORS = {
    "C#": "#178600",
    "Dart": "#00B4AB",
    "Java": "#b07219",
    "Kotlin": "#A97BFF",
    "JavaScript": "#f1e05a",
    "TypeScript": "#3178c6",
    "Python": "#3572A5",
    "Go": "#00ADD8",
    "Shell": "#89e051",
    "HTML": "#e34c26",
    "HCL": "#844FBA"
};

let currentLang = "es";
let githubState = { status: "loading", repos: [] };

// --- Localization ---
function getInitialLanguage() {
    const urlLang = new URLSearchParams(window.location.search).get("lang");
    if (urlLang === "es" || urlLang === "en") return urlLang;
    const saved = localStorage.getItem("lang");
    if (saved === "es" || saved === "en") return saved;
    const browserLang = (navigator.language || "").toLowerCase();
    return browserLang.startsWith("es") || browserLang.startsWith("eu") ? "es" : "en";
}

function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    localStorage.setItem("lang", lang);

    const esBtn = document.getElementById("lang-es");
    const enBtn = document.getElementById("lang-en");
    esBtn.classList.toggle("is-active", lang === "es");
    enBtn.classList.toggle("is-active", lang === "en");
    esBtn.setAttribute("aria-pressed", String(lang === "es"));
    enBtn.setAttribute("aria-pressed", String(lang === "en"));

    const dict = translations[lang];
    document.querySelectorAll("[data-translate]").forEach((el) => {
        const key = el.getAttribute("data-translate");
        if (dict[key]) {
            el.textContent = dict[key];
        }
    });

    const printBtn = document.getElementById("print-cv");
    if (printBtn) {
        printBtn.setAttribute("aria-label", dict.printLabel);
        printBtn.setAttribute("title", dict.printLabel);
    }

    updateThemeToggleA11y();
    renderGitHubProjects();
}

// --- Theme Management ---
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");
const metaThemeColor = document.querySelector('meta[name="theme-color"]');

function getCurrentTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function updateThemeToggleA11y() {
    const isDark = getCurrentTheme() === "dark";
    const dict = translations[currentLang];
    const label = isDark ? dict.themeToLight : dict.themeToDark;
    themeToggle.setAttribute("aria-label", label);
    themeToggle.setAttribute("title", label);
}

function applyTheme(theme) {
    const normalized = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", normalized);

    if (normalized === "dark") {
        themeIcon.classList.remove("fa-moon");
        themeIcon.classList.add("fa-sun");
        if (metaThemeColor) metaThemeColor.setAttribute("content", "#0b1120");
    } else {
        themeIcon.classList.remove("fa-sun");
        themeIcon.classList.add("fa-moon");
        if (metaThemeColor) metaThemeColor.setAttribute("content", "#f8fafc");
    }

    updateThemeToggleA11y();
}

themeToggle.addEventListener("click", () => {
    const nextTheme = getCurrentTheme() === "dark" ? "light" : "dark";
    localStorage.setItem("theme", nextTheme);
    applyTheme(nextTheme);
});

// --- GitHub Projects Fetcher & Safe DOM Renderer ---
const GITHUB_CACHE_KEY = "erlantz_github_repos_v2";

function renderGitHubProjects() {
    const container = document.getElementById("github-projects-container");
    if (!container) return;

    if (githubState.status === "loading") return;

    container.replaceChildren();

    if (githubState.status === "error") {
        const msg = document.createElement("div");
        msg.className = "surface-card project-message";
        msg.textContent = translations[currentLang].projectsError;
        container.appendChild(msg);
        return;
    }

    if (!githubState.repos.length) {
        const msg = document.createElement("div");
        msg.className = "surface-card project-message";
        msg.textContent = translations[currentLang].noProjects;
        container.appendChild(msg);
        return;
    }

    githubState.repos.forEach((repo) => {
        const card = document.createElement("a");
        card.className = "surface-card project-card";
        card.href = repo.html_url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";

        // Header
        const top = document.createElement("div");
        top.className = "project-card__top";

        const nameWrap = document.createElement("h3");
        nameWrap.className = "project-card__name";
        const bookIcon = document.createElement("i");
        bookIcon.className = "fa-solid fa-book-bookmark";
        bookIcon.setAttribute("aria-hidden", "true");
        const nameText = document.createElement("span");
        nameText.textContent = repo.name;
        nameWrap.append(bookIcon, nameText);

        const arrow = document.createElement("i");
        arrow.className = "fa-solid fa-arrow-up-right-from-square project-card__arrow";
        arrow.setAttribute("aria-hidden", "true");

        top.append(nameWrap, arrow);

        // Description
        const desc = document.createElement("p");
        desc.className = "project-card__desc";
        desc.textContent = repo.description || translations[currentLang].noDescription;

        // Footer
        const footer = document.createElement("div");
        footer.className = "project-card__footer";

        const langSpan = document.createElement("span");
        langSpan.className = "project-lang";
        if (repo.language) {
            const dot = document.createElement("span");
            dot.className = "lang-dot";
            dot.style.backgroundColor = LANGUAGE_COLORS[repo.language] || "#64748b";
            const langLabel = document.createElement("span");
            langLabel.textContent = repo.language;
            langSpan.append(dot, langLabel);
        }

        const stats = document.createElement("div");
        stats.className = "project-stats";

        const starStat = document.createElement("span");
        starStat.className = "project-stat";
        const starIcon = document.createElement("i");
        starIcon.className = "fa-solid fa-star";
        starIcon.setAttribute("aria-hidden", "true");
        const starCount = document.createElement("span");
        starCount.textContent = String(repo.stargazers_count ?? 0);
        starStat.append(starIcon, starCount);
        stats.appendChild(starStat);

        if (repo.forks_count > 0) {
            const forkStat = document.createElement("span");
            forkStat.className = "project-stat";
            const forkIcon = document.createElement("i");
            forkIcon.className = "fa-solid fa-code-fork";
            forkIcon.setAttribute("aria-hidden", "true");
            const forkCount = document.createElement("span");
            forkCount.textContent = String(repo.forks_count);
            forkStat.append(forkIcon, forkCount);
            stats.appendChild(forkStat);
        }

        footer.append(langSpan, stats);
        card.append(top, desc, footer);
        container.appendChild(card);
    });
}

async function fetchGitHubProjects() {
    const username = "erly";
    const apiUrl = `https://api.github.com/users/${username}/repos?per_page=100&type=owner`;

    try {
        const cached = sessionStorage.getItem(GITHUB_CACHE_KEY);
        if (cached) {
            githubState = { status: "ready", repos: JSON.parse(cached) };
            renderGitHubProjects();
            return;
        }
    } catch (_) {
        // Ignore storage errors
    }

    try {
        const response = await fetch(apiUrl, {
            headers: { Accept: "application/vnd.github+json" }
        });
        if (!response.ok) {
            throw new Error(`GitHub API HTTP ${response.status}`);
        }
        const allRepos = await response.json();

        const selected = allRepos
            .filter((repo) => !repo.fork && !repo.archived)
            .sort((a, b) => {
                if (b.stargazers_count !== a.stargazers_count) {
                    return b.stargazers_count - a.stargazers_count;
                }
                const aHasDesc = a.description ? 1 : 0;
                const bHasDesc = b.description ? 1 : 0;
                if (bHasDesc !== aHasDesc) {
                    return bHasDesc - aHasDesc;
                }
                return new Date(b.pushed_at) - new Date(a.pushed_at);
            })
            .slice(0, 6)
            .map(({ name, html_url, description, language, stargazers_count, forks_count }) => ({
                name,
                html_url,
                description,
                language,
                stargazers_count,
                forks_count
            }));

        githubState = { status: "ready", repos: selected };

        try {
            sessionStorage.setItem(GITHUB_CACHE_KEY, JSON.stringify(selected));
        } catch (_) {
            // Ignore storage errors
        }
    } catch (error) {
        console.error("Failed to load GitHub repositories:", error);
        githubState = { status: "error", repos: [] };
    }

    renderGitHubProjects();
}

// --- Initialization ---
document.addEventListener("DOMContentLoaded", () => {
    // Dynamic years & copyright
    const expYearsEl = document.getElementById("exp-years");
    if (expYearsEl) expYearsEl.textContent = `${yearsExperience}+`;

    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // Sync initial theme icon with early inline <head> theme script
    applyTheme(getCurrentTheme());

    // Listen to OS color-scheme changes if user hasn't explicitly chosen a theme
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
        if (!localStorage.getItem("theme")) {
            applyTheme(event.matches ? "dark" : "light");
        }
    });

    // Language switcher
    document.getElementById("lang-es").addEventListener("click", () => setLanguage("es"));
    document.getElementById("lang-en").addEventListener("click", () => setLanguage("en"));
    setLanguage(getInitialLanguage());

    // Print / Save PDF button
    const printBtn = document.getElementById("print-cv");
    if (printBtn) {
        printBtn.addEventListener("click", () => window.print());
    }

    // Fetch GitHub projects
    fetchGitHubProjects();
});
