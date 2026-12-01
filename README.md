# MADHURIMA — Data Analyst Portfolio

Personal portfolio website for **Madhurima**, a **Data Analyst** specializing in SQL, Python, Business Intelligence (Power BI / Tableau), statistical analysis, and executive reporting.

Built as a lightweight, zero-build static site using semantic HTML, custom CSS, and vanilla JavaScript, featuring an interactive Three.js 3D analytics scene in the hero.

---

## Features

- **Interactive 3D Hero (`js/hero3d.js`)**: Glossy gradient-blue 3D analytics tile with extruded rising bars and trend line, orbited by a KPI ring, SQL database stack, and forecast bar cluster — with pointer/scroll parallax, `IntersectionObserver` & tab-visibility pausing, `prefers-reduced-motion` support, and an SVG fallback (`assets/logo-mark.svg`) when WebGL is unavailable.
- **Core Capabilities (`#skills`)**: Three structured pillars covering **Data Prep & Querying** (SQL, Python/Pandas, Data Governance), **BI & Visualization** (Executive Dashboards, Data Storytelling, Self-Serve Reporting), and **Statistical Analysis & Strategy** (A/B Testing, Forecasting & Cohort Analytics).
- **Technical Toolkit (`#toolkit`)**: Four-card stack overview highlighting SQL & Cloud Warehouses, Python & Data Stack, BI & Dashboards, and Spreadsheets & Stats.
- **Analytical Process (`#process`)**: Dark four-step workflow (*Frame → Audit → Model → Ship*) paired with a portfolio pass card.
- **About (`#about`)**: Profile overview, focus domains, core deliverables, and one-click Gmail / copy-email actions.
- **Smart Contact Form (`#contact`, `js/contact.js`, `js/links.js`)**: Validates inquiry details and opens a pre-filled Gmail compose window tailored to desktop web, Android (`intent:`), or iOS (`googlegmail://`), with fallback controls (**Open Gmail**, **Gmail on web**, **Mail app**, and **Copy brief**).

---

## Tech Stack

- **HTML5 & CSS3** (`index.html`, `css/site.css`) — CSS custom properties, responsive grids, frosted sticky navigation, and scroll-reveal transitions.
- **Vanilla JavaScript** (`js/*.js`) — Zero framework or build step required.
- **Three.js `0.169.0`** — Loaded via native `<script type="importmap">` from `unpkg.com` for the hero 3D scene.
- **Google Fonts** — `Inter` and `JetBrains Mono`.

---

## Project Structure

```text
.
├── index.html             # Single-page portfolio markup & inline SVG brand symbol
├── css/
│   └── site.css           # Design tokens, layout, components, and responsive styles
├── js/
│   ├── hero3d.js          # Three.js WebGL analytics hero scene (ES module)
│   ├── site.js            # Scroll reveal, active nav highlighting, mobile menu, footer year
│   ├── links.js           # Device-aware Gmail handoff, toast notifications, clipboard helper
│   └── contact.js         # Contact form composition, email sync, and fallback actions
└── assets/
    ├── favicon.svg        # Analytics icon favicon
    ├── logo-mark.svg      # Hero fallback & brand mark SVG
    └── logo.svg           # Full MADHURIMA brand lockup SVG
```

---

## Running Locally

Because `js/hero3d.js` is loaded as an ES module (`<script type="module">`) with an `importmap`, serve the folder over a local HTTP server instead of opening `index.html` via `file://`:

```bash
# Python 3
python -m http.server 8080

# or Node.js
npx serve .
```

Then open `http://localhost:8080` in your browser.

---

## Customization

- **Contact Email**: Update `TO` in `js/contact.js` and the `mailto:` / `data-to` attributes in `index.html`.
- **Theme & Colors**: Edit the CSS custom properties inside `:root` at the top of `css/site.css`.
- **Skills, Toolkit & Bio**: Update the corresponding sections in `index.html`.

---

## Deployment

No build step is required. Deploy directly to any static hosting provider:

- **GitHub Pages**: Push to GitHub and enable Pages from the repository root (`main` branch, `/` folder).
- **Vercel / Netlify / Cloudflare Pages**: Connect the repository with no build command and `.` as the publish directory.
