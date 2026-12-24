/* ================= 导航高亮（滚动监听） ================= */
const navItems = Array.from(document.querySelectorAll('.nav-link'));
const navSections = navItems
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

function syncActive() {
  const probe = window.scrollY + window.innerHeight * 0.34;
  let active = navSections[0];

  for (const sec of navSections) {
    if (sec.offsetTop <= probe) active = sec;
  }

  // 滚到底部时强制高亮最后一节
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
    active = navSections[navSections.length - 1];
  }

  // 注意：navItems 是 <a>，active 是 <section>，不能用对象恒等比较，
  // 需通过 href 与 section 的 id 对应起来。
  const activeId = active ? active.id : '';
  navItems.forEach(l => {
    const href = l.getAttribute('href') || '';
    l.classList.toggle('active', href === '#' + activeId);
  });
}

let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  const run = () => {
    syncActive();
    ticking = false;
  };
  if (typeof window.requestAnimationFrame === 'function') {
    window.requestAnimationFrame(run);
  } else {
    setTimeout(run, 60);
  }
}, { passive: true });
window.addEventListener('load', syncActive);
syncActive();

/* ================= 移动端菜单 ================= */
const navToggle = document.getElementById('navToggle');
const navMenuBox = document.getElementById('navLinks');

function closeMenu() {
  navMenuBox.classList.remove('open');
  navToggle.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
}

navToggle.addEventListener('click', () => {
  const open = navMenuBox.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
});

navItems.forEach(l => l.addEventListener('click', closeMenu));
document.addEventListener('click', e => {
  if (!navMenuBox.contains(e.target) && !navToggle.contains(e.target)) closeMenu();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMenu();
});

/* ================= 滚动进场动画 ================= */
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;
      // 同屏内多个元素依次延迟，形成层次感
      entry.target.style.transitionDelay = `${Math.min(i, 6) * 70}ms`;
      entry.target.classList.add('show');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('show'));
}

/* ================= 数字/文本高亮与卡片微交互 ================= */
document.querySelectorAll('.tl-card, .work-card, .skill-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `translateY(-5px) perspective(900px) rotateX(${(-y * 3).toFixed(2)}deg) rotateY(${(x * 3).toFixed(2)}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
