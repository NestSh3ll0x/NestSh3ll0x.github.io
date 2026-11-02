/* ============================================================
   Cybersecurity Portfolio — interactions
   ============================================================ */

/* ---------- Year ---------- */
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Language toggle (ES / EN) ---------- */
(function () {
  const body = document.body;
  const btn = document.getElementById('lang-toggle');
  const KEY = 'portfolio-lang';

  function apply(lang) {
    body.setAttribute('data-lang', lang);
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-es][data-en]').forEach((el) => {
      el.textContent = lang === 'es' ? el.dataset.es : el.dataset.en;
    });
    localStorage.setItem(KEY, lang);
  }

  const saved = localStorage.getItem(KEY) ||
    (navigator.language && navigator.language.startsWith('es') ? 'es' : 'en');
  apply(saved);

  btn.addEventListener('click', () => {
    apply(body.getAttribute('data-lang') === 'es' ? 'en' : 'es');
  });
})();

/* ---------- Terminal typing effect ---------- */
(function () {
  const body = document.getElementById('term-body');
  if (!body) return;

  const lines = [
    { t: 'cmd',  text: 'whoami' },
    { t: 'out',  text: 'alias_hacker // cybersecurity researcher' },
    { t: 'cmd',  text: 'cat skills.txt' },
    { t: 'out',  text: 'pentesting · malware analysis · reversing · OSINT' },
    { t: 'cmd',  text: 'sudo ./init_portfolio.sh' },
    { t: 'ok',   text: '[+] loading modules.......... done' },
    { t: 'ok',   text: '[+] access granted. welcome.' },
  ];

  let li = 0, ci = 0;
  const cursor = document.createElement('span');
  cursor.className = 'term-cursor';

  function typeChar() {
    if (li >= lines.length) {
      body.appendChild(cursor);
      return;
    }
    const line = lines[li];
    let span = body.querySelector('.line.active');
    if (!span) {
      span = document.createElement('span');
      span.className = 'line active ' + line.t;
      body.appendChild(span);
    }
    if (ci < line.text.length) {
      span.textContent += line.text.charAt(ci);
      ci++;
      setTimeout(typeChar, line.t === 'cmd' ? 45 : 14);
    } else {
      span.classList.remove('active');
      span.innerHTML += '\n';
      li++; ci = 0;
      setTimeout(typeChar, 350);
    }
  }
  // Respect reduced motion: show instantly
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    lines.forEach((l) => {
      const s = document.createElement('span');
      s.className = 'line ' + l.t;
      s.textContent = l.text + '\n';
      body.appendChild(s);
    });
  } else {
    setTimeout(typeChar, 400);
  }
})();

/* ---------- Matrix rain background ---------- */
(function () {
  const canvas = document.getElementById('matrix');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  const chars = '01</>{}#$%&*ABCDEF0123456789アイウエオカキクケコ'.split('');
  let cols, drops, fontSize = 14;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    cols = Math.floor(canvas.width / fontSize);
    drops = Array(cols).fill(1);
  }
  resize();
  window.addEventListener('resize', resize);

  function draw() {
    ctx.fillStyle = 'rgba(10, 14, 10, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#00ff6a';
    ctx.font = fontSize + 'px monospace';
    for (let i = 0; i < drops.length; i++) {
      const text = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);
      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }
  setInterval(draw, 55);
})();
