// Edulab Corp — третий вариант сайта: шапка, меню, появление блоков и все живые фрагменты интерфейса.
// ?shot в адресе — статичный режим для скриншотов. При prefers-reduced-motion всё сразу в финальном виде.

const html = document.documentElement;
const still = !html.classList.contains('js');
const reducedMQ = matchMedia('(prefers-reduced-motion: reduce)');
const calm = () => still || reducedMQ.matches;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ------------------------------------------------ адреса регистрации и входа: подставить здесь, когда появятся */
const LINKS = { signup: '#signup', login: '#login' };
$$('a[data-link]').forEach(a => { a.href = LINKS[a.dataset.link] || a.getAttribute('href'); });
// номер никуда не отправляется: форма просто ведёт на регистрацию
$$('[data-signup-form]').forEach(form => form.addEventListener('submit', e => { e.preventDefault(); location.href = LINKS.signup; }));

/* ------------------------------------------------ шапка */
const header = $('[data-header]');
const toggle = $('.header__toggle', header);
const setScrolled = () => header.classList.toggle('is-scrolled', scrollY > 24);
setScrolled();
addEventListener('scroll', setScrolled, { passive: true });
const closeMenu = () => { header.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); };
toggle.addEventListener('click', () => {
  const open = header.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
});
$$('.header__nav a', header).forEach(a => a.addEventListener('click', closeMenu));
addEventListener('keydown', e => { if (e.key === 'Escape' && header.classList.contains('is-open')) { closeMenu(); toggle.focus(); } });
matchMedia('(min-width: 1280px)').addEventListener('change', e => { if (e.matches) closeMenu(); });

// текущий раздел подсвечивается в меню
const navLinks = $$('.header__nav a[href^="#"]');
const sections = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    navLinks.forEach(a => a.setAttribute('aria-current', String(a.getAttribute('href') === `#${en.target.id}`)));
  }), { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));
}

/* ------------------------------------------------ появление блоков при прокрутке */
const reveals = $$('[data-reveal]');
if (still || !('IntersectionObserver' in window)) reveals.forEach(el => el.classList.add('is-in'));
else {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('is-in');
    io.unobserve(en.target);
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  reveals.forEach(el => io.observe(el));
}
// полоса прогресса в карточке первого экрана растёт после появления экрана
// (у первого экрана ниже на странице — когда его экран появится при прокрутке, через data-reveal)
setTimeout(() => $$('#top [data-bar]').forEach(b => b.classList.add('is-in')), still ? 0 : 700);

/* ------------------------------------------------ счётчики */
function countTo(el, target, dur = 1300) {
  if (calm()) { el.textContent = target; return; }
  const t0 = performance.now();
  const tick = now => {
    const k = Math.min((now - t0) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
const counters = $$('[data-count]').filter(el => !el.closest('[data-mini]'));
if (!calm() && 'IntersectionObserver' in window) {
  const cio = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    cio.unobserve(el);
    setTimeout(() => countTo(el, Number(el.dataset.count)), el.closest('.hero') ? 600 : 150);
  }), { threshold: 0.6 });
  counters.forEach(el => { el.textContent = '0'; cio.observe(el); });
}

/* ------------------------------------------------ петля: крутится, только пока элемент на экране */
function loop(el, cycle, { stillState, threshold = 0.3 } = {}) {
  if (!el) return;
  if (calm() || !('IntersectionObserver' in window)) { stillState?.(); return; }
  let visible = false, running = false;
  const api = { alive: () => visible, wait: ms => sleep(ms).then(() => visible) };
  const run = async () => {
    if (running) return;
    running = true;
    try { while (visible) await cycle(api); } finally { running = false; }
  };
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) run(); }, { threshold }).observe(el);
}
async function typeText(el, text, api, speed = 42) {
  el.textContent = '';
  el.classList.add('is-typing');
  for (const ch of text) {
    if (!api.alive()) break;
    el.textContent += ch;
    await sleep(speed);
  }
  el.textContent = text;
  el.classList.remove('is-typing');
}
// FLIP: новая строка въезжает сверху, остальные плавно сдвигаются, последняя уходит
async function pushTop(list, fresh, api, keep) {
  const items = [...list.children];
  const last = items.length >= keep ? items[items.length - 1] : null;
  if (last) { last.classList.add('is-leave'); if (!(await api.wait(320))) return; }
  const stay = items.filter(i => i !== last);
  const before = stay.map(i => i.getBoundingClientRect().top);
  last?.remove();
  fresh.classList.add('is-enter');
  list.prepend(fresh);
  stay.forEach((i, k) => { i.style.transition = 'none'; i.style.transform = `translateY(${before[k] - i.getBoundingClientRect().top}px)`; });
  fresh.getBoundingClientRect();
  requestAnimationFrame(() => {
    stay.forEach(i => { i.style.transition = ''; i.style.transform = ''; });
    fresh.classList.remove('is-enter');
  });
}

/* ------------------------------------------------ первый экран: экран продукта выпрямляется при прокрутке */
// у каждого первого экрана свой отсчёт: экран прямой, когда верх его секции ушёл на полэкрана вверх
const shots = $$('[data-tilt]');
if (shots.length && !calm()) {
  let raf = 0;
  const update = () => {
    raf = 0;
    const max = innerWidth < 640 ? 7 : 13;
    shots.forEach(shot => {
      const top = shot.closest('.hero').getBoundingClientRect().top;
      const p = Math.min(Math.max(-top / (innerHeight * 0.5), 0), 1);
      shot.style.setProperty('--tilt', `${((1 - p) * max).toFixed(2)}deg`);
      shot.style.setProperty('--lift', (0.95 + 0.05 * p).toFixed(3));
    });
  };
  update();
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
  addEventListener('resize', update);
}

/* ------------------------------------------------ первый экран: уведомления */
$$('[data-notes]').forEach(notes => {
  const times = $$('time', notes).map(t => t.textContent);
  const more = $('[data-notes-more]', notes.closest('.hero'));
  const pool = [...more.content.children, ...[...notes.children].map(n => n.cloneNode(true))];
  let n = 0;
  loop(notes, async api => {
    if (!(await api.wait(2600))) return;
    const fresh = pool[n++ % pool.length].cloneNode(true);
    await pushTop(notes, fresh, api, 3);
    $$('time', notes).forEach((t, i) => { if (times[i]) t.textContent = times[i]; });
  }, { threshold: 0.1 });
});

/* ------------------------------------------------ личная статистика: график */
const chart = $('[data-chart]');
if (chart) {
  const vals = chart.dataset.values.split(',').map(Number);
  const days = chart.dataset.days.split(',');
  const W = 320, H = 120, top = 12, bottom = 8, max = 60;
  const pts = vals.map((v, i) => [8 + i * ((W - 16) / (vals.length - 1)), H - bottom - (v / max) * (H - top - bottom)]);
  let d = `M${pts[0][0]} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2, t = 0.18;
    d += ` C${(p1[0] + (p2[0] - p0[0]) * t).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) * t).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) * t).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) * t).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  const grid = [0, 20, 40, 60].map(g => { const y = H - bottom - (g / max) * (H - top - bottom); return `<line class="chart__grid" x1="0" x2="${W}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}"/>`; }).join('');
  $('[data-chart-svg]', chart).innerHTML =
    `<defs><linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f8bff" stop-opacity=".28"/><stop offset="1" stop-color="#2f8bff" stop-opacity="0"/></linearGradient></defs>${grid}` +
    `<path class="chart__area" d="${d} L${pts[pts.length - 1][0]} ${H} L${pts[0][0]} ${H} Z"/><path class="chart__line" d="${d}" pathLength="1"/>`;
  $('[data-chart-x]', chart).innerHTML = days.map(x => `<span>${x}</span>`).join('');
  const plot = $('.chart__plot', chart);
  const dot = document.createElement('span');
  dot.className = 'chart__dot';
  plot.append(dot);
  const tip = $('[data-chart-tip]', chart);
  const show = i => {
    const [x, y] = pts[i];
    for (const el of [dot, tip]) { el.style.left = `${(x / W) * 100}%`; el.style.top = `${(y / H) * 100}%`; }
    tip.textContent = `${days[i]} · ${vals[i]} ${chart.dataset.unit || 'мин'}`;
  };
  const peak = vals.indexOf(Math.max(...vals));
  show(peak);
  if (calm()) chart.classList.add('is-drawn');
  else {
    new IntersectionObserver(([en], obs) => { if (en.isIntersecting) { chart.classList.add('is-drawn'); obs.disconnect(); } }, { threshold: 0.4 }).observe(chart);
    const order = [4, 2, 1, 3, 0, 5, 6];
    let k = 0;
    loop(chart, async api => { if (!(await api.wait(1700))) return; show(order[++k % order.length]); });
  }
}

/* ------------------------------------------------ курсы новичкам: лента новых сотрудников */
const feed = $('[data-feed]');
if (feed) {
  const pool = [...$('[data-feed-more]').content.children, ...[...feed.children].map(n => n.cloneNode(true))];
  let n = 0;
  loop(feed, async api => {
    if (!(await api.wait(2400))) return;
    await pushTop(feed, pool[n++ % pool.length].cloneNode(true), api, 2);
  });
}

/* ------------------------------------------------ гибкое назначение: форма заполняется сама */
const assign = $('[data-assign]');
if (assign) {
  const seg = $('[data-seg]', assign);
  const opts = $$('em', seg);
  const thumb = $('.seg__thumb', seg);
  const field = $('[data-type]', assign);
  const sw = $('[data-switch]', assign);
  const btn = $('[data-assign-btn]', assign);
  const toast = $('[data-toast]', assign);
  let segIndex = 1;
  const setSeg = i => {
    segIndex = i;
    opts.forEach((o, k) => o.classList.toggle('is-on', k === i));
    thumb.style.left = `${opts[i].offsetLeft}px`;
    thumb.style.width = `${opts[i].offsetWidth}px`;
  };
  const finished = () => { setSeg(1); field.textContent = field.dataset.type; sw.classList.add('is-on'); toast.classList.remove('is-show'); };
  finished();
  addEventListener('resize', () => setSeg(segIndex));
  document.fonts?.ready.then(() => setSeg(segIndex));
  loop(assign, async api => {
    setSeg(0); field.textContent = ''; sw.classList.remove('is-on'); toast.classList.remove('is-show');
    if (!(await api.wait(900))) return finished();
    setSeg(1);
    if (!(await api.wait(600))) return finished();
    await typeText(field, field.dataset.type, api);
    if (!(await api.wait(350))) return finished();
    sw.classList.add('is-on');
    if (!(await api.wait(700))) return finished();
    btn.classList.add('is-press');
    await sleep(180);
    btn.classList.remove('is-press');
    toast.classList.add('is-show');
    if (!(await api.wait(2200))) return finished();
    toast.classList.remove('is-show');
    await api.wait(700);
  }, { stillState: finished });
}

/* ------------------------------------------------ запуск: линия прогресса и мини-интерфейсы шагов */
const steps = $('[data-steps]');
if (steps) {
  const fill = $('[data-steps-fill]', steps);
  const items = $$('.step', steps);
  const setP = p => {
    fill.style.setProperty('--p', `${(p * 100).toFixed(1)}%`);
    items.forEach((s, i) => s.classList.toggle('is-reached', p >= i / (items.length - 1) - 0.02));
  };
  if (calm()) setP(1);
  else {
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = steps.getBoundingClientRect();
      // 0 — блок только показался внизу экрана, 1 — его верх поднялся до трети экрана
      setP(Math.min(Math.max((innerHeight * 0.85 - r.top) / (innerHeight * 0.5), 0), 1));
    };
    update();
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
    addEventListener('resize', update);
  }
}

// шаг 1: код из SMS вводится по цифре
const sms = $('[data-mini="sms"]');
if (sms) {
  const digits = $$('.otp i', sms);
  const ok = $('.mini__ok', sms);
  const done = () => { digits.forEach(d => { d.textContent = d.dataset.d; d.classList.add('is-filled'); }); ok.style.opacity = '1'; };
  loop(sms, async api => {
    digits.forEach(d => { d.textContent = ''; d.classList.remove('is-filled'); });
    ok.style.opacity = '0';
    if (!(await api.wait(700))) return done();
    for (const d of digits) {
      d.textContent = d.dataset.d;
      d.classList.add('is-filled', 'is-pop');
      setTimeout(() => d.classList.remove('is-pop'), 180);
      if (!(await api.wait(280))) return done();
    }
    ok.style.opacity = '1';
    await api.wait(2400);
  }, { stillState: done });
}

// шаг 2: форма рабочего пространства заполняется и нажимается «Создать»
const wsForm = $('[data-mini="form"]');
if (wsForm) {
  const fields = $$('[data-type]', wsForm);
  const btn = $('.mini__btn', wsForm);
  const done = () => fields.forEach(f => { f.textContent = f.dataset.type; });
  loop(wsForm, async api => {
    fields.forEach(f => { f.textContent = ''; });
    if (!(await api.wait(600))) return done();
    for (const f of fields) {
      await typeText(f, f.dataset.type, api, 45);
      if (!(await api.wait(200))) return done();
    }
    btn.classList.add('is-press');
    await sleep(180);
    btn.classList.remove('is-press');
    await api.wait(2400);
  }, { stillState: done });
}

// шаг 3: в команде по очереди появляются люди и отдел
const team = $('[data-mini="team"]');
if (team) {
  const people = $$('.mini__person', team);
  loop(team, async api => {
    people.forEach(p => p.classList.add('is-hidden'));
    if (!(await api.wait(600))) return people.forEach(p => p.classList.remove('is-hidden'));
    for (const p of people) {
      p.classList.remove('is-hidden');
      if (!(await api.wait(480))) return people.forEach(q => q.classList.remove('is-hidden'));
    }
    await api.wait(2600);
  });
}

// шаг 4: прогресс по курсу растёт
const learn = $('[data-mini="learn"]');
if (learn) {
  const bar = $('[data-bar]', learn);
  const num = $('[data-count]', learn);
  const target = Number(num.dataset.count);
  loop(learn, async api => {
    bar.style.transition = 'none';
    bar.style.width = '0%';
    num.textContent = '0';
    bar.getBoundingClientRect();
    if (!(await api.wait(600))) { bar.style.width = ''; num.textContent = target; return; }
    bar.style.transition = 'width 1.5s cubic-bezier(.22,1,.36,1)';
    bar.style.width = bar.style.getPropertyValue('--w') || getComputedStyle(bar).getPropertyValue('--w');
    countTo(num, target, 1500);
    await api.wait(3600);
  });
}

/* ------------------------------------------------ тарифы: цена за сотрудника или пакет */
const priceSwitch = $('[data-price-switch]');
if (priceSwitch) {
  const btns = $$('button', priceSwitch);
  const thumb = $('.price-switch__thumb', priceSwitch);
  const targets = $$('#pricing [data-per]');
  const place = () => {
    const on = btns.find(b => b.getAttribute('aria-checked') === 'true');
    thumb.style.left = `${on.offsetLeft}px`;
    thumb.style.width = `${on.offsetWidth}px`;
  };
  const setMode = mode => {
    btns.forEach(b => b.setAttribute('aria-checked', String(b.dataset.mode === mode)));
    place();
    targets.forEach((el, i) => {
      const text = el.dataset[mode];
      if (el.textContent === text) return;
      if (calm() || !el.animate) { el.textContent = text; return; }
      const out = el.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-40%)', opacity: 0 }], { duration: 170, delay: i % 3 * 30, easing: 'ease-in', fill: 'forwards' });
      out.finished.then(() => {
        el.textContent = text;
        out.cancel();
        el.animate([{ transform: 'translateY(40%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' });
      });
    });
  };
  btns.forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
  priceSwitch.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    const next = btns.find(b => b.getAttribute('aria-checked') !== 'true');
    setMode(next.dataset.mode);
    next.focus();
  });
  place();
  addEventListener('resize', place);
  document.fonts?.ready.then(place);
}

/* ------------------------------------------------ вопросы: плавное раскрытие */
$$('.qa').forEach(item => {
  const summary = $('summary', item);
  const body = $('.qa__a', item);
  summary.addEventListener('click', e => {
    if (calm() || !body.animate) return;
    e.preventDefault();
    if (item.open) {
      item.classList.add('is-closing');
      const anim = body.animate([{ height: `${body.offsetHeight}px`, opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 260, easing: 'ease-in' });
      anim.onfinish = () => { item.open = false; item.classList.remove('is-closing'); };
    } else {
      item.open = true;
      body.animate([{ height: '0px', opacity: 0 }, { height: `${body.offsetHeight}px`, opacity: 1 }], { duration: 360, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
  });
});

/* ------------------------------------------------ схема: без анимаций импульсы стоят */
if (calm()) $$('.hub__svg').forEach(svg => svg.pauseAnimations?.());

/* ------------------------------------------------ блог: рубрики */
const chips = $$('[data-filter]');
const posts = $$('[data-posts] .post');
const postsEmpty = $('[data-posts-empty]');
chips.forEach(chip => chip.addEventListener('click', () => {
  const filter = chip.dataset.filter;
  chips.forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
  let k = 0;
  posts.forEach(card => {
    const show = filter === 'all' || card.dataset.cat === filter;
    card.classList.toggle('is-hidden', !show);
    card.classList.remove('is-entering');
    card.classList.add('is-in');   // карточка могла ещё не появиться при прокрутке
    if (show && !calm()) {
      void card.offsetWidth;
      card.style.setProperty('--k', `${(k++) * 0.07}s`);
      card.classList.add('is-entering');
    }
  });
  if (postsEmpty) postsEmpty.hidden = posts.some(c => !c.classList.contains('is-hidden'));
}));

/* ------------------------------------------------ статья: полоска прогресса чтения */
const readBar = $('[data-read-progress]');
const prose = $('.prose');
if (readBar && prose) {
  let raf = 0;
  const update = () => {
    raf = 0;
    const r = prose.getBoundingClientRect();
    const total = Math.max(1, r.height - innerHeight * 0.5);
    readBar.style.transform = `scaleX(${Math.min(1, Math.max(0, (innerHeight * 0.3 - r.top) / total))})`;
  };
  update();
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
  addEventListener('resize', update);
}

/* ------------------------------------------------ переключатель языков: кнопка с глобусом и выпадающий список */
$$('[data-langdd]').forEach(dd => {
  const btn = $('.langdd__btn', dd);
  const list = $('.langdd__list', dd);
  const set = open => {
    if (open) {   // список не должен уходить за левый край экрана (подвал на узком экране)
      dd.classList.remove('langdd--start');
      if (list.getBoundingClientRect().left < 8) dd.classList.add('langdd--start');
    }
    dd.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  };
  btn.addEventListener('click', () => set(!dd.classList.contains('is-open')));
  document.addEventListener('click', e => { if (!dd.contains(e.target)) set(false); });
  dd.addEventListener('focusout', e => { if (!dd.contains(e.relatedTarget)) set(false); });
  dd.addEventListener('keydown', e => { if (e.key === 'Escape' && dd.classList.contains('is-open')) { set(false); btn.focus(); } });
});
