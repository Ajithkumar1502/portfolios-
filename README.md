# Ajith Kumar A — Portfolio

A modern, premium personal portfolio built with **plain HTML5, CSS3 and vanilla JavaScript** — no frameworks, no build step, no dependencies. Just open `index.html`.

**Live sections:** Home · About · Skills · Experience timeline · Projects · Certifications · GitHub stats · Contact · Footer.

---

## ✨ Features

| | |
|---|---|
| Modern dark theme + light toggle | Smooth scrolling & sticky navbar |
| Active menu highlight (scroll-spy) | Hero typing animation |
| Animated skill bars + counters | Project filtering by stack |
| Project cards with hover effects | Scroll-reveal animations |
| Aurora animated background | Back-to-top button |
| Responsive nav (hamburger) | Loading preloader |
| Live GitHub statistics | Resume download |
| Contact form with validation | Fully responsive (mobile → desktop) |

Respects `prefers-reduced-motion` and has visible keyboard focus.

---

## 📁 Folder structure

```
portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── profile.jpg        ← your photo (already added)
    ├── resume.pdf         ← your CV (already added)
    └── project-images/    ← drop project screenshots here
```

---

## 🚀 Run it

Just open `index.html` in a browser. For the GitHub-stats images and live demo links to load, you can also serve it locally:

```bash
# any one of these
python -m http.server 8000      # then visit http://localhost:8000
npx serve .
```

### Deploy to GitHub Pages
1. Push this folder to a repo.
2. **Settings → Pages → Source: `main` / root.**
3. Your site goes live at `https://<username>.github.io/<repo>/`.

---

## ➕ Adding a new project (the important part)

The site is **data-driven**. You never touch the HTML to add a project — you add **one object** to the `projects` array at the top of `script.js`. Everything else updates on its own:

- ✅ new project **card** is generated (image, tech tags, GitHub + Live Demo buttons, hover + reveal animation)
- ✅ **project count** increases
- ✅ **filter chips** rebuild from the new categories
- ✅ list is **sorted newest-first** by `date`

### Steps
1. Add a screenshot to `assets/project-images/` (optional — a clean initials placeholder shows if missing).
2. Open `script.js`, paste this at the **top** of the `projects` array and fill it in:

```js
{
  title: "My New Project",
  date:  "2026-02-01",                          // YYYY-MM-DD → controls sort order
  description: "One or two lines on what it does.",
  image: "assets/project-images/my-project.jpg", // optional
  tech:  ["Python", "Flask", "AWS"],             // shown as chips
  categories: ["AI/ML", "Cloud"],                // generates filter buttons
  github: "https://github.com/Ajithkumar1502/my-project",
  demo:   "https://my-live-demo.com"             // omit or "" → shows "Demo soon"
},
```

3. Save and refresh. Done.

> Tip: a new `category` you type (e.g. `"DevOps"`) automatically appears as a new filter button.

---

## 🎨 Customising

- **Colors / fonts** — edit the design tokens (CSS variables) at the very top of `style.css`. The whole palette flows from `--primary`, `--secondary`, `--accent`, and the `--grad` gradient.
- **Light theme** — tokens live under the `[data-theme="light"]` block.
- **Typing words** — edit the `words` array in the `typeWriter()` function in `script.js`.
- **Skill levels** — change the `data-level` values on `.skillbar` in `index.html`.
- **GitHub stats** — the stat cards point at `Ajithkumar1502`; update the `username=` query in the three `<img>` tags under the GitHub section if needed.

---

## 🧰 Tech

HTML5 · CSS3 (custom properties, grid, flexbox, `IntersectionObserver`-driven animations) · Vanilla JavaScript (ES6+). Fonts: Space Grotesk, Inter, JetBrains Mono via Google Fonts.

---

© Ajith Kumar A — Full Stack Developer · Chennai, India
