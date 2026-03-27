/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║              StudyHub — CONTENT CONFIGURATION               ║
 * ║                                                              ║
 * ║  THIS IS THE ONLY FILE YOU NEED TO EDIT TO ADD CONTENT.     ║
 * ║                                                              ║
 * ║  HOW TO ADD A SUBJECT:                                       ║
 * ║    1. Add a new object to the SUBJECTS array below           ║
 * ║    2. Copy subjects/_template.html → subjects/yourname.html  ║
 * ║    3. Change SUBJECT_ID = "yourname" inside that file        ║
 * ║    4. Create folder: materials/yourname/                     ║
 * ║                                                              ║
 * ║  HOW TO ADD A NOTE/FILE:                                     ║
 * ║    1. Put your file in materials/subjectname/                ║
 * ║    2. Add an entry to that subject's materials[] array       ║
 * ║    3. Save → Push to GitHub → Auto-deployed in 30s           ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

// ─── SITE SETTINGS ───────────────────────────────────────────────────────────
const SITE_CONFIG = {
  title: "StudyHub",
  tagline: "Your Free Study Resource Centre",
  password: "study2025",           // ← CHANGE THIS PASSWORD
  passwordHint: "Ask your teacher for the password",
  newBadgeDays: 7,                 // show NEW badge for this many days after upload
};

// ─────────────────────────────────────────────────────────────────────────────
//  SUBJECTS  —  Add your subjects here
//
//  Each subject needs:
//    id        → short lowercase word, no spaces (used in filenames & URLs)
//    name      → display name shown on the website
//    icon      → any emoji
//    color     → hex color for the subject's theme
//    description → one sentence about the subject
//    materials → array of files (see format below)
// ─────────────────────────────────────────────────────────────────────────────
const SUBJECTS = [

  // ── MATHEMATICS ─────────────────────────────────────────────────────────
  {
    id: "maths",
    name: "Mathematics",
    icon: "📐",
    color: "#6366f1",
    description: "Algebra, Geometry, Calculus, Statistics and more.",
    materials: [
      /**
       * HOW TO ADD A MATERIAL — copy this block and fill in your values:
       *
       * {
       *   id:          "m001",                 ← unique ID (any text, no spaces)
       *   title:       "My Notes Title",
       *   description: "One line about this file.",
       *   type:        "pdf",                  ← "pdf" | "html" | "docx"
       *   filename:    "my-notes.pdf",         ← actual filename in materials/maths/
       *   uploadDate:  "2025-03-26",           ← YYYY-MM-DD
       *   size:        "1.2 MB",
       *   tags:        ["algebra","basics"],
       *   downloads:   0                       ← starting download count
       * },
       */
      {
        id: "m001",
        title: "Algebra Fundamentals",
        description: "Variables, equations, linear and quadratic expressions with worked examples.",
        type: "pdf",
        filename: "algebra-fundamentals.pdf",
        uploadDate: "2025-03-10",
        size: "2.4 MB",
        tags: ["algebra", "equations", "basics"],
        downloads: 142
      },
      {
        id: "m002",
        title: "Geometry Workbook",
        description: "Shapes, angles, proofs, and coordinate geometry with practice problems.",
        type: "pdf",
        filename: "geometry-workbook.pdf",
        uploadDate: "2025-03-15",
        size: "3.1 MB",
        tags: ["geometry", "shapes", "angles"],
        downloads: 98
      },
      {
        id: "m003",
        title: "Calculus Notes",
        description: "Limits, derivatives, and integrals explained step by step.",
        type: "html",
        filename: "calculus-notes.html",
        uploadDate: "2025-03-22",
        size: "180 KB",
        tags: ["calculus", "derivatives", "integrals"],
        downloads: 76
      },
      {
        id: "m004",
        title: "Statistics Cheat Sheet",
        description: "Mean, median, mode, standard deviation — quick reference.",
        type: "docx",
        filename: "statistics-cheatsheet.docx",
        uploadDate: "2025-03-24",
        size: "340 KB",
        tags: ["statistics", "cheatsheet"],
        downloads: 55
      },
    ]
  },

  // ── SCIENCE ──────────────────────────────────────────────────────────────
  {
    id: "science",
    name: "Science",
    icon: "🔬",
    color: "#10b981",
    description: "Physics, Chemistry, Biology and Earth Science materials.",
    materials: [
      {
        id: "s001",
        title: "Physics: Forces & Motion",
        description: "Newton's laws, momentum, energy, and mechanics with diagrams.",
        type: "pdf",
        filename: "physics-forces-motion.pdf",
        uploadDate: "2025-03-08",
        size: "4.2 MB",
        tags: ["physics", "forces", "newton"],
        downloads: 203
      },
      {
        id: "s002",
        title: "Periodic Table Guide",
        description: "Elements, groups, periods, and chemical properties explained.",
        type: "pdf",
        filename: "periodic-table-guide.pdf",
        uploadDate: "2025-03-18",
        size: "5.6 MB",
        tags: ["chemistry", "periodic table", "elements"],
        downloads: 167
      },
      {
        id: "s003",
        title: "Biology: Cell Structure",
        description: "Eukaryotic vs prokaryotic cells, organelles, and their functions.",
        type: "html",
        filename: "cell-structure.html",
        uploadDate: "2025-03-21",
        size: "210 KB",
        tags: ["biology", "cells", "organelles"],
        downloads: 134
      },
    ]
  },

  // ── CODING ───────────────────────────────────────────────────────────────
  {
    id: "coding",
    name: "Coding",
    icon: "💻",
    color: "#f59e0b",
    description: "Programming tutorials, projects, and reference guides.",
    materials: [
      {
        id: "c001",
        title: "Python for Beginners",
        description: "Variables, loops, functions, and OOP basics in Python 3.",
        type: "pdf",
        filename: "python-beginners.pdf",
        uploadDate: "2025-03-12",
        size: "3.8 MB",
        tags: ["python", "programming", "beginners"],
        downloads: 312
      },
      {
        id: "c002",
        title: "HTML & CSS Crash Course",
        description: "Build your first website with HTML5 and CSS3.",
        type: "html",
        filename: "html-css-crash-course.html",
        uploadDate: "2025-03-19",
        size: "290 KB",
        tags: ["html", "css", "web"],
        downloads: 245
      },
      {
        id: "c003",
        title: "JavaScript Essentials",
        description: "DOM manipulation, events, fetch API, and ES6+ features.",
        type: "pdf",
        filename: "javascript-essentials.pdf",
        uploadDate: "2025-03-23",
        size: "2.9 MB",
        tags: ["javascript", "web", "ES6"],
        downloads: 198
      },
      {
        id: "c004",
        title: "Git & GitHub Guide",
        description: "Version control basics: commits, branches, pull requests.",
        type: "docx",
        filename: "git-github-guide.docx",
        uploadDate: "2025-03-24",
        size: "1.2 MB",
        tags: ["git", "github", "version control"],
        downloads: 143
      },
    ]
  },

  // ── ADD YOUR OWN SUBJECT BELOW ──────────────────────────────────────────
  // Uncomment and fill in:
  //
  // {
  //   id: "history",
  //   name: "History",
  //   icon: "🏛️",
  //   color: "#ef4444",
  //   description: "World history, timelines, and document analysis.",
  //   materials: [
  //     {
  //       id: "h001",
  //       title: "World War II Overview",
  //       description: "Causes, major events, and aftermath of WWII.",
  //       type: "pdf",
  //       filename: "ww2-overview.pdf",
  //       uploadDate: "2025-04-01",
  //       size: "2.0 MB",
  //       tags: ["ww2", "world war", "history"],
  //       downloads: 0
  //     },
  //   ]
  // },

];

// ─── ANNOUNCEMENTS ────────────────────────────────────────────────────────────
// type: "new" | "update" | "info" | "important"
const ANNOUNCEMENTS = [
  {
    id: "a001",
    title: "Git & GitHub Guide Added!",
    body: "A beginner-friendly guide for version control has been added to the Coding section.",
    date: "2025-03-24",
    type: "new",
    subjectId: "coding"
  },
  {
    id: "a002",
    title: "Statistics Cheat Sheet Uploaded",
    body: "Quick-reference sheet for statistics is now in the Mathematics section.",
    date: "2025-03-24",
    type: "new",
    subjectId: "maths"
  },
  {
    id: "a003",
    title: "Exam Season Reminder",
    body: "Final exams start April 15. Download all materials you need now. Use Search to find topics fast.",
    date: "2025-03-20",
    type: "important",
    subjectId: null
  },
];

// ─────────────────────────────────────────────────────────────────────────────
//  HELPER FUNCTIONS — do not edit below this line
// ─────────────────────────────────────────────────────────────────────────────

function isNew(uploadDate) {
  return (new Date() - new Date(uploadDate)) / 86400000 <= SITE_CONFIG.newBadgeDays;
}

function getAllMaterials() {
  return SUBJECTS.flatMap(s =>
    s.materials.map(m => ({
      ...m,
      subjectId: s.id,
      subjectName: s.name,
      subjectColor: s.color,
      subjectIcon: s.icon
    }))
  );
}

function getMaterialById(id) {
  return getAllMaterials().find(m => m.id === id) || null;
}

function getSubjectById(id) {
  return SUBJECTS.find(s => s.id === id) || null;
}

function getDownloadCount(materialId, base) {
  return base + parseInt(localStorage.getItem("dl_" + materialId) || "0");
}

function incrementDownload(materialId) {
  const k = "dl_" + materialId;
  localStorage.setItem(k, (parseInt(localStorage.getItem(k) || "0") + 1));
}

function getTypeIcon(type) {
  return { pdf: "📄", docx: "📝", html: "🌐", pptx: "📊", xlsx: "📋" }[type] || "📁";
}

function getTypeBadgeClass(type) {
  return { pdf: "badge-pdf", docx: "badge-docx", html: "badge-html" }[type] || "badge-pdf";
}

function formatDate(d) {
  return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function escapeHtml(s) {
  return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}

function debounce(fn, ms) {
  let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
}

/**
 * Build the path to a material file, auto-detecting if we're in a subfolder.
 * Pages in /subjects/ need "../materials/..." prefix.
 * Pages in root need "materials/..." prefix.
 */
function buildFilePath(material) {
  const inSubfolder = window.location.pathname.includes("/subjects/");
  const prefix = inSubfolder ? "../" : "";
  return `${prefix}materials/${material.subjectId}/${material.filename}`;
}

/**
 * Build the URL for the viewer page.
 * From /subjects/ we need ../viewer.html, from root viewer.html
 */
function buildViewerUrl(materialId) {
  const inSubfolder = window.location.pathname.includes("/subjects/");
  const prefix = inSubfolder ? "../" : "";
  return `${prefix}viewer.html?id=${materialId}`;
}
