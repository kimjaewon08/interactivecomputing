/* ============================================================
   KIM JAEWON — INTERACTIVE COMPUTING
   main.js
   ============================================================ */

const PROJECTS = [
  { id: '01', title: 'STATIC ILLUSTRATION', tech: 'p5.js',          desc: 'Geometric figure built from primitive shapes — rectangles, ellipses, triangles, and lines.' },
  { id: '02', title: 'GRAPHIC COMPOSITION', tech: 'p5.js',          desc: 'Vibrant quadrant composition of arcs, bezier curves, and layered translucent shapes.' },
  { id: '03', title: 'ROTATING PATTERN',    tech: 'p5.js',          desc: 'Two tilesets of bezier shapes counter-rotating across a crimson field — moiré op-art.' },
  { id: '04', title: 'GENERATIVE GRID',     tech: 'p5.js',          desc: 'Click to regenerate a unique grid of rotated rects, circles, lines, and triangles.' },
  { id: '05', title: 'CROSS OSCILLATION',   tech: 'p5.js',          desc: 'A grid of cross-shaped forms pulses together with a shared bouncing step — hypnotic.' },
  { id: '06', title: 'PARTICLE BURST',      tech: 'p5.js',          desc: 'Click to spawn translucent rectangles that drift, shrink, and fade at the canvas edge.' },
  { id: '07', title: 'INTERACTIVE SCENE',   tech: 'p5.js',          desc: 'Thousands of flap-elements rotate toward the cursor, revealing an image beneath.' },
  { id: '08', title: 'MOTION GLOW',         tech: 'p5.js',          desc: 'Webcam frame differencing renders motion as bioluminescent glowing halos.' },
  { id: '09', title: 'TYPE EXPLOSION',      tech: 'p5.js',          desc: 'Press any key — the character shatters into 45 neon-pink shards with physics.' },
  { id: '10', title: 'PERLIN NEBULA',       tech: 'p5.js',          desc: 'Two Perlin noise fields in additive blend mode build a pulsing galactic landscape.' },
  { id: '11', title: 'CROSS SEQUENCE',      tech: 'p5.js',          desc: 'Cross shapes and concentric circles emerge and dissolve in a 180-frame choreography.' },
  { id: '12', title: 'DODGE BALL',          tech: 'ml5.js / p5.js', desc: 'Gesture-controlled arcade game — tilt your hand via webcam to dodge spike bombs.' },
  { id: '13', title: 'FACE LIPS',           tech: 'ml5.js / p5.js', desc: 'faceMesh tracks 468 landmarks and magnifies the mouth — open wide for a burst of ㅋ.' },
];

/* ── NAVIGATION ─────────────────────────────────────────────── */
function initNav() {
  const menuBtn    = document.getElementById('menuBtn');
  const closeBtn   = document.getElementById('closeBtn');
  const navOverlay = document.getElementById('navOverlay');
  const listEl     = document.getElementById('projectList');
  if (!menuBtn || !navOverlay) return;

  // Determine base path: are we inside /projects/?
  const inProjects = window.location.pathname.includes('/projects/');
  const base = inProjects ? './' : 'projects/';

  // Build project list
  if (listEl) {
    listEl.innerHTML = PROJECTS.map(p =>
      `<a href="${base}${p.id}.html" class="project-item">
         <span class="proj-num">${p.id}</span>
         <span class="proj-title">${p.title}</span>
         <span class="proj-tech">${p.tech}</span>
       </a>`
    ).join('');
  }

  function openNav() {
    navOverlay.classList.add('open');
    menuBtn.classList.add('open');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeNav() {
    navOverlay.classList.remove('open');
    menuBtn.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  menuBtn.addEventListener('click', () =>
    navOverlay.classList.contains('open') ? closeNav() : openNav()
  );
  if (closeBtn) closeBtn.addEventListener('click', closeNav);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navOverlay.classList.contains('open')) closeNav();
  });
}

/* ── HOMEPAGE ROTATOR ───────────────────────────────────────── */
function initHomepage() {
  const mainFrame    = document.getElementById('mainFrame');
  const rCurtain     = document.getElementById('rCurtain');
  const progressFill = document.getElementById('progressFill');
  if (!mainFrame) return;

  // Shuffle start index so each visit begins on a different project
  let currentIdx = Math.floor(Math.random() * PROJECTS.length);

  function updateInfo(proj) {
    document.getElementById('rNum').textContent   = proj.id;
    document.getElementById('rTitle').textContent = proj.title;
    document.getElementById('rTech').textContent  = proj.tech;
    document.getElementById('rLink').href         = `projects/${proj.id}.html`;
  }

  function startProgress() {
    progressFill.style.transition = 'none';
    progressFill.style.width = '0%';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      progressFill.style.transition = 'width 10s linear';
      progressFill.style.width = '100%';
    }));
  }

  function advance() {
    currentIdx = (currentIdx + 1) % PROJECTS.length;
    rCurtain.classList.add('active');
    setTimeout(() => {
      mainFrame.src = `${PROJECTS[currentIdx].id}/index.html`;
      updateInfo(PROJECTS[currentIdx]);
      setTimeout(() => {
        rCurtain.classList.remove('active');
        startProgress();
      }, 700);
    }, 500);
  }

  mainFrame.src = `${PROJECTS[currentIdx].id}/index.html`;
  updateInfo(PROJECTS[currentIdx]);
  startProgress();
  setInterval(advance, 10000);
}

/* ── BOOT ───────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initHomepage();
});
