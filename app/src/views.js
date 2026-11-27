// One job: render the five pages and the budget planner's live results.
import { TOTALS, categories, latest, BLS_2025, BLS_REPORT, BLS_TED } from './data.js';

const LINKS = [
  ['overview', 'Overview'], ['spending', 'Spending map'], ['trend', '2021–2025'],
  ['planner', 'Budget planner'], ['sources', 'Sources'],
];

export function menu(active) {
  return `<div class="menu">${LINKS.map(([key, label]) => `<a href="#/${key}" class="${key === active ? 'on' : ''}">${label}</a>`).join('')}</div>`;
}

function header(active) {
  return `<div class="top"><div class="logo">HOUSEHOLD <i>COMPASS</i><br><small>What a typical household spends</small></div><small>U.S. BLS Consumer Expenditure Surveys</small></div>${menu(active)}`;
}

function metricCards(year) {
  const t = latest(year);
  return `<div class="cards">
    <div class="card"><b>$${(t.spend / 12).toFixed(0).toLocaleString()}</b><span>Average spend / month</span><small>${t.year} · BLS</small></div>
    <div class="card"><b>$${t.spend.toLocaleString()}</b><span>Spend / year</span><small>${t.year} · BLS</small></div>
    <div class="card"><b>$${t.income.toLocaleString()}</b><span>Income before tax</span><small>${t.year} · BLS</small></div>
    <div class="card"><b>${Math.round((t.spend / t.income) * 100)}%</b><span>Spend-to-income</span><small>calculated from BLS values</small></div>
  </div>`;
}

function spendingRows(year) {
  const rows = categories(year);
  return `<div class="box"><h2>Where each dollar goes</h2><p class="hint">Average annual expenditure shares, ${year} · U.S. Bureau of Labor Statistics.</p>
    ${rows.map((r, i) => `<div class="row"><span>${r.name}</span><div class="bar"><div style="width:${r.share * 2.6}%"></div></div><b>${r.share}%</b><span class="money">$${r.annual.toLocaleString()}</span></div>`).join('')}
  </div>`;
}

export function page(key, year, income) {
  const head = header(key);
  if (key === 'spending') {
    return `${head}<main><div class="hero"><div><h1>One budget, <em>many</em> lines.</h1><p class="lede">Housing and transportation together take half of household spending. These shares come straight from the BLS Consumer Expenditure Survey — no guesses.</p></div><div class="meta"><b>${year}</b><br>Average consumer unit<br>U.S. Bureau of Labor Statistics</div></div>
    <div class="tabs"><button class="${year === 2024 ? 'on' : ''}" data-year="2024">2024</button><button class="${year === 2025 ? 'on' : ''}" data-year="2025">2025</button></div>
    ${metricCards(year)}<div class="cols">${spendingRows(year)}<div class="box"><h2>Reading the numbers</h2><p class="hint">Why the map looks the way it does.</p><div class="note" style="columns:1"><div>Housing is the largest single line at ${categories(year)[0].share}% of spending — ${categories(year)[0].annual.toLocaleString()} dollars a year in ${year}.</div><div>Food is ${categories(year)[2].share}%. Personal insurance and pensions are ${categories(year)[3].share}%, counted as spending by the survey even though much of it is saving for later.</div><div>BLS notes that shares may not add to 100.0 because of rounding.</div></div></div></div>
    <div class="note"><div>The five largest components accounted for 83.7 percent of spending in 2024 (BLS).</div><div>The dollar columns are mean annual amounts for all consumer units, not medians.</div></div></main><footer>Source: <a href="${BLS_2025}">BLS 2025 release</a> · <a href="${BLS_REPORT}">BLS 2024 report</a></footer>`;
  }
  if (key === 'trend') {
    const max = Math.max(...TOTALS.map((r) => r.spend));
    return `${head}<main><div class="hero"><div><h1>Five years of <em>household</em> spending.</h1><p class="lede">Average annual expenditure rose from $66,928 in 2021 to $81,905 in 2025. The bars below use the published BLS means for each year.</p></div><div class="meta"><b>2021–2025</b><br>Consumer Expenditure Surveys</div></div>
    <div class="cols"><div class="box"><h2>Average annual expenditure</h2><p class="hint">Dollars per consumer unit, BLS.</p>${TOTALS.map((r) => `<div class="row"><span>${r.year}</span><div class="bar"><div style="width:${(r.spend / max) * 100}%"></div></div><b>$${(r.spend / 1000).toFixed(1)}k</b><span class="money">+${(((r.spend / TOTALS[0].spend) - 1) * 100).toFixed(0)}%</span></div>`).join('')}</div>
    <div class="box"><h2>Income kept pace</h2><p class="hint">Income before taxes, same survey.</p>${TOTALS.map((r) => `<div class="row"><span>${r.year}</span><div class="bar"><div style="width:${(r.income / 110847) * 100}%"></div></div><b>$${(r.income / 1000).toFixed(1)}k</b><span class="money">BLS</span></div>`).join('')}</div></div>
    <div class="note"><div>Spending grew 22.4 percent from 2021 to 2025; income before tax grew 26.8 percent over the same period (calculated from the BLS means).</div><div>The 2024 annual report uses a slightly revised 2023 figure; this site uses each year as published in the table shown.</div></div></main><footer>Source: <a href="${BLS_REPORT}">BLS Consumer expenditures in 2024</a> · <a href="${BLS_2025}">BLS 2025 summary</a></footer>`;
  }
  if (key === 'planner') {
    const rows = categories(year).map((c) => {
      const amount = income * (c.share / 100);
      return `<div class="result-row"><span>${c.name}</span><b>$${amount.toFixed(0)}</b><span>${c.share}%</span></div>`;
    }).join('');
    return `${head}<main><div class="hero"><div><h1>Turn a pay cheque into a <em>plan</em>.</h1><p class="lede">Enter a monthly take-home amount. The planner applies the BLS average spending shares for ${year} and shows a starting budget — a reference point, not advice.</p></div><div class="meta"><b>${year} shares</b><br>Live calculation in your browser</div></div>
    <div class="tabs"><button class="${year === 2024 ? 'on' : ''}" data-year="2024">2024 shares</button><button class="${year === 2025 ? 'on' : ''}" data-year="2025">2025 shares</button></div>
    <div class="cols"><div class="box"><h2>Your monthly take-home</h2><p class="hint">Change the number — every line updates immediately.</p><div class="field"><label for="income">$</label><input id="income" type="number" min="0" step="100" value="${income}"></div>${rows}<div class="result-row" style="border-top:2px solid var(--navy)"><span><b>Allocated</b></span><b>$${categories(year).reduce((s, c) => s + income * c.share / 100, 0).toFixed(0)}</b><span>${categories(year).reduce((s, c) => s + c.share, 0).toFixed(1)}%</span></div></div>
    <div class="box"><h2>How to use this</h2><p class="hint">A plain starting point from survey averages.</p><div class="note" style="columns:1"><div>The shares cover 9 of the 14 BLS major components; smaller lines and rounding explain why they total ${categories(year).reduce((s, c) => s + c.share, 0).toFixed(1)}%, not 100%.</div><div>Housing is the number to check first: it is ${categories(year)[0].share}% of the average budget. If yours is far from that, the other shares are a comparison, not a target.</div><div>Nothing is stored or sent: the calculation runs entirely in this static page.</div></div></div></div></main><footer>Shares from <a href="${BLS_2025}">BLS 2025</a> and <a href="${BLS_TED}">BLS 2024 breakdown</a>.</footer>`;
  }
  if (key === 'sources') {
    return `${head}<main><div class="hero"><div><h1>Every number has a <em>source</em>.</h1><p class="lede">Household Compass is a static site: it holds no live feed and sends nothing anywhere. All figures were read from public Bureau of Labor Statistics releases.</p></div><div class="meta"><b>Checked</b><br>27 November 2026</div></div>
    <div class="box"><h2>Publications used</h2><p class="hint">Open each link to verify a figure.</p><div class="note" style="columns:1"><div><a href="${BLS_2025}">Consumer Expenditures Summary — 2025 A01 results</a>: 2025 average expenditure $81,905, income $110,847, and 2025 component shares.</div><div><a href="${BLS_REPORT}">Consumer expenditures in 2024 — BLS report</a>: 2021–2024 means and the percent distribution table.</div><div><a href="${BLS_TED}">Housing and transportation accounted for 50 percent of household spending in 2024</a>: monthly equivalents and category detail.</div></div></div>
    <div class="note"><div>The survey covers U.S. consumer units; it is not a recommendation for any household.</div><div>Percentages may not sum to 100.0 because of rounding, as BLS itself notes.</div></div></main><footer>Built for the make.fun household budget site bounty · original design, no framework.</footer>`;
  }
  return `${head}<main><div class="hero"><div><h1>Where does the money <em>actually</em> go?</h1><p class="lede">A plain-language guide to the average U.S. household budget, built on the Bureau of Labor Statistics Consumer Expenditure Survey. Browse the spending map, the five-year trend, or try the planner.</p></div><div class="meta"><b>Latest</b><br>2025 BLS release<br>$81,905 average spend</div></div>
    ${metricCards(2025)}<div class="cols">${spendingRows(2025)}<div class="box"><h2>The short version</h2><p class="hint">From the latest BLS release.</p><div class="note" style="columns:1"><div>Housing takes ${categories(2025)[0].share}% of spending; transportation ${categories(2025)[1].share}%; food ${categories(2025)[2].share}%.</div><div>Average spending is $81,905 a year, or $6,825 a month, against income before tax of $110,847.</div><div>The planner turns those shares into monthly amounts for your own take-home pay.</div></div></div></div>
    <div class="note"><div>Source: <a href="${BLS_2025}">U.S. Bureau of Labor Statistics, 2025 Consumer Expenditures summary</a>.</div><div>All figures are means for all consumer units, not medians, and are labelled with their survey year.</div></div></main><footer>Source: <a href="${BLS_2025}">BLS</a> · Original static site for make.fun</footer>`;
}
