const PREVIEW_RESULT = {
  arguments: {
    credit_card_ids: 'apex-card,frequent-flyer-credit-card',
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
      source_url: 'https://www.securbankdemo.com/creditcards/apex-card',
      credit_card_id: 'apex-card',
      category: 'business',
      offer: null,
      annual_fee: '$97',
      purchase_rate: '21.99% p.a.',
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
      source_url: 'https://www.securbankdemo.com/creditcards/frequent-flyer-credit-card',
      credit_card_id: 'frequent-flyer-credit-card',
      category: 'travel',
      offer: null,
      annual_fee: '$97',
      purchase_rate: '21.99% p.a.',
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
const TITLE = 'SecurBank card comparison';
const EMPTY_TITLE = 'Compare SecurBank cards';
const EMPTY_LINE = 'Choose two SecurBank cards to compare, then ask again in the chat.';
const ERROR_LINE = 'The comparison could not be loaded. Ask again in the chat.';
const LOADING_LINE = 'Loading comparison';
const APPLY_LABEL = 'Apply for a SecurBank card';
const APPLY_PROMPT = 'I would like to apply for a SecurBank credit card.';
const SAME_LABEL = 'Same on both cards';
const DIFFERS_LABEL = 'Differs';
const NO_OFFER = 'No new-card offer listed';
const NOT_LISTED = 'Not listed';
const NONE_LISTED = 'None listed';

const FIGURES = [
  ['annual_fee', 'Annual fee'],
  ['purchase_rate', 'Purchase rate'],
  ['minimum_credit_limit', 'Min. credit limit'],
];

const LISTS = [
  ['features', 'Fee and limit terms'],
  ['benefits', 'Benefits'],
  ['considerations', 'Considerations'],
];

function el(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined && content !== null) node.textContent = String(content);
  return node;
}

function isEmpty(value) {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim() === '';
  if (Array.isArray(value)) return value.every(isEmpty);
  return false;
}

function text(value) {
  if (isEmpty(value)) return '';
  return typeof value === 'string' ? value : String(value);
}

function list(value) {
  if (!Array.isArray(value)) return isEmpty(value) ? [] : [text(value)];
  return value.filter((item) => !isEmpty(item)).map((item) => text(item));
}

function norm(value) {
  if (Array.isArray(value)) return JSON.stringify(list(value));
  return JSON.stringify(text(value));
}

function same(a, b, keys) {
  return keys.every((key) => norm(a[key]) === norm(b[key]));
}

function safeUrl(value, schemes) {
  const raw = text(value).trim();
  if (!raw) return '';
  try {
    const url = new URL(raw);
    return schemes.includes(url.protocol) ? url.href : '';
  } catch (e) {
    return '';
  }
}

function svg(className, size, d) {
  const icon = document.createElementNS(SVG_NS, 'svg');
  if (className) icon.setAttribute('class', className);
  icon.setAttribute('width', String(size));
  icon.setAttribute('height', String(size));
  icon.setAttribute('viewBox', '0 0 16 16');
  icon.setAttribute('fill', 'none');
  icon.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', d);
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '1.75');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  icon.append(path);
  return icon;
}

function sameTag() {
  const tag = el('span', 'same-tag');
  tag.append(svg('', 14, 'M3.5 8.5l3 3 6-7'), document.createTextNode(SAME_LABEL));
  return tag;
}

function rowLabel(label, isSame) {
  const node = el('div', 'row-label');
  node.setAttribute('role', 'rowheader');
  node.append(el('span', '', label));
  node.append(isSame ? sameTag() : el('span', 'badge', DIFFERS_LABEL));
  return node;
}

function header(title, line) {
  const head = el('header', 'compare-head');
  head.append(el('h1', 'compare-title', title));
  if (line) head.append(el('p', 'diff-summary', line));
  return head;
}

function cardColumn(record, bridge) {
  const col = el('div', 'card-col');
  col.setAttribute('role', 'columnheader');
  const name = text(record.name);

  const art = el('figure', 'card-art');
  const src = safeUrl(record.image_url, ['https:']);
  if (src) {
    const img = el('img');
    img.alt = name;
    img.width = 160;
    img.height = 100;
    img.addEventListener('error', () => img.remove());
    img.src = src;
    art.append(img);
  }
  col.append(art);

  col.append(el('h2', 'card-name', name));

  const badges = el('div', 'card-badges');
  const category = text(record.category);
  if (category) badges.append(el('span', 'badge category', category));
  col.append(badges);

  col.append(el('p', 'card-desc', text(record.description)));

  const href = safeUrl(record.source_url, ['https:']);
  if (href) {
    const link = el('a', 'card-link', 'Card page');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', `${name ? `${name} ` : ''}page`);
    link.addEventListener('click', (event) => {
      if (bridge?.isConnected) {
        event.preventDefault();
        bridge.openLink(href);
      }
    });
    col.append(link);
  } else {
    col.append(el('span', 'card-link-slot'));
  }
  return col;
}

function figuresList(record, stacked) {
  const dl = el('dl', stacked ? 'figures figures-stack' : 'figures');
  FIGURES.forEach(([key, label]) => {
    const fig = el('div', 'figure');
    fig.append(el('dt', '', label));
    const value = text(record[key]);
    fig.append(el('dd', value ? '' : 'value-empty', value || NOT_LISTED));
    dl.append(fig);
  });
  return dl;
}

function mergedCell(child) {
  const cell = el('div', 'cell-merged');
  cell.setAttribute('role', 'cell');
  cell.setAttribute('aria-colspan', '2');
  cell.append(child);
  return cell;
}

function splitCell(child) {
  const cell = el('div', 'cell');
  cell.setAttribute('role', 'cell');
  cell.append(child);
  return cell;
}

function offerValue(record) {
  const value = text(record.offer);
  return el('p', value ? 'value' : 'value value-empty', value || NO_OFFER);
}

function chevron() {
  return svg('chevron', 16, 'M4 6l4 4 4-4');
}

function bulletList(items) {
  const ul = el('ul', 'terms-list');
  items.forEach((item) => ul.append(el('li', '', item)));
  return ul;
}

function disclosure(records, key, label) {
  const [a, b] = records;
  const itemsA = list(a[key]);
  const itemsB = list(b[key]);
  if (!itemsA.length && !itemsB.length) return null;
  const isSame = same(a, b, [key]);

  const details = el('details', 'terms');
  details.setAttribute('name', 'compare-terms');
  const summary = el('summary');
  summary.append(el('span', 'terms-name', label));
  summary.append(el('span', 'terms-meta', isSame ? `${itemsA.length} · same on both` : DIFFERS_LABEL));
  summary.append(chevron());
  details.append(summary);

  const body = el('div', 'terms-body');
  if (isSame) {
    body.append(bulletList(itemsA));
  } else {
    const split = el('div', 'terms-split');
    [[a, itemsA], [b, itemsB]].forEach(([record, items]) => {
      const col = el('div', 'terms-col');
      col.append(el('h3', 'terms-card', text(record.name)));
      col.append(items.length ? bulletList(items) : el('p', 'value value-empty', NONE_LISTED));
      split.append(col);
    });
    body.append(split);
  }
  details.append(body);
  return details;
}

function renderMessage(block, title, line) {
  block.replaceChildren(header(title, line));
}

function renderComparison(block, records, bridge) {
  const [a, b] = records;
  const nameA = text(a.name);
  const nameB = text(b.name);
  const tableLabel = `${nameA} compared with ${nameB}`;

  const dims = [
    ['Category', same(a, b, ['category'])],
    ['Description', same(a, b, ['description'])],
    ['Fees and limits', same(a, b, FIGURES.map(([key]) => key))],
    ['New-card offer', same(a, b, ['offer'])],
    ...LISTS.filter(([key]) => list(a[key]).length || list(b[key]).length)
      .map(([key, label]) => [label, same(a, b, [key])]),
  ];
  const differing = dims.filter(([, isSame]) => !isSame).map(([label]) => label);

  // Header with the difference-first summary.
  const head = el('header', 'compare-head');
  head.append(el('h1', 'compare-title', TITLE));
  const summary = el('p', 'diff-summary');
  if (differing.length) {
    summary.append(el('span', '', 'Differs in'));
    const diffList = el('span', 'diff-list');
    differing.forEach((label) => diffList.append(el('span', 'badge badge-highlight', label)));
    summary.append(diffList);
    if (differing.length < dims.length) {
      summary.append(el('span', '', 'Everything else is the same on both cards'));
    }
  } else {
    summary.append(el('span', '', 'Every listed term is the same on both cards'));
  }
  head.append(summary);

  // Comparison group.
  const section = el('section', 'compare-table');
  section.setAttribute('aria-label', tableLabel);
  const rows = el('div', 'table-rows');
  rows.setAttribute('role', 'table');
  rows.setAttribute('aria-label', tableLabel);

  const headRow = el('div', 'row row-head');
  headRow.setAttribute('role', 'row');
  const corner = el('span', 'corner');
  corner.setAttribute('role', 'columnheader');
  const cornerText = el('span', '', 'Attribute');
  cornerText.hidden = true;
  corner.append(cornerText);
  headRow.append(corner, cardColumn(a, bridge), cardColumn(b, bridge));
  rows.append(headRow);

  const feesSame = same(a, b, FIGURES.map(([key]) => key));
  const feesRow = el('div', feesSame ? 'row row-merged' : 'row row-split');
  feesRow.setAttribute('role', 'row');
  feesRow.append(rowLabel('Fees and limits', feesSame));
  if (feesSame) feesRow.append(mergedCell(figuresList(a, false)));
  else feesRow.append(splitCell(figuresList(a, true)), splitCell(figuresList(b, true)));
  rows.append(feesRow);

  const offerSame = same(a, b, ['offer']);
  const offerRow = el('div', offerSame ? 'row row-merged' : 'row row-split');
  offerRow.setAttribute('role', 'row');
  offerRow.append(rowLabel('New-card offer', offerSame));
  if (offerSame) offerRow.append(mergedCell(offerValue(a)));
  else offerRow.append(splitCell(offerValue(a)), splitCell(offerValue(b)));
  rows.append(offerRow);

  section.append(rows);
  LISTS.forEach(([key, label]) => {
    const node = disclosure(records, key, label);
    if (node) section.append(node);
  });

  // Primary journey.
  const actions = el('footer', 'compare-actions');
  const button = el('button', 'button-primary', APPLY_LABEL);
  button.type = 'button';
  const status = el('p', 'send-status');
  status.setAttribute('role', 'status');
  button.addEventListener('click', async () => {
    if (!bridge?.isConnected) return;
    status.textContent = '';
    try {
      const result = await bridge.sendMessage(APPLY_PROMPT);
      if (result?.isError === true) status.textContent = 'The request could not be sent. Ask in the chat.';
    } catch (e) {
      status.textContent = 'The request could not be sent. Ask in the chat.';
    }
  });
  actions.append(button, status);

  block.replaceChildren(head, section, actions);
}

function render(block, data, bridge) {
  const records = Array.isArray(data?.records) ? data.records.filter((r) => r && typeof r === 'object') : null;
  if (!records) {
    renderMessage(block, EMPTY_TITLE, ERROR_LINE);
  } else if (records.length !== 2) {
    renderMessage(block, EMPTY_TITLE, EMPTY_LINE);
  } else {
    renderComparison(block, records, bridge);
  }
}

function applyTheme(block, context) {
  const theme = context?.theme;
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const live = bridge?.isConnected === true && bridge.hostContext?.preview !== true;

  if (bridge?.isConnected) {
    applyTheme(block, bridge.hostContext);
    bridge.onContextChange?.((context) => applyTheme(block, {
      theme: context?.theme ?? bridge.hostContext?.theme,
    }));
  }

  if (live) {
    renderMessage(block, TITLE, LOADING_LINE);
    let data = null;
    try {
      const result = await bridge.toolResult;
      data = result?.structuredContent ?? null;
      if (result?.isError === true && !Array.isArray(data?.records)) data = null;
    } catch (e) {
      data = null;
    }
    render(block, data, bridge);
  } else {
    render(block, PREVIEW_RESULT, bridge);
  }

  if (bridge?.isConnected) bridge.autoResize(block);
}
