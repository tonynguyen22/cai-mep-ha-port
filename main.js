const navigation = document.querySelector('#dieu-huong');
const menuButton = document.querySelector('.menu-toggle');
const mobile = window.matchMedia('(max-width: 640px)');

function setMenu(open) {
  navigation.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.hidden = false;
document.documentElement.classList.add('js-menu');

menuButton.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
mobile.addEventListener('change', () => setMenu(false));
document.addEventListener('click', (event) => {
  if (!event.target.closest('header') || event.target.closest('nav a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});

const tripFilters = document.querySelector('#trip-filters');
const tripRows = [...document.querySelectorAll('.schedule tbody tr')];
const tripCount = document.querySelector('#trip-count');
tripFilters.hidden = false;

function filterTrips() {
  const type = tripFilters.querySelector('input:checked').value;
  let count = 0;
  for (const row of tripRows) {
    row.hidden = type !== 'all' && row.dataset.type !== type;
    if (!row.hidden) count++;
  }
  tripCount.textContent = count + ' chuyến minh họa';
}
tripFilters.addEventListener('change', filterTrips);
filterTrips();

const calculator = document.querySelector('#teu-form');
const quantities = [...calculator.querySelectorAll('input')];
const result = document.querySelector('#teu-result');
const message = document.querySelector('#calc-message');
const numberFormat = new Intl.NumberFormat('vi-VN');
calculator.hidden = false;

function updateTotal() {
  for (const field of quantities) {
    field.setAttribute('aria-invalid', String(!field.validity.valid));
  }
  if (quantities.some(field => !field.validity.valid)) {
    result.value = '—';
    message.textContent = 'Nhập số nguyên từ 0 đến 99.999 cho mỗi loại container.';
    return;
  }
  const [small, large] = quantities.map(field => field.valueAsNumber);
  const total = numberFormat.format(small + 2 * large);
  result.value = total + ' TEU';
  message.textContent = numberFormat.format(small) + ' × 1 + ' + numberFormat.format(large) + ' × 2 = ' + total + ' TEU';
}
calculator.addEventListener('input', updateTotal);
calculator.addEventListener('reset', () => requestAnimationFrame(updateTotal));
calculator.addEventListener('submit', event => event.preventDefault());
updateTotal();
