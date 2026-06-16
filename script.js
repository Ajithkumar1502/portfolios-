/* =========================================================
   Ajith Kumar A — Portfolio · script.js
   Vanilla JS only. No dependencies.
   =========================================================
   HOW TO ADD A NEW PROJECT  (this is the only thing you edit)
   ---------------------------------------------------------
   Add one object to the top of the `projects` array below.
   Everything else updates automatically:
     • card is rendered with image + tech + buttons + animation
     • project counter increases
     • filter chips rebuild from categories
     • newest date sorts to the front

   Template — copy, fill, paste at the TOP of the array:

     {
       title: "My New Project",
       date:  "2026-02-01",                 // YYYY-MM-DD, used for sorting
       description: "One or two lines on what it does.",
       image: "assets/project-images/my-project.jpg", // optional
       tech:  ["Python", "Flask", "AWS"],   // shown as chips
       categories: ["AI/ML", "Cloud"],      // used for filters
       github: "https://github.com/Ajithkumar1502/my-project",
       demo:   "https://my-live-demo.com"   // omit or "" if none
     },
   ========================================================= */

const projects = [
  {
    title: "AI Text & Voice Application",
    date: "2026-03-10",
    description: "Speech-to-text and text-to-speech web app with an LLM-backed conversational layer.",
    image: "assets/project-images/ai-text-voice.jpg",
    tech: ["Python", "Flask", "Speech API"],
    categories: ["AI/ML", "Web App"],
    github: "https://github.com/Ajithkumar1502",
    demo: "https://ai-voice-assistant-wo08.onrender.com/"
  },
  {
    title: "Guess The Number Pro",
    date: "2026-05-20",
    description: "Guess The Number Pro Game.",
    image: "assets/project-images/car-booking.jpg",
    tech: ["HTML", "CSS", "JavaScript"],
    categories: ["Web App"],
    github: "https://github.com/Ajithkumar1502",
    demo: "https://ajithkumar1502.github.io/Guess-the-number-/"
  },
  {
    title: "Car Booking Application",
    date: "2026-05-20",
    description: "Ride-booking flow with fare estimation, booking history and a responsive interface.",
    image: "assets/project-images/car-booking.jpg",
    tech: ["HTML", "CSS", "JavaScript"],
    categories: ["Web App"],
    github: "https://github.com/Ajithkumar1502",
    demo: "https://ajithkumar1502.github.io/Demo-Car-Booking-Web-Application/"
  },
  {
    title: "Personal Expense Tracker",
    date: "2026-05-12",
    description: "Track income and spending with category breakdowns and persistent local storage.",
    image: "assets/project-images/expense-tracker.jpg",
    tech: ["JavaScript", "Chart.js", "LocalStorage"],
    categories: ["Web App"],
    github: "https://github.com/Ajithkumar1502",
    demo: "https://ajithkumar1502.github.io/Personal-Expensive-tracker/"
  },
 
  
];

/* ---------- small helpers ---------- */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const escapeHtml = (s = "") =>
  s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const githubIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.3-1.8-1.3-1.8-1-.7.1-.7.1-.7 1.2 0 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2 0-.4-.5-1.6.2-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>`;
const demoIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h7v7h-2V6.4l-9.3 9.3-1.4-1.4L17.6 5H14V3ZM5 5h5v2H5v12h12v-5h2v7H3V5h2Z"/></svg>`;

/* =========================================================
   1) PROJECTS — render, sort (newest first), count, filter
   ========================================================= */
const projectState = { filter: "All" };

function buildProjectCard(p) {
  const year = new Date(p.date).getFullYear();
  const cats = (p.categories || []).join(" ");

  const media = p.image
    ? `<img class="project__img" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)} preview" loading="lazy"
           onerror="this.style.display='none';this.nextElementSibling.style.display='grid';" />
       <div class="project__fallback" style="display:none">${escapeHtml(initials(p.title))}</div>`
    : `<div class="project__fallback">${escapeHtml(initials(p.title))}</div>`;

  const tech = (p.tech || []).map(t => `<span>${escapeHtml(t)}</span>`).join("");

  const codeBtn = p.github
    ? `<a class="project__link project__link--code" href="${escapeHtml(p.github)}" target="_blank" rel="noopener">${githubIcon} Code</a>`
    : "";
  const demoBtn = p.demo
    ? `<a class="project__link project__link--demo" href="${escapeHtml(p.demo)}" target="_blank" rel="noopener">${demoIcon} Live Demo</a>`
    : `<span class="project__link project__link--demo" aria-disabled="true">${demoIcon} Demo soon</span>`;

  const card = document.createElement("article");
  card.className = "project reveal";
  card.dataset.categories = cats;
  card.innerHTML = `
    <div class="project__media">
      <span class="project__year">${year}</span>
      ${media}
    </div>
    <div class="project__body">
      <h3 class="project__title">${escapeHtml(p.title)}</h3>
      <p class="project__desc">${escapeHtml(p.description || "")}</p>
      <div class="project__tech">${tech}</div>
      <div class="project__links">${codeBtn}${demoBtn}</div>
    </div>`;
  return card;
}

function initials(title) {
  return title.split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase();
}

function renderProjects() {
  const grid = $("#projectGrid");
  if (!grid) return;

  // newest first
  const sorted = [...projects].sort((a, b) => new Date(b.date) - new Date(a.date));

  grid.innerHTML = "";
  sorted.forEach(p => grid.appendChild(buildProjectCard(p)));

  // live project count
  const counter = $("#projectCount");
  if (counter) counter.textContent = String(projects.length).padStart(2, "0");

  buildFilters();
  observeReveals();      // animate the freshly added cards
  applyFilter(projectState.filter);
}

function buildFilters() {
  const wrap = $("#projectFilters");
  if (!wrap) return;

  const cats = new Set(["All"]);
  projects.forEach(p => (p.categories || []).forEach(c => cats.add(c)));

  wrap.innerHTML = "";
  [...cats].forEach(cat => {
    const btn = document.createElement("button");
    btn.className = "filter" + (cat === projectState.filter ? " is-active" : "");
    btn.textContent = cat;
    btn.setAttribute("role", "tab");
    btn.addEventListener("click", () => {
      projectState.filter = cat;
      $$(".filter", wrap).forEach(b => b.classList.toggle("is-active", b === btn));
      applyFilter(cat);
    });
    wrap.appendChild(btn);
  });
}

function applyFilter(cat) {
  $$(".project").forEach(card => {
    const cats = card.dataset.categories || "";
    const show = cat === "All" || cats.split(" ").includes(cat);
    card.classList.toggle("is-hidden", !show);
  });
}

/* =========================================================
   2) PRELOADER
   ========================================================= */
window.addEventListener("load", () => {
  const pre = $("#preloader");
  if (pre) setTimeout(() => pre.classList.add("is-done"), 500);
});

/* =========================================================
   3) THEME TOGGLE (persisted)
   ========================================================= */
(function initTheme() {
  const saved = localStorage.getItem("ak-theme");
  if (saved) document.documentElement.setAttribute("data-theme", saved);
  $("#themeToggle")?.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("ak-theme", next);
  });
})();

/* =========================================================
   4) TYPING ANIMATION
   ========================================================= */
(function typeWriter() {
  const el = $("#typed");
  if (!el) return;
  const words = ["Full Stack apps.", "Python back-ends.", "things on AWS.", "AI/ML features."];
  let w = 0, c = 0, deleting = false;

  function tick() {
    const word = words[w];
    el.textContent = word.slice(0, c);
    if (!deleting && c < word.length) { c++; setTimeout(tick, 80); }
    else if (!deleting && c === word.length) { deleting = true; setTimeout(tick, 1600); }
    else if (deleting && c > 0) { c--; setTimeout(tick, 40); }
    else { deleting = false; w = (w + 1) % words.length; setTimeout(tick, 250); }
  }
  tick();
})();

/* =========================================================
   5) NAV — sticky bg, scroll-spy, mobile menu
   ========================================================= */
(function nav() {
  const navEl = $("#nav");
  const burger = $("#navBurger");
  const menu = $("#navMenu");
  const links = $$(".nav__link");

  const onScroll = () => navEl.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // mobile menu
  burger?.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
  });
  links.forEach(l => l.addEventListener("click", () => {
    menu.classList.remove("is-open");
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  }));

  // scroll-spy via IntersectionObserver
  const sections = $$("section[id]");
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id;
        links.forEach(l => l.classList.toggle("is-active", l.getAttribute("href") === `#${id}`));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => spy.observe(s));
})();

/* =========================================================
   6) SCROLL PROGRESS BAR
   ========================================================= */
(function progress() {
  const bar = $("#scrollProgress");
  if (!bar) return;
  const update = () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    bar.style.width = pct + "%";
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
})();

/* =========================================================
   7) SCROLL REVEAL (shared observer)
   ========================================================= */
let revealObserver;
function observeReveals() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const delay = e.target.dataset.revealDelay || 0;
          setTimeout(() => e.target.classList.add("is-visible"), delay);
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  }
  $$(".reveal:not(.is-visible)").forEach(el => revealObserver.observe(el));
}

/* =========================================================
   8) SKILL BARS — animate width on view
   ========================================================= */
(function skillBars() {
  const bars = $$(".skillbar");
  if (!bars.length) return;
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const fill = $(".skillbar__fill", e.target);
        fill.style.width = (e.target.dataset.level || 0) + "%";
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  bars.forEach(b => io.observe(b));
})();

/* =========================================================
   9) COUNTERS — animate numbers on view
   ========================================================= */
(function counters() {
  const nums = $$("[data-count]");
  if (!nums.length) return;
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || "";
      const dur = 1200; const start = performance.now();
      const step = now => {
        const t = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      obs.unobserve(el);
    });
  }, { threshold: 0.6 });
  nums.forEach(n => io.observe(n));
})();

/* =========================================================
   10) BACK TO TOP
   ========================================================= */
(function backToTop() {
  const btn = $("#toTop");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("is-visible", window.scrollY > 600);
  }, { passive: true });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
})();

/* =========================================================
   11) CONTACT FORM — client-side validation
   ========================================================= */
(function contactForm() {
  const form = $("#contactForm");
  if (!form) return;
  const status = $("#contactStatus");

  const setError = (name, msg) => {
    const field = form.querySelector(`[name="${name}"]`)?.closest(".field");
    const out = form.querySelector(`.field__error[data-for="${name}"]`);
    if (field) field.classList.toggle("has-error", !!msg);
    if (out) out.textContent = msg || "";
  };

  form.addEventListener("submit", e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    let ok = true;

    if (!data.name?.trim()) { setError("name", "Please enter your name."); ok = false; } else setError("name", "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email || "")) { setError("email", "Enter a valid email."); ok = false; } else setError("email", "");
    if (!data.message?.trim() || data.message.trim().length < 10) { setError("message", "Message should be at least 10 characters."); ok = false; } else setError("message", "");

    if (!ok) { status.textContent = ""; return; }

    // No backend wired up — open the user's mail client with the message prefilled.
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.name}`);
    const body = encodeURIComponent(`${data.message}\n\n— ${data.name}\n${data.email}`);
    window.location.href = `mailto:ajithkumar.workas@gmail.com?subject=${subject}&body=${body}`;

    status.className = "contact__status is-ok";
    status.textContent = "Opening your email app… thanks for reaching out!";
    form.reset();
  });
})();

/* =========================================================
   12) FOOTER YEAR + INIT
   ========================================================= */
$("#year") && ($("#year").textContent = new Date().getFullYear());

renderProjects();   // builds cards, count, filters, reveals
observeReveals();   // reveals for the rest of the page
