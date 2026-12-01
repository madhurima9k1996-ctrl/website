# MADHURIMA K — Senior Process Executive & Data Analyst Portfolio

Personal portfolio website for **Madhurima K**, a **Senior Process Executive & Data Analyst** based in Bengaluru, India, with over 5 years of experience in data processing, Power BI reporting, Microsoft Excel, quality assurance, and operational efficiency.

Built as a fast, zero-build, zero-dependency static website using semantic HTML, custom CSS, and vanilla JavaScript.

---

## Features

- **Editorial Hero & Portrait (`index.html`, `assets/madhurima.jpg`)**: Framed portrait (`600x800`) with subtle pointer-tilt depth, floating status stickers, and key highlights (`5+ Yrs Experience`, `Power BI & Excel`, `QC, DRS & Pro42`).
- **Warm Ivory & Garnet Color Theme (`css/site.css`)**: Custom palette (`#faf7f2` alabaster silk, `#161314` obsidian ink, `#b81d38` garnet crimson, `#140d10` espresso-plum dark band) with frosted sticky navigation, angled marquee, and scroll-reveal animations.
- **Skills & Competencies (`#skills`)**:
  - **01 Business Intelligence & Reporting** — Power BI Dashboard Development & Data Modeling, Microsoft Excel (Advanced Functions, Pivot Tables, VLOOKUP/XLOOKUP), Data Analysis & BI Reporting.
  - **02 Data Validation, QC & Annotation** — Quality Control (QC) for labeled datasets, DRS & Pro42 auditor form verification, video emotion annotation & text/document data labeling.
  - **03 Operations, Risk & Execution** — Risk identification & error correction, policy adherence, attention to detail, and process improvement.
- **Tools & Platforms (`#toolkit`)**: Dedicated stack cards for Power BI, Microsoft Excel, DRS & Pro42, and Annotation & Labeling.
- **Work History (`#experience`)**: Dark showcase section detailing 5+ years at **Augtech NextWealth IT Services Private Limited** (Remote) across Process Executive (Data Labeling & BI Reporting) and Video Annotator (Client: Moj App).
- **Summary & Credentials (`#credentials`)**: Professional summary, direct phone/email/LinkedIn actions, Power BI certifications (`07/2026`), and Bachelor of Arts degree (`04/2020`).
- **Smart Contact Form (`#contact`, `js/contact.js`, `js/links.js`)**: Opens a pre-filled Gmail compose window across desktop web, Android (`intent:`), and iOS (`googlegmail://`), with fallback controls (**Open Gmail**, **Gmail on web**, **Mail app**, and **Copy brief**).

---

## Project Structure

```text
.
├── index.html             # Single-page portfolio markup & inline SVG brand symbol
├── css/
│   └── site.css           # Warm Ivory + Garnet theme tokens, layout, and responsive styles
├── js/
│   ├── site.js            # Scroll reveal, active nav highlighting, mobile menu, portrait tilt
│   ├── links.js           # Device-aware Gmail handoff, toast notifications, clipboard helper
│   └── contact.js         # Contact form composition, email sync, and fallback actions
└── assets/
    ├── madhurima.jpg      # Resized portrait photo (600x800)
    ├── favicon.svg        # Garnet analytics icon favicon
    ├── logo-mark.svg      # Brand mark SVG
    └── logo.svg           # Full MADHURIMA K brand lockup SVG
```

---

## Running Locally

Open `index.html` directly in any browser or serve the directory over a local HTTP server:

```bash
# Python 3
python -m http.server 8080

# or Node.js
npx serve .
```

Then visit `http://localhost:8080`.

---

## Deployment

No build step is required. Push to GitHub and deploy directly with:

- **GitHub Pages** (`main` branch, `/` root folder)
- **Vercel / Netlify / Cloudflare Pages** (no build command, `.` publish directory)
