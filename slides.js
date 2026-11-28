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
  slides[i].classList.add('is-in'); // entry choreography plays once per slide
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
['wheel', 'touchstart'].forEach((t) => addEventListener(t, () => (target = null), { passive: true }));
show(0);

// Animated demos mount after the browser's own #hash jump and push slides down; land on the linked slide again once they settle.
// ponytail: fixed 300ms wait; reserve stage heights in CSS if a slow demo still shifts the page after it.
if (linked) addEventListener('load', () => setTimeout(() => linked.scrollIntoView(), 300));

addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'Escape') return (location.href = exit.href);
  if (e.key === ' ' && e.target.closest('a, button')) return;
  const step = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, ' ': e.shiftKey ? -1 : 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 }[e.key];
  const to = { Home: 0, End: slides.length - 1 }[e.key] ?? (step && current + step);
  if (to === undefined) return;
  e.preventDefault();
  go(to);
});

prev.addEventListener('click', () => go(current - 1));
next.addEventListener('click', () => go(current + 1));
