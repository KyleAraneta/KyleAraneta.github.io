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

/* Scroll-driven world: sunrise -> ice shards -> night sky, with mythical creatures */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var small = window.innerWidth < 650;

  /* ---- creature artwork (inline SVG) ---- */
  var DRAGON =
    '<svg viewBox="0 0 220 110" fill="currentColor">' +
      '<path class="wing back" d="M104 62C100 38 88 16 64 2C74 20 70 30 60 34C74 36 76 44 70 52C84 50 92 56 96 66Z"/>' +
      '<path d="M4 86C30 84 52 74 74 68C92 64 108 64 122 60C134 54 142 42 150 36L158 26L164 34L176 30L192 38L178 42L188 48L170 48C160 52 154 60 146 68C136 78 118 84 98 84C70 90 36 94 4 86Z"/>' +
      '<path class="wing" d="M110 64C110 34 130 10 168 0C156 18 160 28 170 32C156 34 152 44 158 52C142 50 134 58 130 68Z"/>' +
    '</svg>';

  var WHALE =
    '<svg viewBox="0 0 280 130" fill="currentColor">' +
      '<g class="tail"><path d="M40 66C22 62 6 50 0 32C16 40 30 44 44 50Z"/><path d="M40 72C22 80 8 94 2 112C18 104 32 98 46 90Z"/></g>' +
      '<path d="M30 70C50 40 100 30 156 34C214 38 258 56 272 76C258 94 214 104 160 104C100 106 52 100 30 70Z"/>' +
      '<path d="M132 94C142 118 124 126 104 130C116 118 122 106 124 96Z"/>' +
      '<path d="M236 74C216 84 186 90 150 90" fill="none" stroke="#06223a" stroke-width="3" stroke-linecap="round" opacity=".35"/>' +
      '<circle cx="246" cy="64" r="3.5" fill="#06223a"/>' +
    '</svg>';

  var BIRD = '<svg viewBox="0 0 20 8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M1 6L7 2L10 5L13 2L19 6"/></svg>';

  function phoenixSVG() {
    var P = { h:[110,14], n:[110,42], c:[110,84], b:[110,120],
      l1:[70,40], l2:[36,18], l3:[8,36], l4:[28,66], l5:[58,90],
      r1:[150,40], r2:[184,18], r3:[212,36], r4:[192,66], r5:[162,90],
      t1:[110,150], t2:[88,178], t3:[78,200], t4:[132,178], t5:[142,200] };
    var L = [['h','n'],['n','c'],['c','b'],['b','t1'],['t1','t2'],['t2','t3'],['t1','t4'],['t4','t5'],
      ['n','l1'],['l1','l2'],['l2','l3'],['l3','l4'],['l4','l5'],['l5','c'],
      ['n','r1'],['r1','r2'],['r2','r3'],['r3','r4'],['r4','r5'],['r5','c']];
    var s = '<svg viewBox="-4 0 228 210">';
    L.forEach(function (e) { s += '<line x1="' + P[e[0]][0] + '" y1="' + P[e[0]][1] + '" x2="' + P[e[1]][0] + '" y2="' + P[e[1]][1] + '"/>'; });
    Object.keys(P).forEach(function (k) { s += '<circle cx="' + P[k][0] + '" cy="' + P[k][1] + '" r="' + (k === 'h' ? 3.6 : 2.6) + '"/>'; });
    return s + '</svg>';
  }

  /* ---- build the scene ---- */
  var world = document.createElement('div');
  world.className = 'world';
  world.setAttribute('aria-hidden', 'true');
  world.innerHTML =
    '<div class="biome biome-a">' +
      '<div class="fill a-sky"></div><div class="a-sun"></div>' +
      '<div class="a-cloud c1"></div><div class="a-cloud c2"></div><div class="a-cloud c3"></div>' +
      '<div class="wl a-far"></div><div class="wl a-mid"></div><div class="wl a-near"></div>' +
      '<div class="creature dragon">' + DRAGON + '</div>' +
      '<div class="creature dragon far">' + DRAGON + '</div>' +
    '</div>' +
    '<div class="biome biome-b">' +
      '<div class="fill b-sky"></div><div class="b-aurora"></div>' +
      '<div class="creature whale">' + WHALE + '</div>' +
      '<div class="creature whale calf">' + WHALE + '</div>' +
      '<div class="wl b-far"></div><div class="wl b-mid"></div><div class="wl b-near"></div>' +
      '<div class="b-frost"></div>' +
    '</div>' +
    '<div class="biome biome-c">' +
      '<div class="fill c-sky"></div><div class="c-moon"></div>' +
      '<div class="shoot" style="left:70%;top:8%;--delay:2s"></div>' +
      '<div class="shoot" style="left:95%;top:24%;--delay:7s"></div>' +
      '<div class="shoot" style="left:55%;top:4%;--delay:12s"></div>' +
      '<div class="creature phoenix">' + phoenixSVG() + '</div>' +
      '<div class="wl c-far"></div><div class="wl c-near"></div>' +
    '</div>' +
    '<div class="world-shade"></div>';

  var A = world.querySelector('.biome-a');
  var B = world.querySelector('.biome-b');
  var C = world.querySelector('.biome-c');

  /* ---- particles ---- */
  function spark(parent, cls, n, o) {
    o = o || {};
    for (var i = 0; i < n; i++) {
      var s = document.createElement('span');
      s.className = cls;
      s.style.left = (Math.random() * 100) + '%';
      if (o.top) s.style.top = (o.top[0] + Math.random() * (o.top[1] - o.top[0])) + '%';
      s.style.setProperty('--s', (o.size[0] + Math.random() * (o.size[1] - o.size[0])) + 'px');
      s.style.setProperty('--d', (o.dur[0] + Math.random() * (o.dur[1] - o.dur[0])) + 's');
      s.style.setProperty('--delay', (-Math.random() * o.dur[1]) + 's');
      s.style.setProperty('--x', ((Math.random() - 0.5) * (o.drift || 100)) + 'px');
      s.style.setProperty('--y', ((Math.random() - 0.5) * 90) + 'px');
      parent.appendChild(s);
    }
  }
  spark(A, 'mote',   small ? 10 : 22, { size: [2, 5],   dur: [8, 16] });
  spark(B, 'snow',   small ? 30 : 70, { size: [2, 4],   dur: [9, 18], drift: 140 });
  spark(B, 'sprite', small ? 6 : 12,  { size: [5, 9],   dur: [7, 13], top: [20, 85] });
  spark(C, 'star',   small ? 50 : 110,{ size: [1, 2.6], dur: [2.5, 6], top: [0, 70], drift: 0 });

  // little birds in the sunrise
  [[24, 22, 38], [27, 19, 44], [21, 25, 41], [26, 24, 50]].forEach(function (b, i) {
    var el = document.createElement('div');
    el.className = 'bird';
    el.style.top = b[0] + '%';
    el.style.setProperty('--d', b[2] + 's');
    el.style.setProperty('--delay', (-i * 3.5) + 's');
    el.innerHTML = BIRD;
    A.appendChild(el);
  });

  document.body.prepend(world);

  /* ---- scroll driving ---- */
  function clamp(x) { return Math.max(0, Math.min(1, x)); }
  function smooth(x, a, b) { var t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }

  function render(p) {
    var oa = 1 - smooth(p, 0.22, 0.40);
    var ob = smooth(p, 0.22, 0.40) * (1 - smooth(p, 0.58, 0.76));
    var oc = smooth(p, 0.58, 0.76);
    var st = world.style;
    var sh = 0.12 + 0.22 * clamp(window.scrollY / (window.innerHeight * 0.8));
    st.setProperty('--sh', sh.toFixed(3));
    st.setProperty('--la', clamp(p / 0.45).toFixed(4));
    st.setProperty('--lb', clamp((p - 0.2) / 0.6).toFixed(4));
    st.setProperty('--lc', clamp((p - 0.58) / 0.42).toFixed(4));
    st.setProperty('--oa', oa.toFixed(3));
    st.setProperty('--ob', ob.toFixed(3));
    st.setProperty('--oc', oc.toFixed(3));
    A.style.visibility = oa > 0.01 ? 'visible' : 'hidden';
    B.style.visibility = ob > 0.01 ? 'visible' : 'hidden';
    C.style.visibility = oc > 0.01 ? 'visible' : 'hidden';
  }

  function targetP() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    return max > 0 ? clamp(window.scrollY / max) : 0;
  }

  if (reduce) { render(0); return; }

  var cur = targetP(), running = false;
  render(cur);

  function loop() {
    var t = targetP();
    cur += (t - cur) * 0.1;            // smoothing: lower = floatier, higher = snappier
    if (Math.abs(t - cur) < 0.0005) { cur = t; running = false; }
    render(cur);
    if (running) requestAnimationFrame(loop);
  }
  function kick() { if (!running) { running = true; requestAnimationFrame(loop); } }

  window.addEventListener('scroll', kick, { passive: true });
  window.addEventListener('resize', kick);
})();