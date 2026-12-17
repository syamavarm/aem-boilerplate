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
      category: 'business',
      annual_fee: '$97 annual fee if you spend less than $40,000 a year on eligible purchases',
      purchase_apr: '21.99% p.a. interest rate on purchases',
      cash_advance_apr: null,
      balance_transfer_apr: null,
      interest_free_days: null,
      credit_limit: '$8,000 minimum credit limit',
      rewards_summary: 'Earn premium rewards tailored for the driven professional on the move.',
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
      eligibility: null,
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
      category: 'travel',
      annual_fee: '$97 annual fee if you spend less than $40,000 a year on eligible purchases',
      purchase_apr: '21.99% p.a. interest rate on purchases',
      cash_advance_apr: null,
      balance_transfer_apr: null,
      interest_free_days: null,
      credit_limit: '$8,000 minimum credit limit',
      rewards_summary: 'Offering rewards on travel spends, airline miles, and exclusive travel perks for content creators on the go.',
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
      eligibility: null,
    },
  ],
};

const APPLY_JOURNEY = 'apply-for-securbank-credit-card';
const SVG_NS = 'http://www.w3.org/2000/svg';

const TERMS = [
  { key: 'annual_fee', label: 'Annual fee', lower: 'annual fee' },
  { key: 'purchase_apr', label: 'Purchase rate', lower: 'purchase rate' },
  { key: 'credit_limit', label: 'Credit limit', lower: 'credit limit' },
  { key: 'cash_advance_apr', label: 'Cash advance rate', lower: 'cash advance rate' },
  { key: 'balance_transfer_apr', label: 'Balance transfer rate', lower: 'balance transfer rate' },
  { key: 'interest_free_days', label: 'Interest-free days', lower: 'interest-free days' },
  { key: 'eligibility', label: 'Eligibility', lower: 'eligibility' },
];

const LISTS = [
  { key: 'benefits', label: 'Benefits' },
  { key: 'considerations', label: 'Things to consider' },
  { key: 'features', label: 'Features' },
];

let instanceCount = 0;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function isEmpty(value) {
  return value === undefined || value === null || value === ''
    || (Array.isArray(value) && value.length === 0);
}

function textOf(value) {
  if (isEmpty(value)) return '';
  if (Array.isArray(value)) return value.filter((v) => !isEmpty(v)).map(String).join(', ');
  return String(value);
}

function listOf(value) {
  if (!Array.isArray(value)) return isEmpty(value) ? [] : [String(value)];
  return value.filter((v) => !isEmpty(v)).map(String);
}

function safeUrl(value, schemes) {
  if (typeof value !== 'string' || !value) return '';
  try {
    const url = new URL(value);
    return schemes.includes(url.protocol) ? url.href : '';
  } catch (e) {
    return '';
  }
}

function joinNames(names) {
  if (names.length <= 1) return names.join('');
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

function chevron() {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', 'chevron');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', 'M4 6l4 4 4-4');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '1.5');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.append(path);
  return svg;
}

function allSame(values) {
  return values.every((v) => v === values[0]);
}

function renderEmpty(root) {
  root.append(
    el('h2', 'compare-title', 'Compare credit cards'),
    el('p', 'compare-empty', 'Choose two cards in the chat to compare them.'),
  );
}

function labelRow(text, id, cols) {
  const tr = el('tr');
  const th = el('th', 'attr-label');
  th.scope = 'colgroup';
  th.colSpan = cols;
  th.id = id;
  if (text instanceof Node) th.append(text);
  else th.textContent = text;
  tr.append(th);
  return tr;
}

function pairBody(className, label, id, values, headIds) {
  const tbody = el('tbody', `attr ${className}`);
  tbody.append(labelRow(label, id, values.length));
  const tr = el('tr');
  values.forEach((value, i) => {
    const td = el('td', 'pair-cell');
    td.setAttribute('headers', `${id} ${headIds[i]}`);
    if (value) td.textContent = value;
    else td.append(el('span', 'pair-missing', 'Not published'));
    tr.append(td);
  });
  tbody.append(tr);
  return tbody;
}

function renderCompare(root, records, ctx) {
  const { uid, bridge, status } = ctx;
  const n = records.length;
  const names = records.map((r) => textOf(r.name));
  const bothLabel = n === 2 ? 'Both cards' : 'All cards';
  const sameLabel = n === 2 ? 'Same on both cards' : 'Same on all cards';
  root.dataset.cols = String(n);

  const title = el('h2', 'compare-title visually-hidden', `Comparing ${n} credit cards`);
  title.id = `${uid}-title`;
  root.setAttribute('aria-labelledby', title.id);
  root.append(title);

  const table = el('table', 'compare-table');
  table.append(el('caption', 'visually-hidden', `Published terms of ${joinNames(names.filter(Boolean))}`));
  const colgroup = el('colgroup');
  records.forEach(() => colgroup.append(el('col')));
  table.append(colgroup);

  // Column heads
  const headIds = records.map((_, i) => `${uid}-card-${i}`);
  const thead = el('thead');
  const headRow = el('tr');
  records.forEach((record, i) => {
    const th = el('th', 'card-head');
    th.scope = 'col';
    th.id = headIds[i];
    const top = el('span', 'card-top');
    const frame = el('span', 'card-image');
    const src = safeUrl(record.image_url, ['https:']);
    if (src) {
      const img = el('img');
      img.src = src;
      img.alt = names[i];
      img.loading = 'lazy';
      img.addEventListener('error', () => img.remove());
      frame.append(img);
    }
    const meta = el('span', 'card-meta');
    const category = textOf(record.category);
    if (category) meta.append(el('span', 'badge badge-category', category));
    top.append(frame, meta);
    th.append(top);
    if (names[i]) th.append(el('span', 'card-name', names[i]));
    const description = textOf(record.description);
    if (description && description !== textOf(record.rewards_summary)) {
      th.append(el('span', 'card-desc', description));
    }
    headRow.append(th);
  });
  thead.append(headRow);
  table.append(thead);

  // Rewards
  const rewards = records.map((r) => textOf(r.rewards_summary));
  if (rewards.some(Boolean)) {
    if (allSame(rewards)) {
      const tbody = el('tbody', 'attr attr-rewards');
      tbody.append(labelRow('Rewards', `${uid}-attr-rewards`, n));
      const tr = el('tr');
      const td = el('td', 'shared-cell', rewards[0]);
      td.colSpan = n;
      tr.append(td);
      tbody.append(tr);
      table.append(tbody);
    } else {
      table.append(pairBody('attr-rewards', 'Rewards', `${uid}-attr-rewards`, rewards, headIds));
    }
  }

  // Terms: differing ones get their own rows; identical ones merge into one group
  const shared = [];
  const unpublished = [];
  TERMS.forEach((term) => {
    const values = records.map((r) => textOf(r[term.key]));
    if (!values.some(Boolean)) {
      unpublished.push(term);
    } else if (allSame(values)) {
      shared.push({ term, value: values[0] });
    } else {
      table.append(pairBody(`attr-${term.key.replace(/_/g, '-')}`, term.label, `${uid}-attr-${term.key}`, values, headIds));
    }
  });

  if (shared.length || unpublished.length) {
    const tbody = el('tbody', 'attr attr-shared');
    const sharedId = `${uid}-attr-shared`;
    tbody.append(labelRow(el('span', 'badge', sameLabel), sharedId, n));
    const tr = el('tr');
    const td = el('td', 'shared-cell');
    td.colSpan = n;
    td.setAttribute('headers', [sharedId, ...headIds].join(' '));
    const dl = el('dl', 'shared-list');
    shared.forEach(({ term, value }) => {
      const row = el('div', 'shared-row');
      row.append(el('dt', '', term.label), el('dd', '', value));
      dl.append(row);
    });
    if (unpublished.length) {
      const row = el('div', 'shared-row shared-row-muted');
      const text = unpublished.map((t, i) => (i === 0 ? t.label : t.lower)).join(', ');
      row.append(el('dt', '', 'Not published'), el('dd', '', text));
      dl.append(row);
    }
    td.append(dl);
    tr.append(td);
    tbody.append(tr);
    table.append(tbody);
  }
  root.append(table);

  // Disclosures
  const group = el('div', 'more-group');
  LISTS.forEach((list) => {
    const lists = records.map((r) => listOf(r[list.key]));
    if (!lists.some((l) => l.length)) return;
    const same = allSame(lists.map((l) => JSON.stringify(l)));
    const details = el('details', 'more');
    details.setAttribute('name', `${uid}-more`);
    const summary = el('summary', '', list.label);
    summary.append(' ');
    const count = same ? String(lists[0].length) : lists.map((l) => l.length).join(' / ');
    summary.append(el('span', 'summary-count', count), chevron());
    const body = el('div', 'more-body');
    if (same) {
      const ul = el('ul', 'more-list');
      lists[0].forEach((item) => ul.append(el('li', '', item)));
      body.append(el('span', 'badge', bothLabel), ul);
    } else {
      const cols = el('div', 'more-cols');
      lists.forEach((items, i) => {
        const col = el('div', 'more-col');
        if (names[i]) col.append(el('span', 'more-col-name', names[i]));
        if (items.length) {
          const ul = el('ul', 'more-list');
          items.forEach((item) => ul.append(el('li', '', item)));
          col.append(ul);
        } else {
          col.append(el('span', 'pair-missing', 'None listed'));
        }
        cols.append(col);
      });
      body.append(cols);
    }
    details.append(summary, body);
    group.append(details);
  });
  if (group.childElementCount) root.append(group);

  // Actions: one Apply and one card page link per card
  const actions = el('div', 'actions');
  records.forEach((record, i) => {
    const col = el('div', 'action-col');
    const button = el('button', 'button-primary', 'Apply');
    button.type = 'button';
    button.dataset.journey = APPLY_JOURNEY;
    const cardId = textOf(record.card_id);
    if (cardId) button.dataset.cardId = cardId;
    if (names[i]) button.setAttribute('aria-label', `Apply for ${names[i]}`);
    button.addEventListener('click', async () => {
      if (!bridge?.isConnected) return;
      let subject = names[i] ? `the ${names[i]}` : 'this card';
      if (cardId) subject += ` (${cardId})`;
      status.textContent = '';
      try {
        const result = await bridge.sendMessage(`Apply for ${subject}`);
        if (result?.isError === true) status.textContent = 'That request could not be sent. Try again.';
      } catch (e) {
        status.textContent = 'That request could not be sent. Try again.';
      }
    });
    col.append(button);
    const href = safeUrl(record.source_url, ['https:']);
    if (href) {
      const link = el('a', 'card-link', 'Card page');
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      if (names[i]) link.append(el('span', 'visually-hidden', `: ${names[i]}`));
      link.addEventListener('click', (event) => {
        if (!bridge?.isConnected) return;
        event.preventDefault();
        bridge.openLink(href);
      });
      col.append(link);
    }
    actions.append(col);
  });
  root.append(actions, status);
}

function render(block, result, bridge) {
  instanceCount += 1;
  const uid = `${block.classList[0] || 'compare'}-${instanceCount}`;
  const records = Array.isArray(result?.records)
    ? result.records.filter((r) => r && typeof r === 'object')
    : [];
  const root = el('div', 'compare');
  root.setAttribute('role', 'region');
  if (records.length < 2) {
    renderEmpty(root);
  } else {
    const status = el('p', 'compare-status');
    status.setAttribute('role', 'status');
    renderCompare(root, records, { uid, bridge, status });
  }
  block.replaceChildren(root);
}

function applyTheme(block, theme) {
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const live = bridge?.isConnected && bridge.hostContext?.preview !== true;
  if (bridge?.isConnected) {
    applyTheme(block, bridge.hostContext?.theme);
    bridge.onContextChange?.((context) => {
      applyTheme(block, context?.theme ?? bridge.hostContext?.theme);
    });
  }
  let result = PREVIEW_RESULT;
  if (live) {
    block.replaceChildren();
    result = (await bridge.toolResult)?.structuredContent;
  }
  render(block, result, bridge);
  if (bridge?.isConnected) bridge.autoResize(block);
}
