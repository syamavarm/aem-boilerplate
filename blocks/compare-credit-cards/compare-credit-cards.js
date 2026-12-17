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
      price: '$97 annual fee',
      image_url: 'https://www.securbankdemo.com/media_17286a01f0231f613f4df00f087253507b8a8c919.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards/apex-card?category=business',
      credit_card_id: 'apex-card',
      category: 'business',
      offer: null,
      annual_fee: '$97 annual fee if you spend less than $40,000 a year on eligible purchases; no ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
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
      price: '$97 annual fee',
      image_url: 'https://www.securbankdemo.com/media_1edeaab7228e02bb1dbf2934d2b9355a924884853.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards/frequent-flyer-credit-card?category=travel',
      credit_card_id: 'frequent-flyer-credit-card',
      category: 'travel',
      offer: null,
      annual_fee: '$97 annual fee if you spend less than $40,000 a year on eligible purchases; no ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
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
const APPLY_LABEL = 'Apply for a SecurBank credit card';
const APPLY_PROMPT = 'I would like to apply for a SecurBank credit card.';
const EMPTY_TITLE = 'Compare SecurBank credit cards';
const EMPTY_LINE = 'Choose two SecurBank cards in the chat to compare them side by side.';
const ERROR_LINE = 'These cards could not be loaded. Please try again in the chat.';
const NOT_PUBLISHED = 'Not published';
const NOT_PUBLISHED_BOTH = 'Not published for either card';

// Scalar attributes: split into head slots when they differ, shown once when shared.
const SCALARS = [
  { key: 'category', label: 'Category', badge: true },
  { key: 'price', label: 'Annual fee', stat: true },
  { key: 'purchase_rate', label: 'Purchase rate', stat: true },
  { key: 'minimum_credit_limit', label: 'Minimum credit limit', stat: true },
  { key: 'offer', label: 'Offer' },
];

// Long text and lists: always inside the exclusive accordion.
const PANELS = [
  { key: 'annual_fee', label: 'Annual fee conditions' },
  { key: 'features', label: 'Card features' },
  { key: 'benefits', label: 'Benefits' },
  { key: 'considerations', label: 'Things to consider' },
];

let groupCounter = 0;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function normalize(value) {
  if (value === undefined || value === null) return null;
  if (Array.isArray(value)) {
    const items = value
      .filter((item) => item !== undefined && item !== null && String(item).trim() !== '')
      .map((item) => String(item));
    return items.length ? items : null;
  }
  if (typeof value === 'object') return null;
  const text = String(value);
  return text.trim() === '' ? null : text;
}

function allSame(values) {
  const keys = values.map((value) => JSON.stringify(value));
  return keys.every((key) => key === keys[0]);
}

function safeUrl(value) {
  if (typeof value !== 'string' || value.trim() === '') return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : null;
  } catch (e) {
    return null;
  }
}

function joinLabels(labels) {
  if (labels.length === 1) return labels[0];
  return `${labels.slice(0, -1).join(', ')} and ${labels[labels.length - 1]}`;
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

function connectedBridge(bridge) {
  return Boolean(bridge && bridge.isConnected);
}

function message(root, title, line) {
  root.append(el('h2', 'answer-title', title));
  root.append(el('p', 'state-line', line));
}

function buildImage(record) {
  const figure = el('figure', 'item-image');
  const src = safeUrl(record.image_url);
  if (src) {
    const img = document.createElement('img');
    img.alt = normalize(record.name) || '';
    img.loading = 'eager';
    img.addEventListener('error', () => img.remove());
    img.src = src;
    figure.append(img);
  }
  return figure;
}

function buildName(record, bridge) {
  const heading = el('h3', 'item-name');
  const name = normalize(record.name);
  if (!name) return heading;
  const href = safeUrl(record.source_url);
  if (!href) {
    heading.textContent = name;
    return heading;
  }
  const link = el('a', null, name);
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener';
  link.addEventListener('click', (event) => {
    if (!connectedBridge(bridge)) return;
    event.preventDefault();
    bridge.openLink(href);
  });
  heading.append(link);
  return heading;
}

function buildSlot(attr, value) {
  const slot = el('p', 'item-slot');
  slot.append(document.createTextNode(`${attr.label} `));
  if (value === null) {
    slot.append(el('span', 'slot-value', NOT_PUBLISHED));
  } else if (attr.badge) {
    slot.append(el('span', 'badge badge-highlight', value));
  } else {
    slot.append(el('span', 'slot-value', value));
  }
  return slot;
}

function buildList(value) {
  if (Array.isArray(value)) {
    const list = el('ul', 'fact-list');
    value.forEach((item) => list.append(el('li', null, item)));
    return list;
  }
  return el('p', 'list-text', value === null ? NOT_PUBLISHED : value);
}

function buildPanel(panel, values, records, groupName) {
  const details = el('details', 'list-panel');
  details.setAttribute('name', groupName);
  const summary = document.createElement('summary');
  summary.append(el('span', 'summary-text', panel.label));
  const shared = allSame(values);
  if (shared && Array.isArray(values[0])) {
    summary.append(el('span', 'summary-count', String(values[0].length)));
  }
  summary.append(chevron());
  details.append(summary);

  const body = el('div', 'list-body');
  if (shared) {
    body.append(buildList(values[0]));
  } else {
    const columns = el('div', 'list-columns');
    columns.style.setProperty('--cols', String(records.length));
    records.forEach((record, index) => {
      const column = el('div', 'list-column');
      column.append(el('p', 'list-column-title', normalize(record.name) || ''));
      column.append(buildList(values[index]));
      columns.append(column);
    });
    body.append(columns);
  }
  details.append(body);
  return details;
}

function buildApply(bridge) {
  const actions = el('footer', 'actions');
  const button = el('button', 'button-primary', APPLY_LABEL);
  button.type = 'button';
  const status = el('p', 'action-status');
  status.setAttribute('role', 'status');
  button.addEventListener('click', async () => {
    if (!connectedBridge(bridge)) return;
    status.textContent = '';
    try {
      const result = await bridge.sendMessage(APPLY_PROMPT);
      if (result && result.isError === true) {
        status.textContent = 'The request could not be sent. Please ask in the chat.';
      }
    } catch (e) {
      status.textContent = 'The request could not be sent. Please ask in the chat.';
    }
  });
  actions.append(button, status);
  return actions;
}

function render(block, data, bridge) {
  const root = el('div', 'card-compare');
  block.replaceChildren(root);

  if (!data || typeof data !== 'object' || !Array.isArray(data.records)) {
    message(root, EMPTY_TITLE, ERROR_LINE);
    return;
  }
  const records = data.records.filter((record) => record && typeof record === 'object');
  if (records.length < 2) {
    message(root, EMPTY_TITLE, EMPTY_LINE);
    return;
  }

  const differing = [];
  const descriptions = records.map((record) => normalize(record.description));
  if (!allSame(descriptions)) differing.push('description');

  const splitScalars = [];
  const sharedScalars = [];
  SCALARS.forEach((attr) => {
    const values = records.map((record) => normalize(record[attr.key]));
    if (allSame(values)) {
      sharedScalars.push({ attr, value: values[0] });
    } else {
      splitScalars.push({ attr, values });
      differing.push(attr.label.toLowerCase());
    }
  });

  const panels = [];
  PANELS.forEach((panel) => {
    const values = records.map((record) => normalize(record[panel.key]));
    if (values.every((value) => value === null)) return;
    if (!allSame(values)) differing.push(panel.label.toLowerCase());
    panels.push({ panel, values });
  });

  let title = 'Every published detail is the same on both cards';
  if (differing.length === 1) title = `Only the ${differing[0]} differs`;
  if (differing.length > 1) title = `Only ${joinLabels(differing)} differ`;
  const titleEl = el('h2', 'answer-title', title);
  groupCounter += 1;
  titleEl.id = `card-compare-title-${groupCounter}`;
  root.setAttribute('role', 'region');
  root.setAttribute('aria-labelledby', titleEl.id);
  root.append(titleEl);

  // Mirrored heads around the spine; slots align as subgrid rows.
  const head = el('section', 'compare-head');
  const names = records.map((record) => normalize(record.name)).filter(Boolean);
  if (names.length) head.setAttribute('aria-label', joinLabels(names));
  const rows = 3 + splitScalars.length;
  head.style.setProperty('--rows', String(rows));
  head.style.setProperty('--cols', String(records.length));
  if (records.length > 2) root.classList.add('many-items');
  records.forEach((record, index) => {
    const item = el('article', 'item-head');
    item.append(buildImage(record));
    item.append(buildName(record, bridge));
    item.append(el('p', 'item-description', descriptions[index] || ''));
    splitScalars.forEach(({ attr, values }) => item.append(buildSlot(attr, values[index])));
    head.append(item);
  });
  root.append(head);

  // Shared facts: one value across all columns.
  const statsShared = sharedScalars.filter(({ attr, value }) => attr.stat && value !== null);
  const linesShared = sharedScalars.filter(({ attr, value }) => !attr.stat || value === null);
  if (statsShared.length || linesShared.length || panels.length) {
    const shared = el('section', 'shared');
    const sharedTitle = el('h3', 'group-title', 'Same on both cards');
    sharedTitle.id = `card-compare-shared-${groupCounter}`;
    shared.setAttribute('aria-labelledby', sharedTitle.id);
    const anyShared = statsShared.length || linesShared.length
      || panels.some(({ values }) => allSame(values));
    if (anyShared) shared.append(sharedTitle);

    if (statsShared.length) {
      const stats = el('dl', 'stats');
      statsShared.forEach(({ attr, value }) => {
        const stat = el('div', 'stat');
        stat.append(el('dt', null, attr.label), el('dd', null, value));
        stats.append(stat);
      });
      shared.append(stats);
    }
    linesShared.forEach(({ attr, value }) => {
      const line = el('dl', 'offer-line');
      line.append(el('dt', null, attr.label), el('dd', null, value === null ? NOT_PUBLISHED_BOTH : value));
      shared.append(line);
    });
    if (panels.length) {
      const lists = el('div', 'lists');
      const groupName = `card-lists-${groupCounter}`;
      panels.forEach(({ panel, values }) => {
        lists.append(buildPanel(panel, values, records, groupName));
      });
      shared.append(lists);
    }
    root.append(shared);
  }

  root.append(buildApply(bridge));
}

function applyTheme(block, context) {
  const theme = context && context.theme;
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const connected = connectedBridge(bridge);
  const live = connected && bridge.hostContext?.preview !== true;

  if (connected) {
    applyTheme(block, bridge.hostContext);
    bridge.onContextChange((context) => applyTheme(block, context));
  }

  let data = PREVIEW_RESULT;
  if (live) {
    try {
      data = (await bridge.toolResult)?.structuredContent;
    } catch (e) {
      data = null;
    }
  }

  render(block, data, bridge);

  if (connected) bridge.autoResize(block);
}
