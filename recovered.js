// Step through the two captured states of Orbit's invitation flow.
const controls = document.querySelector(".orbit-steps");
const frames = document.querySelector(".orbit-frames");
if (controls && frames) {
  const buttons = [...controls.querySelectorAll("button")];
  function select(index) {
    buttons.forEach((button, i) => {
      button.setAttribute("aria-pressed", String(index === i));
    });
    frames.dataset.step = index;
  }
  buttons.forEach((button, i) => button.onclick = () => select(i));
  select(0);
  controls.hidden = false;
}

// SnapBot: the film plays both branches in turn. The buttons jump to a branch and follow along as it plays.
// With reduced motion the film stays still, and the buttons show each branch's finished frame.
const branches = document.querySelector(".branches");
const film = document.querySelector(".snap-film video");
if (branches && film) {
  const note = document.querySelector(".branch-note");
  const captions = [
    note.textContent,
    "When Sam replied “Banana,” the bot showed the format of an email address so Sam could try again."
  ];
  // Seconds in the film: where each branch starts, where its finished frame is, and when it ends.
  const parts = [{ start: 6.9, still: 11.6, end: 10.6 }, { start: 10.6, still: 16, end: Infinity }];
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const buttons = [...branches.querySelectorAll("button")];
  let current = -1;
  function mark(index) {
    if (index === current) return;
    current = index;
    buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
    if (index >= 0) note.textContent = captions[index];
  }
  buttons.forEach((button, i) => button.addEventListener("click", () => {
    mark(i);
    film.currentTime = still.matches ? parts[i].still : parts[i].start;
    if (!still.matches) film.play().catch(() => {});
  }));
  film.addEventListener("timeupdate", () => {
    if (still.matches) return;
    const t = film.currentTime;
    const i = parts.findIndex((p) => t >= p.start && t < p.end);
    if (i >= 0) mark(i);
  });
  mark(still.matches ? 1 : 0);
  branches.hidden = false;
  // Play only while on screen, and never with reduced motion (the poster is the finished conversation).
  new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (still.matches || !e.isIntersecting) film.pause();
      else film.play().catch(() => {});
    }
  }, { threshold: 0.4 }).observe(film);
  still.addEventListener("change", () => { if (still.matches) film.pause(); });
}
