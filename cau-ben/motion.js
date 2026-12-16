const blocks = [...document.querySelectorAll('[data-motion]')];
const buttons = [...document.querySelectorAll('.replay')];
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting && !reduced.matches) {
      entry.target.classList.add('entered');
      observer.unobserve(entry.target);
    }
  }
}, { threshold: 0.04 }) : null;

function startMotion() {
  observer?.disconnect();
  for (const block of blocks) block.classList.remove('entered');
  for (const button of buttons) button.hidden = reduced.matches;
  if (reduced.matches) return;
  // Reset the previous frame before replaying the CSS entrances.
  void document.documentElement.offsetWidth;
  for (const block of blocks) {
    if (observer) observer.observe(block);
    else block.classList.add('entered');
  }
}

for (const button of buttons) button.addEventListener('click', startMotion);
reduced.addEventListener('change', startMotion);
startMotion();

const yard = document.querySelector('.yard-grid');
if (yard) {
  const status = document.querySelector('#cell-status');
  function readCell() {
    const cell = yard.querySelector('input:checked');
    status.value = cell.value + ' · ' + cell.dataset.status;
  }
  yard.addEventListener('change', readCell);
  readCell();
  status.hidden = false;
}
