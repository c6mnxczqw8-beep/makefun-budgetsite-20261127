// Household Budget Planner: a hash-routed single-page site
// whose planner actually plans. The categories are in data.js,
// the pages in views.js; the arithmetic below runs entirely in
// the page.
//
//   #/           the planner (working form)
//   #/example    a worked example month
//   #/guide      the needs / wants / savings method
//
// window.__shotReady is false while a page renders and true once
// it is on screen, so a screenshot script knows when to capture.

import { planner, summaryHTML, example, guide, missing } from './views.js';
import { categories } from './data.js';

const app = document.getElementById('app');

const routes = {
  '/': ['Planner', planner],
  '/example': ['Example month', example],
  '/guide': ['Method guide', guide],
};

function readPlanner() {
  const income = Number(document.getElementById('income')?.value || 0);
  const goalRate = Number(document.getElementById('goal')?.value || 0);
  const amounts = categories.map((c) => {
    const el = document.querySelector(`input[data-cat="${c.id}"]`);
    return Math.max(0, Number(el?.value || 0));
  });
  return { income, goalRate, amounts };
}

function paintPlanner() {
  const host = document.getElementById('summary');
  if (!host) return;
  const state = readPlanner();
  const max = Math.max(...state.amounts, 1);
  categories.forEach((c, i) => {
    const bar = document.querySelector(`[data-bar="${c.id}"]`);
    const share = document.querySelector(`[data-share="${c.id}"]`);
    if (bar) bar.style.width = `${(state.amounts[i] / max) * 100}%`;
    if (share) {
      share.textContent = state.income > 0
        ? `${((state.amounts[i] / state.income) * 100).toFixed(1)}% of income`
        : '';
    }
  });
  const goalVal = document.getElementById('goal-val');
  if (goalVal) goalVal.textContent = `${state.goalRate}%`;
  host.innerHTML = summaryHTML(state);
}

function render() {
  window.__shotReady = false;
  const path = location.hash.replace(/^#/, '') || '/';
  const route = routes[path];
  document.title = `${route ? route[0] : 'Not found'} | Household Budget Planner`;
  app.innerHTML = route ? route[1]() : missing();
  for (const a of document.querySelectorAll('nav a')) {
    a.classList.toggle('on', a.getAttribute('href') === `#${path}`);
  }
  window.scrollTo(0, 0);
  paintPlanner();
  window.__shotReady = true;
}

app.addEventListener('input', (e) => {
  if (e.target.closest('#cats') || e.target.id === 'income' || e.target.id === 'goal') {
    paintPlanner();
  }
});

window.addEventListener('hashchange', render);
render();
