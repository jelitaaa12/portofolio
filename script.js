/* =============================================
   JELITA NURUL AFIFAH — Portfolio JS (Photo)
   ============================================= */

// ── Year ──────────────────────────────────────
document.getElementById('yr').textContent = new Date().getFullYear();

// ── Profile image fallback ────────────────────
['profileImg','aboutPhoto'].forEach((id,i) => {
  const img = document.getElementById(id);
  if (!img) return;
  const fallbackIds = ['photoFallback','aboutPhotoFb'];
  img.addEventListener('error', () => {
    img.style.display = 'none';
    const fb = document.getElementById(fallbackIds[i]);
    if (fb) { fb.style.display = 'flex'; }
  });
});

// ── Custom Cursor ─────────────────────────────
const dot = document.getElementById('curDot');
const ring = document.getElementById('curRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  dot.style.left = mx + 'px'; dot.style.top = my + 'px';
});
(function trackRing() {
  rx += (mx - rx) * 0.13;
  ry += (my - ry) * 0.13;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(trackRing);
})();
document.querySelectorAll('a,button,.glass,.trait,.tp,.itag,.char-card,.hobby-card,.skill-block').forEach(el => {
  el.addEventListener('mouseenter', () => ring.classList.add('big'));
  el.addEventListener('mouseleave', () => ring.classList.remove('big'));
});

// ── Click ripple + petal burst ────────────────
document.addEventListener('click', e => {
  const s = 70;
  const r = document.createElement('div');
  r.className = 'rip';
  r.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX-s/2}px;top:${e.clientY-s/2}px;`;
  document.body.appendChild(r);
  setTimeout(() => r.remove(), 700);
  // 2 petal bursts
  for (let i = 0; i < 2; i++) burstPetal(e.clientX, e.clientY);
});

function burstPetal(x, y) {
  const p = document.createElement('div');
  p.textContent = '🌸';
  p.style.cssText = `position:fixed;left:${x}px;top:${y}px;font-size:${Math.random()*8+9}px;pointer-events:none;z-index:9995;transition:all 0.7s ease-out;`;
  document.body.appendChild(p);
  requestAnimationFrame(() => {
    const a = Math.random() * Math.PI * 2;
    const d = Math.random() * 50 + 22;
    p.style.transform = `translate(${Math.cos(a)*d}px,${Math.sin(a)*d - 30}px) rotate(${Math.random()*360}deg)`;
    p.style.opacity = '0';
  });
  setTimeout(() => p.remove(), 800);
}

// ── Navbar scroll ─────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
});

// ── Mobile drawer ─────────────────────────────
const navToggle = document.getElementById('navToggle');
const drawer = document.getElementById('drawer');
const drawerX = document.getElementById('drawerX');
navToggle.addEventListener('click', () => drawer.classList.add('open'));
drawerX.addEventListener('click', () => drawer.classList.remove('open'));
document.querySelectorAll('.dl').forEach(l => l.addEventListener('click', () => drawer.classList.remove('open')));

// ── FAB ───────────────────────────────────────
const fabBtn = document.getElementById('fabBtn');
const fabLinks = document.getElementById('fabLinks');
let fabOpen = false;
fabBtn.addEventListener('click', () => {
  fabOpen = !fabOpen;
  fabLinks.classList.toggle('show', fabOpen);
  fabBtn.style.transform = fabOpen ? 'rotate(45deg) scale(1.05)' : '';
});

// ── Sakura Petal Canvas ───────────────────────
const canvas = document.getElementById('petalCanvas');
const ctx = canvas.getContext('2d');
let petals = [];

function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resize();
window.addEventListener('resize', resize);

function mkPetal() {
  return {
    x: Math.random() * canvas.width,
    y: -20,
    size: Math.random() * 8 + 4,
    vx: (Math.random() - 0.5) * 1.0,
    vy: Math.random() * 1.1 + 0.4,
    rot: Math.random() * Math.PI * 2,
    rotV: (Math.random() - 0.5) * 0.03,
    swing: Math.random() * Math.PI * 2,
    swingS: Math.random() * 0.018 + 0.008,
    swingA: Math.random() * 1.4 + 0.5,
    alpha: Math.random() * 0.45 + 0.2,
    tone: Math.floor(Math.random() * 3),
  };
}

// Light sakura tones for light bg
const tones = [
  [255, 182, 213], // soft pink
  [247, 150, 190], // medium
  [232, 122, 160], // accent
];

const COUNT = 50;
for (let i = 0; i < COUNT; i++) { const p = mkPetal(); p.y = Math.random() * canvas.height; petals.push(p); }

function drawPetal(p) {
  const [r, g, b] = tones[p.tone];
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.globalAlpha = p.alpha;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(p.size*.5,-p.size*.3,p.size,-p.size*.5,p.size*.8,-p.size*.9);
  ctx.bezierCurveTo(p.size*.6,-p.size*1.3,p.size*.1,-p.size*1.2,0,-p.size);
  ctx.bezierCurveTo(-p.size*.1,-p.size*1.2,-p.size*.6,-p.size*1.3,-p.size*.8,-p.size*.9);
  ctx.bezierCurveTo(-p.size,-p.size*.5,-p.size*.5,-p.size*.3,0,0);
  ctx.closePath();
  const g2 = ctx.createRadialGradient(0,-p.size*.4,0,0,-p.size*.4,p.size);
  g2.addColorStop(0,`rgba(255,240,247,0.95)`);
  g2.addColorStop(0.5,`rgba(${r},${g},${b},0.7)`);
  g2.addColorStop(1,`rgba(${r},${g},${b},0.2)`);
  ctx.fillStyle = g2;
  ctx.fill();
  ctx.restore();
}

(function animPetals() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  petals.forEach(p => {
    p.swing += p.swingS;
    p.x += p.vx + Math.sin(p.swing) * p.swingA;
    p.y += p.vy;
    p.rot += p.rotV;
    drawPetal(p);
    if (p.y > canvas.height + 30) Object.assign(p, mkPetal());
  });
  requestAnimationFrame(animPetals);
})();

// Ambient float petals
setInterval(() => {
  const p = document.createElement('div');
  p.textContent = '🌸';
  const startX = Math.random() * 100;
  p.style.cssText = `
    position:fixed;left:${startX}%;top:${window.innerHeight}px;
    font-size:${Math.random()*8+9}px;pointer-events:none;z-index:8;
    opacity:${Math.random()*0.4+0.1};
    transition:all ${Math.random()*3+5}s cubic-bezier(0.2,0,0.8,1);
  `;
  document.body.appendChild(p);
  requestAnimationFrame(() => {
    p.style.top = `-60px`;
    p.style.left = `${startX + (Math.random()-.5)*6}%`;
    p.style.transform = `rotate(${Math.random()*360}deg)`;
    p.style.opacity = '0';
  });
  setTimeout(() => p.remove(), 9000);
}, 700);

// ── Scroll reveal ─────────────────────────────
const rvObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('on'); });
}, { threshold: 0.1 });
document.querySelectorAll('.rv').forEach(el => rvObs.observe(el));

// ── Skill bars ────────────────────────────────
const sbObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.sb-fill').forEach(bar => {
        setTimeout(() => { bar.style.width = bar.dataset.w + '%'; }, 150);
      });
    }
  });
}, { threshold: 0.25 });
document.querySelectorAll('.skill-block').forEach(el => sbObs.observe(el));

// ── Stats counter ─────────────────────────────
const statsObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.querySelectorAll('.cnt[data-to]').forEach(el => {
      const target = parseInt(el.dataset.to);
      let cur = 0;
      const dur = 1200;
      const step = Math.max(1, Math.round(dur / (target * 18)));
      const t = setInterval(() => {
        cur = Math.min(cur + 1, target);
        el.textContent = cur;
        if (cur >= target) clearInterval(t);
      }, step);
    });
    statsObs.unobserve(e.target);
  });
}, { threshold: 0.5 });
const srow = document.querySelector('.stats-row');
if (srow) statsObs.observe(srow);

// ── Smooth scroll ─────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const t = document.querySelector(a.getAttribute('href'));
    if (t) t.scrollIntoView({ behavior: 'smooth' });
  });
});

// ── Contact form ──────────────────────────────
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  btn.textContent = '🌸 Message Sent!';
  btn.style.background = 'linear-gradient(135deg,#4caf50,#2e7d32)';
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    btn.style.background = '';
    e.target.reset();
  }, 3000);
});

// ── Hero entrance stagger ─────────────────────
window.addEventListener('load', () => {
  const heroText = document.getElementById('heroText');
  if (heroText) {
    heroText.style.cssText = 'opacity:0;transform:translateX(24px);transition:opacity 1s ease,transform 1s cubic-bezier(0.4,0,0.2,1);';
    setTimeout(() => { heroText.style.opacity = '1'; heroText.style.transform = ''; }, 500);
  }
  const heroPhoto = document.getElementById('heroPhoto');
  if (heroPhoto) {
    heroPhoto.style.cssText = 'opacity:0;transform:translateX(-20px) scale(0.97);transition:opacity 1.2s ease,transform 1.2s cubic-bezier(0.4,0,0.2,1);';
    setTimeout(() => { heroPhoto.style.opacity = '1'; heroPhoto.style.transform = ''; }, 200);
  }
});

// ── Photo frame parallax on scroll ───────────
window.addEventListener('scroll', () => {
  const photoWrap = document.getElementById('heroPhoto');
  if (photoWrap) {
    const sy = window.scrollY;
    photoWrap.style.transform = `translateY(${sy * 0.06}px)`;
  }
});

// ── Project card 3D tilt ──────────────────────
const projCard = document.querySelector('.proj-card');
if (projCard) {
  projCard.addEventListener('mousemove', e => {
    const r = projCard.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    projCard.style.transform = `perspective(900px) rotateY(${x*3.5}deg) rotateX(${-y*2.5}deg)`;
    projCard.style.transition = 'none';
  });
  projCard.addEventListener('mouseleave', () => {
    projCard.style.transform = '';
    projCard.style.transition = 'all 0.5s ease';
    setTimeout(() => { projCard.style.transition = ''; }, 500);
  });
}

// ── Character card micro-tilt ─────────────────
document.querySelectorAll('.char-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    card.style.transform = `perspective(500px) rotateY(${x*7}deg) rotateX(${-y*6}deg) translateY(-8px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

// ── Footer petal rain ─────────────────────────
const footerRain = document.getElementById('footerRain');
const fStyle = document.createElement('style');
fStyle.textContent = `@keyframes fpFall{to{transform:translateY(130px)rotate(200deg);opacity:0;}}`;
document.head.appendChild(fStyle);

setInterval(() => {
  const p = document.createElement('div');
  p.textContent = '🌸';
  p.style.cssText = `
    position:absolute;left:${Math.random()*100}%;top:-20px;
    font-size:${Math.random()*10+8}px;
    opacity:${Math.random()*0.3+0.1};
    animation:fpFall ${Math.random()*3+3}s linear forwards;
    pointer-events:none;
  `;
  footerRain.appendChild(p);
  setTimeout(() => p.remove(), 7000);
}, 600);

// ── Chip float depth variation ────────────────
document.querySelectorAll('.hchip').forEach(chip => {
  chip.addEventListener('mouseenter', () => {
    chip.style.transform = 'translateY(-6px) scale(1.05)';
    chip.style.transition = 'transform 0.3s ease';
  });
  chip.addEventListener('mouseleave', () => {
    chip.style.transform = '';
  });
});

console.log('%c✦ Jelita Nurul Afifah — Portfolio', 'color:#e87aa0;font-size:13px;font-family:serif;font-style:italic;');
