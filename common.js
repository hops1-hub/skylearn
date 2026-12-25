(function() {
  // ==================== NAV ====================
  const path = location.pathname.split('/').pop() || 'index.html';
  const navLinks = [
    { href: 'aircraft.html', label: 'Самолёты' },
    { href: 'pilot.html', label: 'Пилот' },
    { href: 'calculator.html', label: 'Калькулятор' },
    { href: 'icao.html', label: 'ICAO' },
    { href: 'history.html', label: 'История' },
    { href: 'study.html', label: 'Поступление' },
    { href: 'universities.html', label: 'Вузы' },
    { href: 'quiz.html', label: 'Тест' }
  ];
  document.body.insertAdjacentHTML('afterbegin', `
    <nav>
      <div class="logo"><a href="index.html">✈ Sky<span>Learn</span></a></div>
      <div class="nav-right">
        <ul class="nav-links">
          ${navLinks.map(l => `<li><a href="${l.href}"${l.href === path ? ' class="active"' : ''}>${l.label}</a></li>`).join('')}
        </ul>
        <button class="theme-toggle" id="themeToggle" aria-label="Сменить тему">🌙</button>
      </div>
    </nav>
  `);

  // ==================== THEME + БОЛЬШОЙ САМОЛЁТ ====================
  const themeBtn = document.getElementById('themeToggle');

  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    if (themeBtn) themeBtn.textContent = t === 'light' ? '☀️' : '🌙';
  }

  let saved = 'dark';
  try { saved = localStorage.getItem('skylearn-theme') || 'dark'; } catch (e) {}
  applyTheme(saved);

  function flyPlaneAndSwitch(newTheme) {
    if (document.getElementById('themePlane')) return;

    const fromLeft = Math.random() > 0.5;

    const plane = document.createElement('div');
    plane.id = 'themePlane';
    plane.className = 'theme-plane';
    plane.innerHTML = `<svg viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
      <g fill="currentColor">
        <path d="M950 250 C930 210, 900 205, 880 205 L200 195 C120 194, 60 210, 50 250 C60 290, 120 306, 200 305 L880 295 C900 295, 930 290, 950 250 Z"/>
        <path d="M200 195 L160 60 L90 60 L100 195 Z" opacity="0.75"/>
        <path d="M600 200 L450 195 L400 340 L550 340 Z" opacity="0.75"/>
        <ellipse cx="500" cy="335" rx="35" ry="12" opacity="0.5"/>
        <ellipse cx="440" cy="335" rx="35" ry="12" opacity="0.5"/>
        <path d="M900 220 L840 215 L830 250 L910 255 Z" fill="#000" opacity="0.55"/>
        <path d="M820 215 L780 212 L770 245 L825 250 Z" fill="#000" opacity="0.55"/>
      </g>
    </svg>`;
    document.body.appendChild(plane);

    plane.style.transform = fromLeft ? 'translateX(-110vw)' : 'translateX(110vw) scaleX(-1)';

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        plane.style.transition = 'transform 3.4s cubic-bezier(.4,0,.2,1)';
        plane.style.transform = fromLeft ? 'translateX(110vw)' : 'translateX(-110vw) scaleX(-1)';
      });
    });

    setTimeout(() => applyTheme(newTheme), 1700);
    setTimeout(() => plane.remove(), 3600);
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      try { localStorage.setItem('skylearn-theme', cur); } catch (e) {}
      flyPlaneAndSwitch(cur);
    });
  }

  // ==================== REVEAL ====================
  const io = ('IntersectionObserver' in window) ? new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }) : null;

  window.observeReveal = function(el) {
    if (!io) { el.classList.add('visible'); return; }
    el.classList.add('reveal');
    io.observe(el);
    setTimeout(() => { if (!el.classList.contains('visible')) el.classList.add('visible'); }, 1500);
  };

  document.querySelectorAll('.section-title, .section-sub, .study-card, .feature-card, .quiz-box')
    .forEach(window.observeReveal);

  // ==================== ПРОГРЕСС-БАР ЧТЕНИЯ ====================
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.appendChild(bar);
  function updateProgress() {
    const h = document.documentElement;
    const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight) * 100;
    bar.style.width = scrolled + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // ==================== ПЛАВАЮЩИЕ САМОЛЁТИКИ ====================
  if (!document.getElementById('bgPlanes')) {
    const bg = document.createElement('div');
    bg.id = 'bgPlanes';
    bg.className = 'bg-planes';
    bg.innerHTML = `
      <div class="bg-plane" style="top:12%;animation-duration:38s;animation-delay:0s">✈</div>
      <div class="bg-plane" style="top:46%;animation-duration:52s;animation-delay:-15s;font-size:2.2rem">✈</div>
      <div class="bg-plane" style="top:78%;animation-duration:44s;animation-delay:-28s;font-size:1.6rem">✈</div>
    `;
    document.body.appendChild(bg);
  }

  // ==================== КНОПКА «НАВЕРХ» ====================
  const upBtn = document.createElement('button');
  upBtn.className = 'scroll-top-btn';
  upBtn.innerHTML = '↑';
  upBtn.setAttribute('aria-label', 'Наверх');
  document.body.appendChild(upBtn);
  upBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  window.addEventListener('scroll', () => {
    upBtn.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });

  // ==================== ПАРАЛЛАКС HERO ====================
  const hero = document.querySelector('.hero');
  if (hero) {
    window.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      const content = hero.querySelector('.hero-content');
      if (content) content.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
  }

  // ==================== ПЕЧАТНАЯ МАШИНКА В HERO ====================
  if (hero && path === 'index.html') {
    const p = hero.querySelector('.hero-content p');
    if (p && !p.dataset.typed) {
      p.dataset.typed = '1';
      const full = p.textContent;
      p.textContent = '';
      let i = 0;
      const t = setInterval(() => {
        p.textContent += full[i];
        i++;
        if (i >= full.length) clearInterval(t);
      }, 18);
    }
  }
})();
