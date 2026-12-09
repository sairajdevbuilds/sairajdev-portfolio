# Sairaj Pavnak — Personal Developer Portfolio

A modern, dark-themed developer portfolio for **Sairaj Pavnak** (`AIML Student | Aspiring AI Engineer | Full Stack Developer`), built with **React.js**, **Vite**, and **Tailwind CSS**.

Designed around a deep space navy palette (`#050816`) with electric blue (`#38bdf8`) and purple (`#8b5cf6`) accents, modular reusable data files, and zero fabricated metrics or placeholder credentials.

---

## Tech Stack

- **Frontend:** React 19, Vite 6
- **Styling:** Tailwind CSS v4 + custom glassmorphic & scroll-reveal styles
- **Icons:** Lucide React
- **Testing:** Vitest + React Testing Library + jsdom

---

## Project Structure

```text
├── index.html                    # SEO metadata, Open Graph tags, Google Fonts
├── public/
│   ├── images/
│   │   └── sairaj-pavnak.jpg     # Portrait photo integrated into Hero & About
│   ├── robots.txt
│   └── resume/
│       └── Sairaj-Pavnak-Resume.pdf  # Verified resume PDF ready for View & Download
├── src/
│   ├── data/                     # Central editable content files (edit without touching UI!)
│   │   ├── profile.js            # Hero, About, configurable social URLs, Resume config
│   │   ├── education.js          # AIML student details (editable college & semester)
│   │   ├── skills.js             # Practical Experience vs Currently Learning skills
│   │   ├── projects.js           # Job Easy, AI Exam Analytics, Samarthya R&D Showcase
│   │   ├── experience.js         # PR Digital Solutions practical work & audit exposure
│   │   ├── roadmap.js            # Learning Journey (HTML -> Cloud & AI)
│   │   ├── achievements.js       # Activities & editable certification templates
│   │   ├── contact.js            # Contact form backend endpoint config
│   │   └── index.js
│   ├── components/               # Modular React sections & accessible modals
│   ├── hooks/useReveal.js        # IntersectionObserver scroll animations
│   ├── utils/links.js            # Validation & smooth scroll utilities
│   ├── test/                     # Automated component & interaction tests
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── package.json
└── vite.config.js
```

---

## Local Installation & Running

### Prerequisites

- **Node.js** `v18+` (verified with `v26.13.1`)
- **npm** `v9+`

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### 3. Run Automated Tests

```bash
npm test
```

### 4. Create Production Build

```bash
npm run build
```

Preview the production bundle locally:

```bash
npm run preview
```

---

## Customization Guide (No UI Edits Required)

1. **Social Links & Personal Info** (`src/data/profile.js`):
   - Set `socials.github.url`, `socials.linkedin.url`, `socials.youtube.url`, and `socials.email.address`.
2. **Education Details** (`src/data/education.js`):
   - Replace `[Editable: College / University Name]` and semester details once confirmed.
3. **Resume Upload** (`public/resume/` + `src/data/profile.js`):
   - Place your real PDF at `public/resume/Sairaj-Pavnak-Resume.pdf`.
   - Set `resume.isUploaded: true` and update `resume.lastUpdated` in `src/data/profile.js`.
4. **Projects & Screenshots** (`src/data/projects.js`):
   - Add `githubUrl`, `demoUrl`, or `screenshotUrl` (e.g., images saved in `public/screenshots/`).
5. **Experience & Certifications** (`src/data/experience.js`, `src/data/achievements.js`):
   - Update editable dates, hackathon participation details, and verified certificate cards.
6. **Live Contact Form Backend** (`.env` or `src/data/contact.js`):
   - Create a form endpoint on [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/) (or your own Express/Node API).
   - Copy `.env.example` to `.env` and set:
     ```env
     VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/your-form-id
     ```
   - Restart the dev server (`npm run dev`) or configure the same environment variable in your hosting provider.

---

## Deployment Instructions

### Option A: Vercel (Recommended)

1. Push this repository to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Framework preset is auto-detected as **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
4. Add `VITE_CONTACT_FORM_ENDPOINT` in **Project Settings -> Environment Variables** (if configured).
5. Click **Deploy**.

### Option B: Netlify

1. Push this repository to GitHub.
2. Connect the repository at [app.netlify.com](https://app.netlify.com/).
3. Set:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Add `VITE_CONTACT_FORM_ENDPOINT` under **Site configuration -> Environment variables**.
5. Deploy.

### Option C: GitHub Pages

1. In `vite.config.js`, set `base: '/<your-repo-name>/'` if deploying to a project subpath (`https://<user>.github.io/<repo>/`).
2. Build with `npm run build` and deploy the `dist/` folder via GitHub Actions or `gh-pages`.
