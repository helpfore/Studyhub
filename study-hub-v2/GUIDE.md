# 📖 StudyHub — VS Code Guide
## How to Add Subjects & Notes

---

## 🛠 One-Time Setup in VS Code

1. **Open the folder** → File → Open Folder → select `study-hub-v2`
2. **Install recommended extension**: "Live Server" by Ritwick Dey
   - Press `Ctrl+Shift+X` → search "Live Server" → Install
3. **Start preview**: right-click `index.html` → "Open with Live Server"
   - Your browser opens at `http://127.0.0.1:5500`
   - Changes auto-reload as you save

> **Note on local PDF/DOCX viewing:**
> PDFs open fine in the browser from Live Server.
> DOCX Office Online preview only works on the deployed Netlify site (not locally).
> HTML notes work perfectly locally.

---

## ✏️ How to Add a New Subject

### Step 1 — Add subject to `js/content.js`

Open `js/content.js` and add a new object to the `SUBJECTS` array.
Copy this block and fill it in:

```javascript
{
  id: "history",          // ← short, lowercase, no spaces (used in URL + filenames)
  name: "History",        // ← display name on the site
  icon: "🏛️",             // ← any emoji
  color: "#ef4444",       // ← any hex color
  description: "World history, timelines and document analysis.",
  materials: [
    // ← your files go here (see Step 3)
  ]
},
```

### Step 2 — Create the subject page

1. In VS Code Explorer, open the `subjects/` folder
2. Right-click `_template.html` → **Copy**
3. Right-click the `subjects/` folder → **Paste** → rename to `history.html`
4. Open `history.html` and change **one line**:
   ```javascript
   const SUBJECT_ID = "history";   // ← match the id you used in content.js
   ```
5. Save. Done. The page builds itself from `content.js`.

### Step 3 — Create the materials folder

1. Right-click the `materials/` folder in VS Code
2. Click **New Folder** → name it `history`

---

## 📄 How to Add a Note / File

### Step 1 — Put your file in the materials folder

Copy your PDF, DOCX, or HTML file into the correct folder:
```
materials/
  history/
    my-notes.pdf          ← put it here
    chapter2.docx
    timeline.html
```

You can drag and drop files directly into VS Code's Explorer panel.

### Step 2 — Register it in `js/content.js`

Open `js/content.js`, find your subject, and add an entry to its `materials` array:

```javascript
{
  id: "h001",                          // unique ID — any text, no spaces
  title: "World War II Overview",      // shown on the card
  description: "Causes, events and aftermath of WWII.",
  type: "pdf",                         // "pdf" | "html" | "docx"
  filename: "my-notes.pdf",            // exact filename in materials/history/
  uploadDate: "2025-04-01",            // YYYY-MM-DD format
  size: "2.0 MB",                      // shown on card (you type this manually)
  tags: ["ww2", "world war", "exam"],  // for search
  downloads: 0                         // starting count
},
```

> **The `id` must be unique across ALL subjects.** Use a prefix like `h001`, `h002` etc.

### Step 3 — Preview locally

Save the file. Your Live Server tab auto-refreshes.
Click the card → viewer opens → file displays.

### Step 4 — Push to GitHub

```bash
# In VS Code terminal (Ctrl+`) :
git add .
git commit -m "Added History subject and WW2 notes"
git push
```
Netlify auto-deploys in ~30 seconds. ✅

---

## 🌐 Writing HTML Notes in VS Code

HTML notes are the best format — they render beautifully in the built-in viewer.

### Minimal HTML note template:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Notes Title</title>
  <style>
    body {
      font-family: Georgia, serif;
      max-width: 780px;
      margin: 0 auto;
      padding: 40px 24px 80px;
      background: #fafafa;
      color: #1a1a1a;
      line-height: 1.7;
    }
    h1 { color: #6366f1; border-bottom: 3px solid #6366f1; padding-bottom: 12px; }
    h2 { color: #4f46e5; margin-top: 40px; }
    .formula {
      background: #f0f0ff;
      border: 1px solid #c7c7ff;
      border-radius: 8px;
      padding: 14px 18px;
      font-family: monospace;
      margin: 16px 0;
    }
    .note {
      background: #fff8f0;
      border-left: 4px solid #f59e0b;
      padding: 12px 16px;
      margin: 16px 0;
    }
  </style>
</head>
<body>

  <h1>Chapter 1: Introduction</h1>

  <h2>Section 1.1 — Key Concepts</h2>
  <p>Your explanation goes here...</p>

  <div class="formula">
    F = ma  (Newton's Second Law)
  </div>

  <div class="note">
    💡 Remember: force is measured in Newtons (N).
  </div>

</body>
</html>
```

Save as `materials/science/chapter1.html` and register it in `content.js`.

---

## 🔐 Changing the Password

Open `js/content.js` → find `SITE_CONFIG` at the top → change:

```javascript
password: "yournewpassword",
passwordHint: "Ask your teacher for the password",
```

---

## 📁 Full Folder Structure Reference

```
study-hub-v2/
│
├── index.html           ← Home page
├── login.html           ← Password login
├── viewer.html          ← Online viewer (PDF / HTML / DOCX)
├── subjects.html        ← All subjects
├── downloads.html       ← Full file list
├── updates.html         ← Latest additions
│
├── subjects/
│   ├── _template.html   ← COPY THIS for new subjects
│   ├── maths.html
│   ├── science.html
│   └── coding.html
│
├── materials/           ← ⬅ PUT YOUR FILES HERE
│   ├── maths/
│   │   ├── algebra.pdf
│   │   └── calculus-notes.html
│   ├── science/
│   └── coding/
│
├── js/
│   ├── content.js       ← ⭐ EDIT THIS to add subjects/materials
│   ├── auth.js          ← password logic (don't edit)
│   └── main.js          ← UI utilities (don't edit)
│
├── css/
│   └── style.css        ← styles (edit to change colours/fonts)
│
├── netlify.toml         ← Netlify config (don't edit)
└── GUIDE.md             ← this file
```

---

## ✅ Checklist for Adding Any Content

- [ ] File is in the correct `materials/subjectid/` folder
- [ ] File is registered in `js/content.js` under the right subject
- [ ] `id` is unique (no two materials share the same id)
- [ ] `type` matches the actual file extension
- [ ] `filename` matches exactly (case-sensitive!)
- [ ] `uploadDate` is in YYYY-MM-DD format
- [ ] Tested with Live Server before pushing to GitHub

---

*Questions? Edit this file with your own notes.*
