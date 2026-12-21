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
        '$8,000 minimum credit limit and you expect you will be able to repay all or most of the closing balance each month',
        'No ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_17286a01f0231f613f4df00f087253507b8a8c919.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards/apex-card?category=business',
      card_id: 'apex-card',
      card_category: 'business',
      offer: null,
      annual_fee: '$97',
      purchase_interest_rate: '21.99% p.a.',
      minimum_credit_limit: '$8,000',
      benefits: [
        'Save on annual fees: Reduce ongoing card costs with our lowest annual card fee',
        'Complimentary purchase protection insurance: or loss or theft of, or accidental damage to new personal items purchased with your card anywhere in the world, for 90 days from when you get your item',
        'Fraud protection: We proactively detects fraudulent transactions, so you can enjoy 100% peace of mind with all purchases.',
        'Digital wallet payments: Tap and pay with the smartphones and wearables you already own and use everyday.',
      ],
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
        '$8,000 minimum credit limit and you expect you will be able to repay all or most of the closing balance each month',
        'No ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_1edeaab7228e02bb1dbf2934d2b9355a924884853.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards/frequent-flyer-credit-card?category=travel',
      card_id: 'frequent-flyer-credit-card',
      card_category: 'travel',
      offer: null,
      annual_fee: '$97',
      purchase_interest_rate: '21.99% p.a.',
      minimum_credit_limit: '$8,000',
      benefits: [
        'Save on annual fees: Reduce ongoing card costs with our lowest annual card fee',
        'Complimentary purchase protection insurance: or loss or theft of, or accidental damage to new personal items purchased with your card anywhere in the world, for 90 days from when you get your item',
        'Fraud protection: We proactively detects fraudulent transactions, so you can enjoy 100% peace of mind with all purchases.',
        'Digital wallet payments: Tap and pay with the smartphones and wearables you already own and use everyday.',
      ],
      considerations: [
        'No SecurBank Reward or Frequent Flyer Points benefits',
        'A higher interest rate on purchases compared to the SecurBank Low Rate card',
        'A higher Annual Fee compared to the SecurBank First card',
      ],
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';
const EMPTY_LINE = 'Choose two SecurBank cards to compare, by name, in the chat.';
const APPLY_LABEL = 'Apply for a SecurBank card';
const APPLY_PROMPT = 'Apply for a SecurBank credit card';
const NOT_LISTED = 'Not listed';

const SCALAR_ROWS = [
  { key: 'description', label: 'Overview', wide: true },
  {
    key: 'offer', label: 'Offer', wide: true, absent: 'No offer listed', keepWhenAbsent: true,
  },
  { key: 'annual_fee', label: 'Annual fee' },
  { key: 'purchase_interest_rate', label: 'Purchase rate' },
  { key: 'minimum_credit_limit', label: 'Min. credit limit' },
];

const LIST_ROWS = [
  {
    key: 'features', name: 'features', one: 'feature', many: 'features', kind: 'Feature',
  },
  {
    key: 'benefits', name: 'benefits', one: 'benefit', many: 'benefits', kind: 'Benefit',
  },
  {
    key: 'considerations', name: 'things to consider', one: 'thing to consider', many: 'things to consider', kind: 'To consider',
  },
];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function isEmpty(value) {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim() === '';
  if (Array.isArray(value)) return value.length === 0;
  return false;
}

function textOf(value) {
  return isEmpty(value) ? '' : String(value);
}

function listOf(value) {
  if (!Array.isArray(value)) return [];
  return value.filter((item) => !isEmpty(item)).map((item) => String(item));
}

function sameValue(a, b) {
  if (isEmpty(a) && isEmpty(b)) return true;
  if (Array.isArray(a) || Array.isArray(b)) {
    const la = listOf(a);
    const lb = listOf(b);
    return la.length === lb.length && la.every((item, i) => item === lb[i]);
  }
  return textOf(a) === textOf(b);
}

function safeHttps(url) {
  if (typeof url !== 'string' || url.trim() === '') return '';
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' ? parsed.href : '';
  } catch (e) {
    return '';
  }
}

function externalIcon() {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 12 12');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.4');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  ['M4.5 2.5h-2v7h7v-2', 'M7 2.5h2.5V5', 'M9.5 2.5 5.5 6.5'].forEach((d) => {
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', d);
    svg.append(path);
  });
  return svg;
}

function isLive(bridge) {
  return Boolean(bridge?.isConnected) && bridge?.hostContext?.preview !== true;
}

function buildHead(record, bridge) {
  const th = el('th', 'card-head');
  th.setAttribute('scope', 'col');
  const inner = el('div', 'card-head-inner');

  const frame = el('div', 'card-image');
  const src = safeHttps(record.image_url);
  if (src) {
    const img = el('img');
    img.src = src;
    img.alt = textOf(record.name);
    img.width = 750;
    img.height = 469;
    img.addEventListener('error', () => img.remove());
    frame.append(img);
  }
  inner.append(frame);

  inner.append(el('span', 'card-name', textOf(record.name)));

  const meta = el('span', 'card-meta');
  if (!isEmpty(record.card_category)) meta.append(el('span', 'badge', textOf(record.card_category)));
  const href = safeHttps(record.source_url);
  if (href) {
    const link = el('a', 'card-link', 'Card page');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(externalIcon());
    link.append(el('span', 'visually-hidden', ' (opens in a new tab)'));
    link.addEventListener('click', (event) => {
      if (bridge?.isConnected && typeof bridge.openLink === 'function') {
        event.preventDefault();
        bridge.openLink(href);
      }
    });
    meta.append(link);
  }
  inner.append(meta);
  th.append(inner);
  return th;
}

function rowLabel(text) {
  const th = el('th', 'row-label', text);
  th.setAttribute('scope', 'row');
  return th;
}

function groupHead(text, note, extraClass) {
  const tr = el('tr', extraClass ? `group-head ${extraClass}` : 'group-head');
  const th = el('th', '', text);
  th.setAttribute('scope', 'colgroup');
  th.colSpan = 3;
  if (note) th.append(' ', el('span', 'group-note', note));
  tr.append(th);
  return tr;
}

function joinNames(names) {
  if (names.length <= 1) return names.join('');
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

function capitalise(text) {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : text;
}

function buildRail(rows, records, shared) {
  const names = rows.map((row) => row.name);
  const label = capitalise(joinNames(names));
  const tr = el('tr', 'lists-row');
  tr.append(rowLabel(label));
  const td = el('td');
  td.colSpan = 2;
  const rail = el('ul', 'rail');
  rail.tabIndex = 0;
  rail.setAttribute('aria-label', shared ? `${label}, same on both cards` : label);
  const counts = [];
  rows.forEach((row) => {
    const sources = shared ? [records[0]] : records;
    sources.forEach((record) => {
      const items = listOf(record[row.key]);
      items.forEach((item, i) => {
        const li = el('li', 'rail-item');
        const kind = `${row.kind} ${i + 1} of ${items.length}`;
        li.append(el('span', 'rail-kind', shared ? kind : `${textOf(record.name)} · ${kind}`));
        li.append(el('span', 'rail-text', item));
        rail.append(li);
      });
    });
    if (shared) {
      const n = listOf(records[0][row.key]).length;
      counts.push(`${n} ${n === 1 ? row.one : row.many}`);
    }
  });
  td.append(rail);
  if (shared) td.append(el('p', 'rail-hint', counts.join(' · ')));
  tr.append(td);
  return tr;
}

function buildTable(records, bridge) {
  const [a, b] = records;
  const table = el('table', 'compare-table');
  table.append(el('caption', 'visually-hidden', `${textOf(a.name)} compared with ${textOf(b.name)}`));

  const colgroup = el('colgroup');
  colgroup.append(el('col', 'label-col'), el('col'), el('col'));
  table.append(colgroup);

  const thead = el('thead');
  const headRow = el('tr');
  headRow.append(el('td', 'corner'), buildHead(a, bridge), buildHead(b, bridge));
  thead.append(headRow);
  table.append(thead);

  const diffScalars = [];
  const sameScalars = [];
  SCALAR_ROWS.forEach((row) => {
    const va = a[row.key];
    const vb = b[row.key];
    if (isEmpty(va) && isEmpty(vb) && !row.keepWhenAbsent) return;
    if (sameValue(va, vb)) sameScalars.push(row);
    else diffScalars.push(row);
  });
  const diffLists = [];
  const sameLists = [];
  LIST_ROWS.forEach((row) => {
    const la = listOf(a[row.key]);
    const lb = listOf(b[row.key]);
    if (!la.length && !lb.length) return;
    if (sameValue(la, lb)) sameLists.push(row);
    else diffLists.push(row);
  });

  if (diffScalars.length || diffLists.length) {
    const body = el('tbody', 'diff-body');
    body.append(groupHead('Different', '', 'diff-head'));
    diffScalars.forEach((row) => {
      const tr = el('tr', 'split');
      tr.append(rowLabel(row.label));
      [a, b].forEach((record) => {
        const value = record[row.key];
        const td = el('td', 'split-value', isEmpty(value) ? (row.absent || NOT_LISTED) : textOf(value));
        if (isEmpty(value)) td.classList.add('is-absent');
        tr.append(td);
      });
      body.append(tr);
    });
    if (diffLists.length) body.append(buildRail(diffLists, records, false));
    table.append(body);
  }

  if (sameScalars.length || sameLists.length) {
    const body = el('tbody', 'same-body');
    body.append(groupHead('Same on both cards', '· shown once'));
    const ordered = [...sameScalars.filter((r) => r.wide), ...sameScalars.filter((r) => !r.wide)];
    ordered.forEach((row, i) => {
      const tr = el('tr', row.wide ? 'spine spine-wide' : 'spine');
      if (i === ordered.length - 1) tr.classList.add('spine-last');
      tr.append(rowLabel(row.label));
      const value = a[row.key];
      const td = el('td', 'spine-value', isEmpty(value) ? (row.absent || NOT_LISTED) : textOf(value));
      td.colSpan = 2;
      if (isEmpty(value)) td.classList.add('is-absent');
      tr.append(td);
      body.append(tr);
    });
    if (sameLists.length) body.append(buildRail(sameLists, records, true));
    table.append(body);
  }

  return table;
}

function buildActions(bridge) {
  const actions = el('div', 'actions');
  const status = el('p', 'action-status');
  status.setAttribute('role', 'status');
  status.hidden = true;
  const button = el('button', 'button-primary', APPLY_LABEL);
  button.type = 'button';
  button.addEventListener('click', async () => {
    if (!isLive(bridge) || typeof bridge.sendMessage !== 'function') return;
    status.hidden = true;
    status.textContent = '';
    try {
      const result = await bridge.sendMessage(APPLY_PROMPT);
      if (result?.isError === true) throw new Error('delivery failed');
    } catch (e) {
      status.textContent = 'The request could not be sent. Try again.';
      status.hidden = false;
    }
  });
  actions.append(status, button);
  return actions;
}

function render(block, result, bridge) {
  const records = Array.isArray(result?.records)
    ? result.records.filter((r) => r && typeof r === 'object')
    : [];
  const root = el('div', 'card-compare');
  root.setAttribute('role', 'region');
  root.setAttribute('aria-labelledby', 'compare-title');
  const title = el('h1', 'compare-title', 'Card comparison');
  title.id = 'compare-title';
  root.append(title);

  if (records.length !== 2) {
    root.append(el('p', 'compare-empty', EMPTY_LINE));
  } else {
    const table = buildTable(records, bridge);
    if (table.querySelectorAll('.diff-body .split').length > 1) root.classList.add('is-dense');
    root.append(table, buildActions(bridge));
  }
  block.replaceChildren(root);
}

function applyTheme(block, theme) {
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  let result = PREVIEW_RESULT;
  if (isLive(bridge)) {
    const toolResult = await bridge.toolResult;
    result = toolResult?.structuredContent || { arguments: {}, records: [] };
  }
  render(block, result, bridge);

  if (bridge?.isConnected) {
    applyTheme(block, bridge.hostContext?.theme);
    if (typeof bridge.onContextChange === 'function') {
      bridge.onContextChange((context) => {
        applyTheme(block, context?.theme ?? bridge.hostContext?.theme);
      });
    }
    if (typeof bridge.autoResize === 'function') bridge.autoResize(block);
  }
}
