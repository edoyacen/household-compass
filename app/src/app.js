// One job: parse the URL, render a page and keep the year tabs and planner input live.
import { page } from './views.js';

const app = document.getElementById('app');
function currentState() {
  const raw = (location.hash || '#/overview').replace(/^#\/?/, '');
  const [key, query] = raw.split('?');
  const params = new URLSearchParams(query || '');
  return { key: key || 'overview', year: params.get('year') === '2024' ? 2024 : 2025, income: Number(params.get('income')) || 4500 };
}

function render() {
  const state = currentState();
  app.innerHTML = `<div class="wrap">${page(state.key, state.year, state.income)}</div>`;
  app.querySelectorAll('[data-year]').forEach((button) => {
    button.addEventListener('click', () => {
      location.hash = `/${state.key}?year=${button.dataset.year}&income=${state.income}`;
      location.reload();
    });
  });
  const field = document.getElementById('income');
  if (field) {
    field.addEventListener('input', () => {
      const amount = Number(field.value) || 0;
      location.hash = `/${state.key}?year=${state.year}&income=${amount}`;
      location.reload();
      document.getElementById('income').focus();
    });
  }
}

addEventListener('hashchange', render);
render();
