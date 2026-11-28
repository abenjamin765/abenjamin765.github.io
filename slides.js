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

// Animated demos mount after the browser's own #hash jump and push slides down; land on the linked slide again once they settle.
// ponytail: fixed 300ms wait; reserve stage heights in CSS if a slow demo still shifts the page after it.
if (linked) addEventListener('load', () => setTimeout(() => linked.scrollIntoView(), 300));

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
