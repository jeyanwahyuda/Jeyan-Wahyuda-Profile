/* =============================================
   PORTFOLIO — script.js
   Fitur: Dark Mode, Multi-language, Navbar,
          Typewriter, Skill Bars, AOS
   ============================================= */

/* =============================================
   TRANSLATION DATA
   ============================================= */
const translations = {
  id: {
    /* Navbar */
    nav_home:          "Beranda",
    nav_about:         "Tentang",
    nav_skills:        "Keahlian",
    nav_certs:         "Sertifikasi",
    nav_projects:      "Proyek",

    /* Hero */
    hero_greeting:     "Halo, Saya",
    hero_desc:         "Saya seorang mahasiswa Computer Science yang siap membangun dan berkolaborasi dalam dunia Software Engineer.",
    hero_cta_projects: "Lihat Proyek",
    hero_cta_about:    "Tentang Saya",
    hero_badge:        "Siap Berkolaborasi",

    /* Scroll */
    scroll_down:       "Gulir",

    /* About */
    about_tag:         "Siapa Saya",
    about_title:       "Tentang Saya",
    about_desc:        "Saya adalah mahasiswa Teknik Perangkat Lunak yang antusias dalam membangun aplikasi web yang bersih, efisien, dan berpusat pada pengguna. Saya percaya bahwa kode yang baik adalah kode yang mudah dibaca dan dipelihara.",
    detail_name_label: "Nama",
    detail_name:       "Putu Jeyan Wahyuda",
    detail_age_label:  "Umur",
    detail_age:        "21 Tahun",
    detail_loc_label:  "Lokasi",
    detail_loc:        "Jakarta, Indonesia",
    detail_edu_label:  "Pendidikan",
    detail_edu:        "Software engineering Undergraduate",
    detail_email_label:"Email",
    about_cv:          "Unduh CV",

    /* Skills */
    skills_tag:        "Yang Saya Kuasai",
    skills_title:      "Keahlian",
    skills_tech:       "Kemampuan Teknis",
    skills_tools:      "Alat & Soft Skill",
    skill_ui:          "Desain UI",
    skill_problem:     "Pemecahan Masalah",
    skill_team:        "Kerja Tim",
    skill_comm:        "Komunikasi",
    skill_time:        "Manajemen Waktu",

    /* Certifications */
    certs_tag:         "Pencapaian",
    certs_title:       "Sertifikasi",
    cert_view:         "Lihat Sertifikat",

    /* Projects */
    projects_tag:      "Karya Saya",
    projects_title:    "Proyek",
    proj1_title:       "Platform E-Commerce",
    proj1_desc:        "Platform belanja online full-stack dengan fitur keranjang, checkout, dan dashboard admin yang responsif.",
    proj2_title:       "Aplikasi Task Manager",
    proj2_desc:        "Aplikasi manajemen tugas dengan drag-and-drop, label, deadline, dan notifikasi real-time.",
    proj3_title:       "Dashboard Cuaca",
    proj3_desc:        "Dashboard cuaca interaktif yang menampilkan prakiraan 7 hari dengan data dari OpenWeatherMap API.",
    proj4_title:       "Aplikasi Chat Real-time",
    proj4_desc:        "Aplikasi chat real-time dengan autentikasi, kamar obrolan, dan pemberitahuan pesan baru.",
    proj5_title:       "Pelacak Keuangan",
    proj5_desc:        "Aplikasi pelacak keuangan pribadi dengan visualisasi chart, kategori pengeluaran, dan ekspor data CSV.",
    proj6_title:       "Blog CMS",
    proj6_desc:        "Content management system untuk blog dengan editor markdown, manajemen tags, dan sistem komentar.",

    /* Footer */
    footer_copy:       "© 2026 Jeyan Wahyuda. Semua hak dilindungi.",

    /* Typewriter strings */
    typed_strings: [
      "Software Engineering Student.",
      "Frontend Developer.",
      "UI/UX Enthusiast.",
      "Problem Solver.",
    ],
  },

  en: {
    /* Navbar */
    nav_home:          "Home",
    nav_about:         "About",
    nav_skills:        "Skills",
    nav_certs:         "Certifications",
    nav_projects:      "Projects",

    /* Hero */
    hero_greeting:     "Hi, I'm",
    hero_desc:         "I am a Computer Science student who is ready to build and collaborate in the world of Software Engineering.",
    hero_cta_projects: "View Projects",
    hero_cta_about:    "About Me",
    hero_badge:        "Open to Work",

    /* Scroll */
    scroll_down:       "Scroll",

    /* About */
    about_tag:         "Who I Am",
    about_title:       "About Me",
    about_desc:        "I'm a Software Engineering student passionate about building clean, efficient, and user-centred web applications. I believe that great code is code that is easy to read and maintain.",
    detail_name_label: "Name",
    detail_name:       "Putu Jeyan Wahyuda",
    detail_age_label:  "Age",
    detail_age:        "21 Years Old",
    detail_loc_label:  "Location",
    detail_loc:        "Jakarta, Indonesia",
    detail_edu_label:  "Education",
    detail_edu:        "Software engineering Undergraduate",
    detail_email_label:"Email",
    about_cv:          "Download CV",

    /* Skills */
    skills_tag:        "What I Know",
    skills_title:      "Skills",
    skills_tech:       "Technical Skills",
    skills_tools:      "Tools & Soft Skills",
    skill_ui:          "UI Design",
    skill_problem:     "Problem Solving",
    skill_team:        "Teamwork",
    skill_comm:        "Communication",
    skill_time:        "Time Management",

    /* Certifications */
    certs_tag:         "Achievements",
    certs_title:       "Certifications",
    cert_view:         "View Credential",

    /* Projects */
    projects_tag:      "My Work",
    projects_title:    "Projects",
    proj1_title:       "E-Commerce Platform",
    proj1_desc:        "Full-stack online shopping platform featuring a cart, checkout flow, and responsive admin dashboard.",
    proj2_title:       "Task Manager App",
    proj2_desc:        "Task management app with drag-and-drop, labels, deadlines, and real-time notifications.",
    proj3_title:       "Weather Dashboard",
    proj3_desc:        "Interactive weather dashboard showing a 7-day forecast powered by the OpenWeatherMap API.",
    proj4_title:       "Real-time Chat App",
    proj4_desc:        "Real-time chat application with authentication, chat rooms, and new-message notifications.",
    proj5_title:       "Finance Tracker",
    proj5_desc:        "Personal finance tracker with chart visualisations, expense categories, and CSV data export.",
    proj6_title:       "Blog CMS",
    proj6_desc:        "Content management system for blogs with a Markdown editor, tag management, and comment system.",

    /* Footer */
    footer_copy:       "© 2026 Jeyan Wahyuda. All rights reserved.",

    /* Typewriter strings */
    typed_strings: [
      "Software Engineering Student.",
      "Frontend Developer.",
      "UI/UX Enthusiast.",
      "Problem Solver.",
    ],
  }
};

/* =============================================
   STATE
   ============================================= */
let currentLang  = localStorage.getItem("portfolio_lang")  || "id";
let currentTheme = localStorage.getItem("portfolio_theme") || "light";

/* =============================================
   DOM READY
   ============================================= */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initLang();
  initNavbar();
  initHamburger();
  initActiveNav();
  initTypewriter();
  initSkillBars();
  initAOS();
});

/* =============================================
   1. DARK MODE / LIGHT MODE
   ============================================= */
function initTheme() {
  applyTheme(currentTheme);

  document.getElementById("themeToggle").addEventListener("click", () => {
    currentTheme = currentTheme === "light" ? "dark" : "light";
    localStorage.setItem("portfolio_theme", currentTheme);
    applyTheme(currentTheme);
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const icon = document.getElementById("themeIcon");
  if (theme === "dark") {
    icon.className = "fa-solid fa-moon";
  } else {
    icon.className = "fa-solid fa-sun";
  }
}

/* =============================================
   2. MULTI LANGUAGE
   ============================================= */
function initLang() {
  applyLang(currentLang);

  document.getElementById("langSwitch").addEventListener("click", (e) => {
    const target = e.target.closest(".lang-option");
    if (!target) return;

    if (target.id === "lang-id") {
      currentLang = "id";
    } else if (target.id === "lang-en") {
      currentLang = "en";
    }
    localStorage.setItem("portfolio_lang", currentLang);
    applyLang(currentLang);
  });
}

function applyLang(lang) {
  const t = translations[lang];

  /* Update html lang attribute */
  document.documentElement.lang = lang;

  /* Update all elements with data-i18n attribute */
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key] !== undefined) {
      el.textContent = t[key];
    }
  });

  /* Update active lang button */
  document.querySelectorAll(".lang-option").forEach(btn => btn.classList.remove("active"));
  document.getElementById(`lang-${lang}`).classList.add("active");

  /* Restart typewriter with new strings */
  restartTypewriter(t.typed_strings);
}

/* =============================================
   3. NAVBAR — sticky + scroll shadow
   ============================================= */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
  });
}

/* =============================================
   4. HAMBURGER MENU
   ============================================= */
function initHamburger() {
  const btn   = document.getElementById("hamburger");
  const links = document.getElementById("navLinks");

  btn.addEventListener("click", () => {
    btn.classList.toggle("open");
    links.classList.toggle("open");
  });

  /* Close on link click */
  links.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      btn.classList.remove("open");
      links.classList.remove("open");
    });
  });
}

/* =============================================
   5. ACTIVE NAV LINK on scroll
   ============================================= */
function initActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => link.classList.remove("active"));
          const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
          if (active) active.classList.add("active");
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sections.forEach(s => observer.observe(s));
}

/* =============================================
   6. TYPEWRITER EFFECT
   ============================================= */
let typeTimer   = null;
let typeStrings = translations[currentLang].typed_strings;
let typeIdx     = 0;
let charIdx     = 0;
let deleting    = false;

function initTypewriter() {
  typeStrings = translations[currentLang].typed_strings;
  typeLoop();
}

function restartTypewriter(strings) {
  clearTimeout(typeTimer);
  typeStrings = strings;
  typeIdx     = 0;
  charIdx     = 0;
  deleting    = false;
  document.getElementById("typedText").textContent = "";
  typeLoop();
}

function typeLoop() {
  const el      = document.getElementById("typedText");
  const current = typeStrings[typeIdx];

  if (!deleting) {
    /* Typing */
    charIdx++;
    el.textContent = current.substring(0, charIdx);

    if (charIdx === current.length) {
      deleting = true;
      typeTimer = setTimeout(typeLoop, 2200);
      return;
    }
    typeTimer = setTimeout(typeLoop, 70);
  } else {
    /* Deleting */
    charIdx--;
    el.textContent = current.substring(0, charIdx);

    if (charIdx === 0) {
      deleting = false;
      typeIdx  = (typeIdx + 1) % typeStrings.length;
      typeTimer = setTimeout(typeLoop, 400);
      return;
    }
    typeTimer = setTimeout(typeLoop, 35);
  }
}

/* =============================================
   7. SKILL BARS — animate when in view
   ============================================= */
function initSkillBars() {
  const bars = document.querySelectorAll(".skill-bar-fill");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const width  = target.getAttribute("data-width") + "%";
          /* Small delay so AOS fade-in completes first */
          setTimeout(() => { target.style.width = width; }, 300);
          observer.unobserve(target);
        }
      });
    },
    { threshold: 0.3 }
  );

  bars.forEach(bar => observer.observe(bar));
}

/* =============================================
   8. AOS (Animate On Scroll) init
   ============================================= */
function initAOS() {
  AOS.init({
    duration:   700,
    easing:     "ease-out-cubic",
    once:       true,
    offset:     60,
  });
}