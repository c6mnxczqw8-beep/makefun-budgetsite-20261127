// The three views of the Household Budget Planner: the planner
// itself (a working form — main.js wires its inputs), a worked
// example month, and a short guide to the needs/wants/savings
// method the planner is built around.

import { sampleIncome, categories, defaultGoalRate } from './data.js';
import { rankBars, shareDonut, yen } from './charts.js';

const NEED = '#2e7d4f';
const WANT = '#d9903f';
const SAVE = '#2b4acb';

export function planner() {
  const rows = categories.map((c) => `
    <div class="cat" data-id="${c.id}">
      <label>${c.name}<span class="hint">${c.hint}</span></label>
      <input type="number" min="0" step="500" value="${c.amount}" data-cat="${c.id}" inputmode="numeric">
      <div class="bar"><div class="fill" data-bar="${c.id}"></div></div>
      <div class="share" data-share="${c.id}"></div>
    </div>`).join('');
  return `
  <h1>Household Budget Planner</h1>
  <p class="lede">Type in your own month. The totals, the savings rate and the
  bars update as you type — nothing is sent anywhere; the arithmetic happens
  on this page. The starting figures are a sample one-person budget for Tokyo
  (take-home pay ${yen(sampleIncome)}), ready to be replaced with yours.</p>
  <div class="income-row">
    <label>Monthly take-home income
      <input type="number" id="income" min="0" step="1000" value="${sampleIncome}" inputmode="numeric">
    </label>
    <label>Savings goal
      <span class="goal-wrap"><input type="range" id="goal" min="0" max="50" step="1" value="${defaultGoalRate}">
      <strong id="goal-val">${defaultGoalRate}%</strong></span>
    </label>
  </div>
  <div id="cats">${rows}</div>
  <section class="summary" id="summary"></section>`;
}

export function summaryHTML(state) {
  const spent = state.amounts.reduce((a, b) => a + b, 0);
  const saved = state.income - spent;
  const rate = state.income > 0 ? (saved / state.income) * 100 : 0;
  const goalAmt = (state.income * state.goalRate) / 100;
  const gap = saved - goalAmt;
  const verdict = state.income <= 0
    ? 'Add your income to see the picture.'
    : saved < 0
      ? 'Over budget: spending passes income. The biggest bar above is the first place to look.'
      : rate >= 20
        ? 'On track: a savings rate at or above 20% builds a cushion fast.'
        : rate >= 10
          ? 'Steady: saving something every month beats a perfect plan kept never.'
          : 'Tight: under 10% saved. One category trimmed a little frees more than it feels.';
  const food = state.amounts[categories.findIndex((c) => c.id === 'food')] ?? 0;
  return `
  <div class="sum-cards">
    <div class="sum"><span>Total spending</span><strong>${yen(spent)}</strong></div>
    <div class="sum"><span>Left to save</span><strong>${yen(saved)}</strong></div>
    <div class="sum"><span>Savings rate</span><strong>${rate.toFixed(1)}%</strong></div>
    <div class="sum"><span>Saved in a year</span><strong>${yen(saved * 12)}</strong></div>
  </div>
  <p class="verdict">${verdict}</p>
  <p>Your goal is ${state.goalRate}% of income (${yen(goalAmt)}). You are
  ${gap >= 0 ? `<strong>${yen(gap)} above</strong> it` : `<strong>${yen(-gap)} short</strong> of it`}.
  At the current food budget you have about <strong>${yen(food / 30)} per day</strong> for groceries.</p>`;
}

export function example() {
  const total = categories.reduce((a, c) => a + c.amount, 0);
  const saved = sampleIncome - total;
  const rows = categories.map((c) => `
    <tr><td>${c.name}</td><td>${yen(c.amount)}</td><td>${(c.amount / sampleIncome * 100).toFixed(1)}%</td>
    <td>${c.kind === 'need' ? 'Need' : 'Want'}</td></tr>`).join('');
  return `
  <h1>A Worked Example Month</h1>
  <p class="lede">The sample household the planner starts with: one person in
  Tokyo, take-home pay ${yen(sampleIncome)} a month. It is an illustration to
  edit, not a recommendation — rents and appetites differ.</p>
  ${rankBars(categories.map((c) => ({ label: c.name, value: c.amount, color: c.kind === 'need' ? NEED : WANT })))}
  <table><thead><tr><th>Category</th><th>Amount</th><th>Of income</th><th>Kind</th></tr></thead>
  <tbody>${rows}</tbody>
  <tfoot><tr><th>Total spending</th><th>${yen(total)}</th><th>${(total / sampleIncome * 100).toFixed(1)}%</th><th></th></tr>
  <tr><th>Left to save</th><th>${yen(saved)}</th><th>${(saved / sampleIncome * 100).toFixed(1)}%</th><th>Saving</th></tr></tfoot></table>
  <p>Rent at ${yen(68000)} is just under 30% of take-home pay — the share
  landlords and agents in Tokyo usually work to. Food at ${yen(38000)} leaves
  roughly ${yen(38000 / 30)} a day, which covers supermarket cooking with a
  meal out now and then charged to leisure instead.</p>`;
}

export function guide() {
  const needs = categories.filter((c) => c.kind === 'need').reduce((a, c) => a + c.amount, 0);
  const wants = categories.filter((c) => c.kind === 'want').reduce((a, c) => a + c.amount, 0);
  const saved = sampleIncome - needs - wants;
  const pct = (n) => (n / sampleIncome) * 100;
  const parts = [
    { label: 'Needs', share: pct(needs), color: NEED },
    { label: 'Wants', share: pct(wants), color: WANT },
    { label: 'Savings', share: pct(saved), color: SAVE },
  ];
  return `
  <h1>The Needs / Wants / Savings Method</h1>
  <p class="lede">A common way to sanity-check a budget is to sort spending
  into three buckets and compare the shares with a 50 / 30 / 20 yardstick:
  about half of take-home pay on needs, a third at most on wants, and a fifth
  or more to savings.</p>
  <div class="split">
    <div>${shareDonut(parts)}</div>
    <table><thead><tr><th>Bucket</th><th>Sample</th><th>Share</th><th>Yardstick</th></tr></thead>
    <tbody>
      <tr><td>Needs</td><td>${yen(needs)}</td><td>${pct(needs).toFixed(1)}%</td><td>~50%</td></tr>
      <tr><td>Wants</td><td>${yen(wants)}</td><td>${pct(wants).toFixed(1)}%</td><td>~30%</td></tr>
      <tr><td>Savings</td><td>${yen(saved)}</td><td>${pct(saved).toFixed(1)}%</td><td>~20%</td></tr>
    </tbody></table>
  </div>
  <h2>How to use it</h2>
  <p><strong>Needs</strong> are the bills that arrive whether the month was
  fun or not: rent, utilities, transport, phone, and basic food.
  <strong>Wants</strong> make the month worth living — eating out,
  subscriptions, hobbies — and are the honest place to trim, a little at a
  time. <strong>Savings</strong> are what is left; the planner's goal slider
  exists so "left" becomes a target rather than an accident.</p>
  <p>The sample runs needs-heavy (${pct(needs).toFixed(1)}% against a 50%
  yardstick) because Tokyo rent is what it is, and still saves
  ${pct(saved).toFixed(1)}% by keeping wants at ${pct(wants).toFixed(1)}%.
  Your split will differ; the method's job is only to show you the shape of
  your month at a glance. <a href="#/">Open the planner</a> and type your
  own month in.</p>`;
}

export function missing() {
  return `<h1>Not found</h1><p>That page is not part of this site.
  <a href="#/">Back to the planner</a>.</p>`;
}
