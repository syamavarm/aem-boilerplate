const PREVIEW_RESULT = {
  arguments: {
    card_ids: 'apex-card,frequent-flyer-credit-card',
  },
  records: [
    {
      id: 'credit-cards-1',
      name: 'Apex Credit Card',
      description: 'Earn premium rewards tailored for the driven professional on the move.',
      features: [
        '$97 annual fee if you spend less than $40,000 a year on eligible purchases',
        '21.99% p.a. interest rate on purchases',
        '$8,000 minimum credit limit',
        'No ongoing annual fee if you spend $40,000 a year or more on eligible purchases',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_17286a01f0231f613f4df00f087253507b8a8c919.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards/apex-card?category=business',
      card_id: 'apex-card',
      category: 'business',
      annual_fee: '$97 annual fee',
      annual_fee_conditions: [
        '$97 annual fee if you spend less than $40,000 a year on eligible purchases',
        'No ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
      ],
      interest_rate: '21.99% p.a. interest rate on purchases',
      credit_limit: '$8,000 minimum credit limit and you expect you will be able to repay all or most of the closing balance each month',
      rewards_summary: 'Earn premium rewards tailored for the driven professional on the move.',
      benefits: [
        'Save on annual fees: Reduce ongoing card costs with our lowest annual card fee',
        'Complimentary purchase protection insurance: or loss or theft of, or accidental damage to new personal items purchased with your card anywhere in the world, for 90 days from when you get your item',
        'Fraud protection: We proactively detects fraudulent transactions, so you can enjoy 100% peace of mind with all purchases.',
        'Digital wallet payments: Tap and pay with the smartphones and wearables you already own and use everyday.',
      ],
      offers: [],
      considerations: [
        'No SecurBank Reward or Frequent Flyer Points benefits',
        'A higher interest rate on purchases compared to the SecurBank Low Rate card',
        'A higher Annual Fee compared to the SecurBank First card',
      ],
    },
    {
      id: 'credit-cards-2',
      name: 'Travel Vlogger Credit Card',
      description: 'Offering rewards on travel spends, airline miles, and exclusive travel perks for content creators on the go.',
      features: [
        '$97 annual fee if you spend less than $40,000 a year on eligible purchases',
        '21.99% p.a. interest rate on purchases',
        '$8,000 minimum credit limit',
        'No ongoing annual fee if you spend $40,000 a year or more on eligible purchases',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_1edeaab7228e02bb1dbf2934d2b9355a924884853.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards/frequent-flyer-credit-card?category=travel',
      card_id: 'frequent-flyer-credit-card',
      category: 'travel',
      annual_fee: '$97 annual fee',
      annual_fee_conditions: [
        '$97 annual fee if you spend less than $40,000 a year on eligible purchases',
        'No ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
      ],
      interest_rate: '21.99% p.a. interest rate on purchases',
      credit_limit: '$8,000 minimum credit limit and you expect you will be able to repay all or most of the closing balance each month',
      rewards_summary: 'Rewards on travel spends, airline miles, and exclusive travel perks',
      benefits: [
        'Save on annual fees: Reduce ongoing card costs with our lowest annual card fee',
        'Complimentary purchase protection insurance: or loss or theft of, or accidental damage to new personal items purchased with your card anywhere in the world, for 90 days from when you get your item',
        'Fraud protection: We proactively detects fraudulent transactions, so you can enjoy 100% peace of mind with all purchases.',
        'Digital wallet payments: Tap and pay with the smartphones and wearables you already own and use everyday.',
      ],
      offers: [],
      considerations: [
        'No SecurBank Reward or Frequent Flyer Points benefits',
        'A higher interest rate on purchases compared to the SecurBank Low Rate card',
        'A higher Annual Fee compared to the SecurBank First card',
      ],
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';
const TITLE = 'Card comparison';
const APPLY_LABEL = 'Apply for a credit card';
const APPLY_PROMPT = 'I would like to apply for a SecurBank credit card.';
const NOT_LISTED = 'Not listed';
const SEND_ERROR = "Couldn't send that. Try again in the chat.";
const LOAD_ERROR = "Couldn't load this comparison. Ask again in the chat.";
const ROWS = [
  { label: 'Rewards', kind: 'text', field: 'rewards_summary' },
  { label: 'Description', kind: 'text', field: 'description' },
  { label: 'Annual fee', kind: 'fee' },
  { label: 'Purchase rate', kind: 'text', field: 'interest_rate' },
  { label: 'Credit limit', kind: 'text', field: 'credit_limit' },
  { label: 'Offers', kind: 'list', field: 'offers' },
  { label: 'Benefits', kind: 'more', field: 'benefits' },
  { label: 'Things to consider', kind: 'more', field: 'considerations' },
];

let blockCount = 0;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function asText(value) {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string') return value.trim();
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  return '';
}

function asList(value) {
  if (Array.isArray(value)) return value.map(asText).filter(Boolean);
  const single = asText(value);
  return single ? [single] : [];
}

function safeUrl(value, schemes) {
  const raw = asText(value);
  if (!raw) return '';
  try {
    const url = new URL(raw);
    return schemes.includes(url.protocol) ? url.href : '';
  } catch (e) {
    return '';
  }
}

function rowValue(row, record) {
  if (row.kind === 'fee') {
    return { lead: asText(record.annual_fee), list: asList(record.annual_fee_conditions) };
  }
  if (row.kind === 'text') return { lead: asText(record[row.field]), list: [] };
  return { lead: '', list: asList(record[row.field]) };
}

function isEmptyValue(value) {
  return !value.lead && value.list.length === 0;
}

function sameValues(values) {
  const first = JSON.stringify(values[0]);
  return values.every((v) => !isEmptyValue(v) && JSON.stringify(v) === first);
}

function guardedBridge(bridge) {
  return bridge && bridge.isConnected ? bridge : null;
}

function buildValue(value) {
  const cell = el('div', 'attr-cell');
  cell.setAttribute('role', 'cell');
  if (isEmptyValue(value)) {
    cell.append(el('p', 'attr-value attr-missing', NOT_LISTED));
    return cell;
  }
  if (value.lead) {
    cell.append(el('p', value.list.length ? 'attr-value attr-value-lead' : 'attr-value', value.lead));
  }
  if (value.list.length) {
    const ul = el('ul', 'attr-list');
    value.list.forEach((item) => ul.append(el('li', null, item)));
    cell.append(ul);
  }
  return cell;
}

function buildCells(values, same) {
  if (same) return buildValue(values[0]);
  const pair = el('div', 'pair');
  values.forEach((v) => pair.append(buildValue(v)));
  return pair;
}

function chevron() {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', 'chevron');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', 'M4 6l4 4 4-4');
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '1.5');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.append(path);
  return svg;
}

function buildHeader(lineText) {
  const header = el('div', 'compare-header');
  header.append(el('h1', 'compare-title', TITLE));
  if (lineText) header.append(el('p', 'compare-summary', lineText));
  return header;
}

function buildSummary(differs, same, sameWord) {
  const p = el('p', 'compare-summary');
  if (differs.length) {
    p.append('Differs on ');
    differs.forEach((label, i) => {
      if (i > 0) p.append(i === differs.length - 1 ? ' and ' : ', ');
      p.append(el('strong', null, label));
    });
    p.append('.');
  }
  if (same.length) {
    if (differs.length) p.append(' ');
    p.append(`${sameWord}: ${same.join(', ')}.`);
  }
  return p;
}

function buildHead(record, bridge) {
  const head = el('div', 'card-head');
  head.setAttribute('role', 'columnheader');
  const name = asText(record.name);
  const art = el('div', 'card-art');
  const src = safeUrl(record.image_url, ['https:']);
  if (src) {
    const img = el('img');
    img.alt = name;
    img.loading = 'eager';
    img.addEventListener('error', () => img.remove());
    img.src = src;
    art.append(img);
  }
  head.append(art);
  head.append(el('h2', 'card-name', name));
  const meta = el('div', 'card-meta');
  const category = asText(record.category);
  if (category) meta.append(el('span', 'badge', category));
  const href = safeUrl(record.source_url, ['https:']);
  if (href) {
    const a = el('a', 'card-link', 'Card details');
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    a.addEventListener('click', (event) => {
      const live = guardedBridge(bridge);
      if (!live) return;
      event.preventDefault();
      live.openLink(href).catch(() => {});
    });
    meta.append(a);
  }
  head.append(meta);
  return head;
}

function buildRow(row, values, same, sameWord, groupName) {
  const marker = same
    ? el('span', 'same-note', row.kind === 'more' ? `${sameWord} · ${values[0].list.length}` : sameWord)
    : el('span', 'badge badge-differs', 'Differs');
  if (row.kind === 'more') {
    const details = el('details', 'attr-more');
    details.setAttribute('name', groupName);
    details.setAttribute('role', 'row');
    const summary = el('summary');
    summary.setAttribute('role', 'rowheader');
    summary.append(el('span', 'summary-text', row.label), marker, chevron());
    const body = el('div', 'attr-more-body');
    body.append(buildCells(values, same));
    details.append(summary, body);
    return details;
  }
  const div = el('div', 'attr-row');
  div.setAttribute('role', 'row');
  const label = el('div', 'attr-label', row.label);
  label.setAttribute('role', 'rowheader');
  label.append(' ', marker);
  div.append(label, buildCells(values, same));
  return div;
}

function renderMessage(root, text) {
  root.replaceChildren(buildHeader(text));
}

function buildActions(bridge) {
  const actions = el('div', 'compare-actions');
  const button = el('button', 'button-primary', APPLY_LABEL);
  button.type = 'button';
  const status = el('p', 'action-status');
  status.setAttribute('role', 'status');
  button.addEventListener('click', async () => {
    const live = guardedBridge(bridge);
    if (!live || button.getAttribute('aria-busy') === 'true') return;
    button.setAttribute('aria-busy', 'true');
    status.textContent = '';
    try {
      const sent = await live.sendMessage(APPLY_PROMPT);
      if (sent?.isError === true) status.textContent = SEND_ERROR;
    } catch (e) {
      status.textContent = SEND_ERROR;
    } finally {
      button.removeAttribute('aria-busy');
    }
  });
  actions.append(button, status);
  return actions;
}

function renderResult(root, result, bridge) {
  const records = Array.isArray(result?.records)
    ? result.records.filter((r) => r && typeof r === 'object')
    : null;
  if (!records) {
    renderMessage(root, LOAD_ERROR);
    return;
  }
  if (records.length < 2) {
    renderMessage(root, 'Choose two cards to compare, then ask again in the chat.');
    return;
  }
  const sameWord = records.length === 2 ? 'Same on both' : 'Same on all';
  blockCount += 1;
  const groupName = `card-compare-more-${blockCount}`;
  const differs = [];
  const sameLabels = [];
  const rowNodes = [];
  ROWS.forEach((row) => {
    const values = records.map((r) => rowValue(row, r));
    if (values.every(isEmptyValue)) return;
    const same = sameValues(values);
    (same ? sameLabels : differs).push(row.label);
    rowNodes.push(buildRow(row, values, same, sameWord, groupName));
  });

  const header = buildHeader('');
  header.append(buildSummary(differs, sameLabels, sameWord));

  const table = el('section', 'compare-table');
  table.setAttribute('role', 'table');
  const names = records.map((r) => asText(r.name)).filter(Boolean);
  if (names.length) table.setAttribute('aria-label', names.join(' compared with '));
  const heads = el('div', 'card-heads pair');
  heads.setAttribute('role', 'row');
  records.forEach((r) => heads.append(buildHead(r, bridge)));
  table.append(heads);
  if (rowNodes.length) {
    const scroll = el('div', 'attr-scroll');
    scroll.setAttribute('role', 'rowgroup');
    scroll.tabIndex = 0;
    scroll.setAttribute('aria-label', 'Card attributes');
    scroll.append(...rowNodes);
    table.append(scroll);
  }

  root.replaceChildren(header, table, buildActions(bridge));
}

export default async function decorate(block, bridge) {
  const live = guardedBridge(bridge);
  const root = el('div', 'card-compare');
  block.replaceChildren(root);

  if (live) {
    const applyTheme = (ctx) => {
      const theme = ctx?.theme;
      if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
    };
    applyTheme(live.hostContext);
    live.onContextChange(applyTheme);
  }

  if (!live || live.hostContext?.preview === true) {
    renderResult(root, PREVIEW_RESULT, live);
    if (live) live.autoResize(block);
    return;
  }

  renderMessage(root, 'Loading comparison');
  live.autoResize(block);
  try {
    const result = await live.toolResult;
    renderResult(root, result?.structuredContent, live);
  } catch (e) {
    renderMessage(root, LOAD_ERROR);
  }
}
