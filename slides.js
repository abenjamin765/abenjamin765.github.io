// Slideshow paging. Scroll-snap already handles wheel, swipe and Space; this adds arrows, Home/End, Esc, the counter and #hash.
const slides = [...document.querySelectorAll('.slide')];
const count = document.querySelector('.deck-count');
const bar = document.querySelector('.deck-progress');
const exit = document.querySelector('.deck-exit');
const [prev, next] = document.querySelectorAll('[data-go]');
const linked = document.getElementById(location.hash.slice(1));
let current = 0;
let target = null; // slide a key or button is scrolling to; passing slides don't count until we get there

const show = (i) => {
  current = i;
  count.textContent = `${i + 1} / ${slides.length}`;
  bar.style.transform = `scaleX(${(i + 1) / slides.length})`;
  prev.disabled = i === 0;
  next.disabled = i === slides.length - 1;
  document.body.classList.toggle('on-dark', slides[i].classList.contains('slide--dark'));
};

// Count from the destination immediately, so a second key press mid-scroll steps from where we're going.
const go = (i) => {
  i = Math.max(0, Math.min(slides.length - 1, i));
  if (i === current) return;
  target = i;
  show(i);
  slides[i].scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
};

// The slide crossing the middle of the viewport is the current one; works for slides taller than the screen too.
const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
  const i = slides.indexOf(e.target);
  if (!e.isIntersecting || (target !== null && i !== target)) return;
  target = null;
  show(i);
  history.replaceState(null, '', `#${e.target.id}`);
}), { rootMargin: '-50% 0px -50% 0px' });
slides.forEach((s) => seen.observe(s));

// Entry choreography: start once a slide fills the middle band of the screen (so it plays where you can see it),
// reset once it has left entirely (so it replays next visit, out of sight).
const arrive = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('is-in')), { rootMargin: '-30% 0px -30% 0px' });
const leave = new IntersectionObserver((entries) => entries.forEach((e) => !e.isIntersecting && e.target.classList.remove('is-in')), { rootMargin: '-2px 0px' }); // a neighbour touching the edge counts as gone
slides.forEach((s) => { arrive.observe(s); leave.observe(s); });

// Wide demos keep their wide design on the 16:9 stage; on the portrait phone stage they use their compact design.
const stacked = matchMedia('(orientation: portrait) and (max-width: 700px)');
const fitDemos = () => document.querySelectorAll('[data-wide]').forEach((d) => d.toggleAttribute('data-ss-wide', !stacked.matches));
stacked.addEventListener('change', fitDemos);
fitDemos();
['wheel', 'touchstart'].forEach((t) => addEventListener(t, () => (target = null), { passive: true }));
show(0);

// Animated demos mount after the browser's own #hash jump and push slides down. Once fonts and load are done, re-land on the
// linked slide each time main's height changes; stop after it has held still ~400ms (or 3s in all).
if (linked) {
  const main = document.querySelector('main');
  const land = () => {
    let quiet;
    const stop = () => { ro.disconnect(); clearTimeout(quiet); clearTimeout(cap); };
    const ro = new ResizeObserver(() => { linked.scrollIntoView(); clearTimeout(quiet); quiet = setTimeout(stop, 400); });
    const cap = setTimeout(stop, 3000);
    ['wheel', 'touchstart', 'keydown'].forEach((t) => addEventListener(t, stop, { once: true, passive: true }));
    ro.observe(main);
    linked.scrollIntoView();
    quiet = setTimeout(stop, 400);
  };
  const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise((r) => addEventListener('load', r, { once: true }));
  Promise.all([document.fonts.ready, loaded]).then(land);
}

addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'f' && fsButton && !e.target.closest('input, textarea')) return toggleFullscreen();
  if (e.key === 'Escape') return document.fullscreenElement ? undefined : (location.href = exit.href);
  if (e.key === ' ' && e.target.closest('a, button')) return;
  const step = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, ' ': e.shiftKey ? -1 : 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 }[e.key];
  const to = { Home: 0, End: slides.length - 1 }[e.key] ?? (step && current + step);
  if (to === undefined) return;
  e.preventDefault();
  go(to);
});

prev.addEventListener('click', () => go(current - 1));
next.addEventListener('click', () => go(current + 1));

// Full screen, where the browser allows it (not iPhone Safari). F toggles it too.
const fsButton = document.fullscreenEnabled ? document.querySelector('.deck-fs') : null;
function toggleFullscreen() {
  return document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
}
if (fsButton) {
  fsButton.hidden = false;
  fsButton.addEventListener('click', toggleFullscreen);
  // The viewport changes size: keep the same slide in view and report the state.
  document.addEventListener('fullscreenchange', () => {
    fsButton.setAttribute('aria-pressed', String(!!document.fullscreenElement));
    requestAnimationFrame(() => slides[current].scrollIntoView());
  });
}

// Unit charts: one dot per unit on a canvas (see .units in slides.css). The first data-highlight units are lit from
// the start; each time the slide arrives the rest light up in waves from the top, with some jitter so it reads as a
// spread rather than a wipe. Under reduced motion it shows the end state.
document.querySelectorAll('.units').forEach((box) => {
  const slide = box.closest('.slide'), cv = box.querySelector('canvas'), ctx = cv.getContext('2d');
  const total = +box.dataset.total, lit = +(box.dataset.highlight || 0);
  const WAIT = 750, SPREAD = 1800, FADE = 260;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let cols, rows, t0 = null, raf = 0, turn = [];
  const read = (name, fallback) => getComputedStyle(box).getPropertyValue(name).trim() || fallback;
  const draw = (now) => {
    const w = box.clientWidth, h = box.clientHeight, dpr = devicePixelRatio || 1;
    cols = +read('--cols', 50); rows = +read('--rows', Math.ceil(total / cols));
    if (turn.length !== total) turn = Array.from({ length: total }, (_, i) => (i < lit ? -1 : (Math.floor(i / cols) / rows) * 0.7 + Math.random() * 0.3));
    if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
    const c = w / cols, r = c * 0.34, el = t0 === null ? -1 : now - t0 - WAIT;
    const off = read('--unit-off', '#e4e4e7'), on = read('--unit-on', '#ea7a3c'), hi = read('--unit-hi', '#9a3412');
    let busy = false;
    turn.forEach((at, i) => {
      const k = at < 0 ? 1 : el < 0 ? 0 : Math.min(1, Math.max(0, (el - at * SPREAD) / FADE));
      if (at >= 0 && t0 !== null && k < 1) busy = true;
      const x = (i % cols + 0.5) * c, y = (Math.floor(i / cols) + 0.5) * c;
      const dot = (fill, alpha) => { ctx.globalAlpha = alpha; ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };
      if (at < 0) dot(hi, 1);
      else { if (k < 1) dot(off, 1); if (k > 0) dot(on, k); }
    });
    ctx.globalAlpha = 1;
    if (busy) raf = requestAnimationFrame(draw);
  };
  const play = () => { cancelAnimationFrame(raf); t0 = performance.now() - (still.matches ? 1e6 : 0); raf = requestAnimationFrame(draw); };
  const reset = () => { cancelAnimationFrame(raf); t0 = null; draw(0); };
  new MutationObserver(() => (slide.classList.contains('is-in') ? play() : reset())).observe(slide, { attributes: true, attributeFilter: ['class'] });
  new ResizeObserver(() => { cancelAnimationFrame(raf); draw(performance.now()); }).observe(box);
});
