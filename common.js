(function() {
  // ==================== NAV ====================
  const path = location.pathname.split('/').pop() || 'index.html';
  const navLinks = [
    { href: 'aircraft.html', label: 'Самолёты' },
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

  // ==================== THEME ====================
  const themeBtn = document.getElementById('themeToggle');
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    if (themeBtn) themeBtn.textContent = t === 'light' ? '☀️' : '🌙';
  }
  let saved = 'dark';
  try { saved = localStorage.getItem('skylearn-theme') || 'dark'; } catch (e) {}
  applyTheme(saved);
  if (themeBtn) themeBtn.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('skylearn-theme', cur); } catch (e) {}
    applyTheme(cur);
  });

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
})();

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

  // ==================== THEME ====================
  const themeBtn = document.getElementById('themeToggle');
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    if (themeBtn) themeBtn.textContent = t === 'light' ? '☀️' : '🌙';
  }
  let saved = 'dark';
  try { saved = localStorage.getItem('skylearn-theme') || 'dark'; } catch (e) {}
  applyTheme(saved);
  if (themeBtn) themeBtn.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('skylearn-theme', cur); } catch (e) {}
    applyTheme(cur);
  });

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
})();
