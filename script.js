const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

// Reveal content as it enters the viewport.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Contact form prepares an email in the visitor's default email application.
// A server or form service is needed for direct website submissions.
const contactForm = document.querySelector("#contact-form");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const message = String(formData.get("message") || "").trim();
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:aranetakyle04@gmail.com?subject=${subject}&body=${body}`;
});

document.querySelector("#year").textContent = new Date().getFullYear();

/* enhancements.js — load AFTER script.js, with `defer`.
   Adds: dark/light theme toggle (remembered) and a real contact form via Formspree. */

/* ---------- Theme toggle ---------- */
(function () {
  var root = document.documentElement;
  var KEY = 'theme';

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(v) {
    try { localStorage.setItem(KEY, v); } catch (e) { /* private mode: ignore */ }
  }

  var initial = saved() ||
    (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b1220' : '#f8fafc');
    if (btn) {
      btn.textContent = theme === 'dark' ? '☀' : '☾';
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'theme-toggle';
  var nav = document.querySelector('.nav-links');
  if (nav) nav.appendChild(btn);

  apply(initial);
  btn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    save(next);
    apply(next);
  });
})();

/* ---------- Contact form (Formspree) ----------
   Set data-endpoint on <form id="contact-form"> to your Formspree URL.
   Until you replace YOUR_FORM_ID, this does nothing and your existing
   mailto behavior keeps working. */
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var endpoint = form.getAttribute('data-endpoint') || '';
  if (!endpoint || endpoint.indexOf('YOUR_FORM_ID') !== -1) return;

  var note = document.getElementById('form-note');
  var button = form.querySelector('button[type="submit"]');
  var defaultNote = note ? note.textContent : '';

  function say(text, state) {
    if (!note) return;
    note.textContent = text;
    if (state) note.setAttribute('data-state', state);
    else note.removeAttribute('data-state');
  }

  // Capture phase + stopImmediatePropagation so the old mailto handler doesn't also run.
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    e.stopImmediatePropagation();

    var data = new FormData(form);
    if (data.get('_gotcha')) return; // honeypot: bots fill this, people don't

    if (button) button.disabled = true;
    say('Sending…');

    fetch(endpoint, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    }).then(function (res) {
      if (res.ok) {
        form.reset();
        say('Thanks, your message was sent. I\u2019ll reply by email soon.', 'ok');
      } else {
        throw new Error('bad status');
      }
    }).catch(function () {
      say('Message not sent. Please try again, or email aranetakyle04@gmail.com directly.', 'error');
    }).then(function () {
      if (button) button.disabled = false;
      setTimeout(function () { say(defaultNote); }, 8000);
    });
  }, true);
})();