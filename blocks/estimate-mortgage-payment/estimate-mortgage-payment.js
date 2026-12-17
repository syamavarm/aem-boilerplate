const PREVIEW_RESULT = {
  arguments: {
    loan_amount: 450000,
    down_payment: 90000,
    annual_interest_rate: 6.5,
    term_years: 30,
    currency: 'USD',
  },
  records: [
    {
      id: 'estimate-mortgage-payment-1',
      name: 'Tailor-Made Mortgage Quote',
      description: 'Home loans made personal. With a range of flexible loans at competitive interest rates, plus helpful calculators, tools and guides, we can help you find the best home loan for you.',
      features: [
        'Get a SecurBank new mortgage offer to buy the home you dream of.',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_19a6ae5fef014bd9efb0e85976cd863c9e5d5b2ba.jpeg?width=1200&format=pjpg&optimize=medium',
      source_url: 'https://www.securbankdemo.com/loans',
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function svgIcon(viewBox, width, d) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', viewBox);
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', width);
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', d);
  svg.append(path);
  return svg;
}

function isFilled(value) {
  if (value === undefined || value === null) return false;
  if (typeof value === 'string') return value.trim() !== '';
  if (Array.isArray(value)) return value.length > 0;
  return true;
}

function safeUrl(value, schemes) {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    return schemes.includes(url.protocol) ? url.href : null;
  } catch (e) {
    return null;
  }
}

function toNumber(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value === 'string' && value.trim() !== '') {
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

function makeFormatters(currencyArg, locale) {
  const code = typeof currencyArg === 'string' && /^[A-Za-z]{3}$/.test(currencyArg.trim())
    ? currencyArg.trim().toUpperCase()
    : 'USD';
  let money2;
  let money0;
  try {
    money2 = new Intl.NumberFormat(locale, {
      style: 'currency', currency: code, minimumFractionDigits: 2, maximumFractionDigits: 2,
    });
    money0 = new Intl.NumberFormat(locale, {
      style: 'currency', currency: code, minimumFractionDigits: 0, maximumFractionDigits: 2,
    });
  } catch (e) {
    const n2 = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const n0 = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
    money2 = { format: (v) => `${n2.format(v)} ${code}` };
    money0 = { format: (v) => `${n0.format(v)} ${code}` };
  }
  let num;
  try {
    num = new Intl.NumberFormat(locale, { maximumFractionDigits: 3 });
  } catch (e) {
    num = new Intl.NumberFormat('en-US', { maximumFractionDigits: 3 });
  }
  return {
    code,
    money: (v) => money2.format(v),
    input: (v) => (Number.isInteger(v) ? money0.format(v) : money2.format(v)),
    num: (v) => num.format(v),
  };
}

function computeScenario(args) {
  const loan = toNumber(args.loan_amount);
  const rate = toNumber(args.annual_interest_rate);
  const term = toNumber(args.term_years);
  if (loan === null || rate === null || term === null) return { state: 'missing' };
  const down = toNumber(args.down_payment);
  const hasDown = down !== null;
  const downValue = hasDown ? down : 0;
  if (loan > 0 && hasDown && downValue >= loan) return { state: 'covered' };
  if (loan <= 0 || term <= 0 || rate < 0 || downValue < 0) return { state: 'invalid' };
  const principal = loan - downValue;
  const n = Math.round(term * 12);
  if (n <= 0) return { state: 'invalid' };
  const r = rate / 100 / 12;
  const monthly = r === 0 ? principal / n : (principal * r) / (1 - (1 + r) ** -n);
  if (!Number.isFinite(monthly) || monthly <= 0) return { state: 'invalid' };
  const total = monthly * n;
  const interest = total - principal;
  return {
    state: 'ok', loan, down, hasDown, rate, term, principal, n, monthly, total, interest,
  };
}

function wireLink(anchor, bridge) {
  anchor.addEventListener('click', (event) => {
    if (bridge?.isConnected && anchor.href.startsWith('https:')) {
      event.preventDefault();
      bridge.openLink(anchor.href);
    }
  });
}

function buildHead(record) {
  const head = el('div', 'offer-head');
  const imgSrc = safeUrl(record?.image_url, ['https:']);
  if (imgSrc) {
    const thumb = el('div', 'offer-thumb');
    const img = document.createElement('img');
    img.src = imgSrc;
    img.alt = isFilled(record.name) ? String(record.name) : '';
    img.width = 96;
    img.height = 54;
    img.addEventListener('error', () => img.remove());
    thumb.append(img);
    head.append(thumb);
  }
  const titles = el('div', 'offer-titles');
  const titleText = record && isFilled(record.name) ? String(record.name) : 'Mortgage payment estimate';
  const title = el('h2', 'offer-title', titleText);
  titles.append(title);
  if (record) titles.append(el('p', 'offer-sub', 'Your mortgage payment scenario'));
  head.append(titles);
  return head;
}

function ledgerRow(sign, label, value, unit, extraClass) {
  const row = el('div', extraClass ? `ledger-row ${extraClass}` : 'ledger-row');
  const dt = el('dt');
  const signEl = el('span', 'sign', sign);
  signEl.setAttribute('aria-hidden', 'true');
  dt.append(signEl, document.createTextNode(label));
  const dd = el('dd', null, value);
  if (unit) {
    dd.append(document.createTextNode(' '));
    dd.append(el('span', 'unit', unit));
  }
  row.append(dt, dd);
  return row;
}

function legendRow(swatchClass, label, value, rowClass) {
  const row = el('div', rowClass);
  const dt = el('dt');
  if (swatchClass) {
    const sw = el('span', `swatch ${swatchClass}`);
    sw.setAttribute('aria-hidden', 'true');
    dt.append(sw);
  }
  dt.append(document.createTextNode(label));
  row.append(dt, el('dd', null, value));
  return row;
}

function buildScenario(s, fmt) {
  const scenario = el('div', 'scenario');

  const answer = el('section', 'answer');
  answer.setAttribute('aria-label', 'Estimated payment');
  const label = el('p', 'answer-label');
  label.append(el('span', null, 'Estimated monthly payment'), el('span', 'badge', 'Illustrative'));
  const value = el('p', 'answer-value', `${fmt.money(s.monthly)} `);
  value.append(el('span', 'per', 'a month'));
  const note = el('p', 'answer-note', `Principal and interest only, in ${fmt.code}.`);

  const split = el('div', 'split');
  const share = s.principal / s.total;
  const pct = Math.round(share * 100);
  const bar = el('div', 'split-bar');
  bar.setAttribute('role', 'img');
  bar.setAttribute('aria-label', `Principal is ${pct}% of the total of payments, interest is ${100 - pct}%`);
  const principalBar = el('span', 'split-principal');
  principalBar.style.width = `${Math.round(share * 1000) / 10}%`;
  bar.append(principalBar, el('span', 'split-interest'));
  const legend = el('dl', 'split-legend');
  legend.append(
    legendRow('swatch-principal', 'Principal', fmt.money(s.principal)),
    legendRow('swatch-interest', 'Interest', fmt.money(s.interest)),
    legendRow(null, `Total of ${fmt.num(s.n)} ${s.n === 1 ? 'payment' : 'payments'}`, fmt.money(s.total), 'split-total'),
  );
  split.append(bar, legend);
  answer.append(label, value, note, split);

  const ledger = el('dl', 'ledger');
  ledger.setAttribute('aria-label', 'Your assumptions');
  ledger.append(ledgerRow('', 'Proposed loan amount', fmt.input(s.loan)));
  if (s.hasDown) {
    ledger.append(
      ledgerRow('\u2212', 'Down payment', fmt.input(s.down)),
      ledgerRow('=', 'Amount financed', fmt.input(s.principal), null, 'is-result'),
    );
  }
  ledger.append(
    ledgerRow('', 'Interest rate', `${fmt.num(s.rate)}%`, 'a year'),
    ledgerRow('', 'Term', `${fmt.num(s.term)} ${s.term === 1 ? 'year' : 'years'}`, `\u00b7 ${fmt.num(s.n)} ${s.n === 1 ? 'payment' : 'payments'}`),
  );

  scenario.append(answer, ledger);
  return scenario;
}

function buildOfferCopy(record, withDisclaimer) {
  const copy = el('section', 'offer-copy');
  const nameLabel = isFilled(record.name) ? `About the ${record.name}` : 'About this offer';
  copy.setAttribute('aria-label', nameLabel);
  if (isFilled(record.description)) copy.append(el('p', 'offer-description', String(record.description)));
  let features = [];
  if (Array.isArray(record.features)) features = record.features.filter(isFilled);
  else if (isFilled(record.features)) features = [record.features];
  if (features.length) {
    const list = el('ul', 'offer-features');
    features.forEach((feature) => {
      const li = el('li');
      li.append(svgIcon('0 0 16 20', '1.75', 'M3 10.5l3 3 7-7'), el('span', null, String(feature)));
      list.append(li);
    });
    copy.append(list);
  }
  if (withDisclaimer) {
    copy.append(el('p', 'disclaimer', 'Illustrative only, based on the assumptions you shared. This is not a lending offer, eligibility decision or approval.'));
  }
  return copy.childElementCount ? copy : null;
}

function buildAction(record, bridge) {
  const href = safeUrl(record.source_url, ['https:', 'tel:']);
  if (!href) return null;
  const actions = el('div', 'actions');
  const link = el('a', 'button-primary', 'Request a tailor-made quote');
  link.href = href;
  if (href.startsWith('https:')) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  link.append(svgIcon('0 0 14 14', '1.5', 'M5 3h6v6M11 3L3.5 10.5'));
  wireLink(link, bridge);
  actions.append(link);
  return actions;
}

const MESSAGES = {
  missing: 'Share a loan amount, interest rate and term in the chat to see an illustrative payment.',
  covered: 'Your down payment covers the whole loan amount, so there is nothing to finance. Try a different amount in the chat.',
  invalid: "These assumptions can't produce a payment. Try different values in the chat.",
};

function render(block, result, bridge) {
  const data = result && typeof result === 'object' ? result : {};
  const args = data.arguments && typeof data.arguments === 'object' ? data.arguments : {};
  const records = Array.isArray(data.records) ? data.records.filter((r) => r && typeof r === 'object') : [];
  const record = records[0] || null;

  const article = el('article', 'mortgage-estimate');
  article.setAttribute('aria-labelledby', 'emp-offer-title');
  const head = buildHead(record);
  head.querySelector('.offer-title').id = 'emp-offer-title';
  article.append(head);

  if (!record) {
    article.append(el('p', 'state-line', 'No SecurBank mortgage offer matched. Try asking again in the chat.'));
  } else {
    const locale = (bridge?.isConnected && bridge.hostContext?.locale) || 'en-US';
    const fmt = makeFormatters(args.currency, locale);
    const scenario = computeScenario(args);
    if (scenario.state === 'ok') {
      article.append(buildScenario(scenario, fmt));
    } else {
      article.append(el('p', 'state-line', MESSAGES[scenario.state]));
    }
    const copy = buildOfferCopy(record, scenario.state === 'ok');
    if (copy) article.append(copy);
    const action = buildAction(record, bridge);
    if (action) article.append(action);
  }

  block.replaceChildren(article);
}

function applyTheme(block, context) {
  const theme = context?.theme;
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const connected = Boolean(bridge?.isConnected);
  const preview = connected && bridge.hostContext?.preview === true;
  let result = PREVIEW_RESULT;
  if (connected && !preview) {
    const toolResult = await bridge.toolResult;
    result = toolResult?.structuredContent || { arguments: {}, records: [] };
  }
  if (connected) {
    applyTheme(block, bridge.hostContext);
    bridge.onContextChange((context) => applyTheme(block, context));
  }
  render(block, result, bridge);
  if (connected) bridge.autoResize(block);
}
