/* ============================================
   CTP Redes y Videovigilancia - App JS
   Interactive learning engine
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initTabs();
  initAccordions();
  initQuiz();
  initReveal();
  initBackToTop();
});

/* ========== HEADER SCROLL ========== */
function initHeader() {
  const header = document.querySelector('header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });
}

/* ========== TABS ========== */
function initTabs() {
  document.querySelectorAll('.tabs').forEach(tabBar => {
    const btns = tabBar.querySelectorAll('.tab-btn');
    const containerId = tabBar.dataset.tabs;
    const container = document.getElementById(containerId);
    if (!container) return;
    const contents = container.querySelectorAll('.tab-content');

    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        const target = container.querySelector('#' + btn.dataset.tab);
        if (target) target.classList.add('active');
      });
    });
  });
}

/* ========== ACCORDIONS ========== */
function initAccordions() {
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isOpen = item.classList.contains('open');
      // Close siblings
      item.parentElement.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

/* ========== QUIZ ENGINE ========== */
function initQuiz() {
  document.querySelectorAll('.quiz-q').forEach(q => {
    const opts = q.querySelectorAll('.opt');
    opts.forEach(opt => {
      opt.addEventListener('click', () => {
        opts.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        const radio = opt.querySelector('input[type=radio]');
        if (radio) radio.checked = true;
      });
    });
  });
}

function gradeQuiz() {
  const qs = [...document.querySelectorAll('.quiz-q')];
  let score = 0;
  const total = qs.length;

  qs.forEach((q, i) => {
    const ans = q.dataset.answer;
    const checked = q.querySelector('input:checked');
    const explanation = q.querySelector('.explanation');

    q.classList.remove('correct', 'incorrect');

    if (checked && checked.value === ans) {
      q.classList.add('correct');
      score++;
    } else {
      q.classList.add('incorrect');
    }

    if (explanation) {
      explanation.classList.add('show');
    }
  });

  const pct = Math.round(score / total * 100);
  const resultEl = document.getElementById('result');
  const progressSpan = document.querySelector('.progress-bar span');

  if (progressSpan) progressSpan.style.width = pct + '%';

  if (resultEl) {
    resultEl.classList.remove('excellent', 'good', 'retry', 'show');
    resultEl.classList.add('show');

    if (pct >= 80) {
      resultEl.classList.add('excellent');
      resultEl.innerHTML = `<span class="big-score">${score}/${total}</span>
        <strong>${pct}% - Dominio excelente</strong>
        <p>Has demostrado un dominio sobresaliente del tema. Continúa con el siguiente tema.</p>`;
    } else if (pct >= 60) {
      resultEl.classList.add('good');
      resultEl.innerHTML = `<span class="big-score">${score}/${total}</span>
        <strong>${pct}% - Buen avance</strong>
        <p>Tienes una base sólida. Revisa las preguntas falladas y vuelve a intentarlo.</p>`;
    } else {
      resultEl.classList.add('retry');
      resultEl.innerHTML = `<span class="big-score">${score}/${total}</span>
        <strong>${pct}% - Necesitas repasar</strong>
        <p>Te recomendamos revisar el contenido del tema y volver a intentar el cuestionario.</p>`;
    }
  }
}

function resetQuiz() {
  document.querySelectorAll('input[type=radio]').forEach(x => x.checked = false);
  document.querySelectorAll('.quiz-q').forEach(q => {
    q.classList.remove('correct', 'incorrect');
    const explanation = q.querySelector('.explanation');
    if (explanation) explanation.classList.remove('show');
    q.querySelectorAll('.opt').forEach(o => o.classList.remove('selected'));
  });
  const resultEl = document.getElementById('result');
  if (resultEl) { resultEl.classList.remove('show', 'excellent', 'good', 'retry'); }
  const progressSpan = document.querySelector('.progress-bar span');
  if (progressSpan) progressSpan.style.width = '0%';
}

/* ========== REVEAL ON SCROLL ========== */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  els.forEach(el => observer.observe(el));
}

/* ========== BACK TO TOP ========== */
function initBackToTop() {
  const btn = document.querySelector('.back-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ========== INTERACTIVE TOGGLE (for diagrams) ========== */
function toggleLayer(id) {
  const el = document.getElementById(id);
  if (el) el.classList.toggle('hidden');
}
