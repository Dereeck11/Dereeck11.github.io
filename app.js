const PROJECTS = [
  {
    name: "SysAutoPOS",
    categories: ["fullstack", "backend"],
    description:
      "Plataforma Full-Stack POS para concesionario automotriz: App Android nativa en Kotlin, API REST PHP 8 (22 endpoints con Bearer Auth y RBAC) y MySQL con 3 triggers, 4 vistas y facturación fiscal SAR/CAI/ISV. Incluye Docker Compose y CI.",
    tags: ["Kotlin", "Android", "PHP 8 REST", "MySQL", "Docker"],
    repo: "https://github.com/Dereeck11/SysAutoPOS",
    ciBadge: "https://github.com/Dereeck11/SysAutoPOS/actions/workflows/ci.yml/badge.svg",
    ciUrl: "https://github.com/Dereeck11/SysAutoPOS/actions/workflows/ci.yml"
  },
  {
    name: "BarberSoft",
    categories: ["backend", "fullstack"],
    description:
      "Sistema web de gestión para barbería en Python/Flask 3 + SQLite + Gunicorn endurecido bajo OWASP (CSP con nonce por solicitud, CSRF, rate-limit HMAC-SHA256, detección de conflictos de citas, backups atómicos verificados y listo para Docker/Render).",
    tags: ["Python", "Flask 3", "OWASP", "SQLite", "Docker"],
    repo: "https://github.com/Dereeck11/BarberSoft",
    ciBadge: "https://github.com/Dereeck11/BarberSoft/actions/workflows/ci.yml/badge.svg",
    ciUrl: "https://github.com/Dereeck11/BarberSoft/actions/workflows/ci.yml",
    demoUrl: "https://render.com/deploy?repo=https://github.com/Dereeck11/BarberSoft",
    demoLabel: "Deploy Gratis (Render)"
  },
  {
    name: "ApexParts-ERP-POS",
    categories: ["backend", "fullstack"],
    description:
      "ERP/POS web en PHP MVC nativo + MySQL (16 tablas) con carga parcial estilo SPA vía AJAX, protección CSRF global, transacciones SQL al facturar (ISV 15%), arqueo de caja, auditoría y despliegue con Docker Compose.",
    tags: ["PHP MVC", "MySQL PDO", "AJAX SPA", "CSRF", "Docker"],
    repo: "https://github.com/Dereeck11/ApexParts-ERP-POS",
    ciBadge: "https://github.com/Dereeck11/ApexParts-ERP-POS/actions/workflows/ci.yml/badge.svg",
    ciUrl: "https://github.com/Dereeck11/ApexParts-ERP-POS/actions/workflows/ci.yml"
  },
  {
    name: "Zompick-UE5-Pipeline",
    categories: ["3d-ai"],
    description:
      "Videojuego FPS 3D en Unreal Engine 5.7 con motor runtime en Python (9,912 líneas), Object Pooling, Raycast analítico esfera/cápsula y pipeline procedural en Blender (bpy) y NumPy/Pillow para generar modelos FBX y texturas PBR/ORM.",
    tags: ["Unreal Engine 5.7", "Python", "Blender bpy", "NumPy PBR"],
    repo: "https://github.com/Dereeck11/Zompick-UE5-Pipeline",
    ciBadge: "https://github.com/Dereeck11/Zompick-UE5-Pipeline/actions/workflows/ci.yml/badge.svg",
    ciUrl: "https://github.com/Dereeck11/Zompick-UE5-Pipeline/actions/workflows/ci.yml"
  },
  {
    name: "Computer-Vision-OpenCV-Labs",
    categories: ["3d-ai", "data-ui"],
    description:
      "4 cuadernos Jupyter verificados en Python + OpenCV + Matplotlib: procesamiento de imágenes, detección de bordes/contornos, coincidencia de plantillas (Template Matching) y detección facial con Haar Cascades.",
    tags: ["Python", "OpenCV", "NumPy", "Jupyter", "Haar Cascade"],
    repo: "https://github.com/Dereeck11/Computer-Vision-OpenCV-Labs",
    ciBadge: "https://github.com/Dereeck11/Computer-Vision-OpenCV-Labs/actions/workflows/ci.yml/badge.svg",
    ciUrl: "https://github.com/Dereeck11/Computer-Vision-OpenCV-Labs/actions/workflows/ci.yml"
  },
  {
    name: "PowerBI-Global-VideoGame-Sales",
    categories: ["data-ui"],
    description:
      "Dashboard ejecutivo interactivo en Microsoft Power BI (12 visuales, medidas DAX, segmentadores sincronizados y cross-filtering) sobre ventas globales de videojuegos + documentación de Data Warehouse y modelado dimensional.",
    tags: ["Power BI", "DAX", "Data Warehouse", "Modelado Dimensional"],
    repo: "https://github.com/Dereeck11/PowerBI-Global-VideoGame-Sales",
    ciBadge: "https://github.com/Dereeck11/PowerBI-Global-VideoGame-Sales/actions/workflows/ci.yml/badge.svg",
    ciUrl: "https://github.com/Dereeck11/PowerBI-Global-VideoGame-Sales/actions/workflows/ci.yml"
  },
  {
    name: "Android-Java-PHP-REST-API",
    categories: ["fullstack", "backend"],
    description:
      "Cliente Android nativo en Java (OkHttp + BuildConfig seguro) conectado a una API REST PHP MVC + MySQL, con colección Postman parametrizada y herramienta CLI transaccional para migrar contraseñas legadas a bcrypt.",
    tags: ["Java", "Android", "OkHttp", "PHP MVC", "Postman", "Bcrypt"],
    repo: "https://github.com/Dereeck11/Android-Java-PHP-REST-API",
    ciBadge: "https://github.com/Dereeck11/Android-Java-PHP-REST-API/actions/workflows/ci.yml/badge.svg",
    ciUrl: "https://github.com/Dereeck11/Android-Java-PHP-REST-API/actions/workflows/ci.yml"
  },
  {
    name: "academic-portfolio-template",
    categories: ["data-ui"],
    description:
      "Plantilla web responsiva data-driven en HTML5, CSS3 modular y JavaScript Vanilla con fondo interactivo de partículas Canvas, navegación offcanvas y despliegue continuo automático en GitHub Pages.",
    tags: ["HTML5", "CSS3", "JavaScript ES6", "GitHub Pages"],
    repo: "https://github.com/Dereeck11/academic-portfolio-template",
    ciBadge: "https://github.com/Dereeck11/academic-portfolio-template/actions/workflows/pages.yml/badge.svg",
    ciUrl: "https://github.com/Dereeck11/academic-portfolio-template/actions/workflows/pages.yml",
    demoUrl: "https://dereeck11.github.io/academic-portfolio-template/",
    demoLabel: "Ver Demo en Vivo"
  }
];

function renderProjects(filter = "all") {
  const grid = document.getElementById("projects-grid");
  const filtered = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter));

  grid.innerHTML = filtered
    .map(
      (p) => `
      <article class="project-card">
        <div class="project-top">
          <h3>${p.name}</h3>
          <a class="badge-ci" href="${p.ciUrl}" target="_blank" rel="noopener noreferrer" title="Estado de GitHub Actions CI">
            <img src="${p.ciBadge}" alt="CI ${p.name}">
          </a>
        </div>
        <p class="project-desc">${p.description}</p>
        <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
        <div class="project-links">
          <a class="link-pill" href="${p.repo}" target="_blank" rel="noopener noreferrer">Código en GitHub →</a>
          ${
            p.demoUrl
              ? `<a class="link-pill live" href="${p.demoUrl}" target="_blank" rel="noopener noreferrer">${p.demoLabel} ↗</a>`
              : ""
          }
        </div>
      </article>`
    )
    .join("");
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderProjects(btn.dataset.filter);
  });
});

renderProjects();
