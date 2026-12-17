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
      price: '$97',
      image_url: 'https://www.securbankdemo.com/media_17286a01f0231f613f4df00f087253507b8a8c919.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards/apex-card?category=business',
      card_id: 'apex-card',
      headline_offer: null,
      annual_fee: '$97',
      fee_conditions: '$97 annual fee if you spend less than $40,000 a year on eligible purchases; No ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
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
      price: '$97',
      image_url: 'https://www.securbankdemo.com/media_1edeaab7228e02bb1dbf2934d2b9355a924884853.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards/frequent-flyer-credit-card?category=travel',
      card_id: 'frequent-flyer-credit-card',
      headline_offer: null,
      annual_fee: '$97',
      fee_conditions: '$97 annual fee if you spend less than $40,000 a year on eligible purchases; No ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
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
const TERM_COUNT = 7;
const APPLY_PROMPT = 'Apply for a SecurBank credit card';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function svg(viewBox, className, paths) {
  const icon = document.createElementNS(SVG_NS, 'svg');
  icon.setAttribute('viewBox', viewBox);
  icon.setAttribute('fill', 'none');
  icon.setAttribute('aria-hidden', 'true');
  if (className) icon.setAttribute('class', className);
  paths.forEach(([name, attrs]) => {
    const shape = document.createElementNS(SVG_NS, name);
    Object.entries(attrs).forEach(([key, value]) => shape.setAttribute(key, value));
    icon.append(shape);
  });
  return icon;
}

const STROKE = {
  stroke: 'currentColor', 'stroke-width': '1.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
};

function verdictIcon(same) {
  const circle = ['circle', {
    cx: '10', cy: '10', r: '8.25', stroke: 'currentColor', 'stroke-width': '1.5',
  }];
  const mark = same
    ? ['path', { d: 'M6.5 10.2l2.4 2.4 4.6-5', ...STROKE }]
    : ['path', { d: 'M6.5 8h7M6.5 12h7', ...STROKE }];
  return svg('0 0 20 20', '', [circle, mark]);
}

function chevron() {
  return svg('0 0 16 16', 'chevron-slot chevron', [['path', { d: 'M4 6l4 4 4-4', ...STROKE }]]);
}

function visuallyHidden(text) {
  return el('span', 'visually-hidden', text);
}

function isEmpty(value) {
  if (value === undefined || value === null) return true;
  if (typeof value === 'string') return value.trim() === '';
  if (Array.isArray(value)) return value.filter((item) => !isEmpty(item)).length === 0;
  return false;
}

function normalize(value) {
  if (isEmpty(value)) return null;
  if (Array.isArray(value)) return value.filter((item) => !isEmpty(item)).map(String);
  return String(value);
}

function sameValue(records, field) {
  const first = JSON.stringify(normalize(records[0][field]));
  return records.every((record) => JSON.stringify(normalize(record[field])) === first);
}

function listItems(value) {
  const normalized = normalize(value);
  if (normalized === null) return [];
  return Array.isArray(normalized) ? normalized : [normalized];
}

function safeHref(url) {
  if (typeof url !== 'string' || url.trim() === '') return null;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' ? parsed.href : null;
  } catch (e) {
    return null;
  }
}

function safeImage(url) {
  const href = safeHref(url);
  return href;
}

function badge(count) {
  const node = el('span', 'badge', count > 2 ? 'All' : 'Both');
  node.append(visuallyHidden(' cards'));
  return node;
}

function valueNode(value, emptyText) {
  const text = normalize(value);
  if (text === null) return el('span', 'term-value is-empty', emptyText);
  return el('span', 'term-value', text);
}

function cardName(record) {
  return isEmpty(record.name) ? 'Card' : String(record.name);
}

function renderHead(record, bridge) {
  const li = el('li', 'card-head');
  const figure = el('figure', 'card-image');
  const src = safeImage(record.image_url);
  if (src) {
    const img = el('img');
    img.src = src;
    img.alt = cardName(record);
    img.width = 750;
    img.height = 469;
    img.loading = 'eager';
    img.addEventListener('error', () => img.remove());
    figure.append(img);
  }
  li.append(figure);
  li.append(el('h2', 'card-name', isEmpty(record.name) ? '' : String(record.name)));
  li.append(el('p', 'card-description', isEmpty(record.description) ? '' : String(record.description)));
  const href = safeHref(record.source_url);
  if (href) {
    const link = el('a', 'card-link', 'View card page');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(visuallyHidden(` for ${cardName(record)} (opens in a new tab)`));
    link.addEventListener('click', (event) => {
      if (bridge?.isConnected) {
        event.preventDefault();
        bridge.openLink(href);
      }
    });
    li.append(link);
  } else {
    li.append(el('span', 'card-link-slot'));
  }
  return li;
}

function splitGrid(records, fill) {
  const grid = el('div', 'split-values');
  records.forEach((record) => {
    const cell = el('div', 'split-cell');
    cell.append(visuallyHidden(`${cardName(record)}: `));
    fill(cell, record);
    grid.append(cell);
  });
  return grid;
}

function staticRow(label, records, field, emptyText) {
  const row = el('div', 'term');
  const dt = el('dt', '', label);
  const dd = el('dd');
  row.append(dt, dd);
  if (sameValue(records, field)) {
    const value = valueNode(records[0][field], emptyText);
    dd.append(value, badge(records.length), el('span', 'chevron-slot'));
    dd.lastChild.setAttribute('aria-hidden', 'true');
    return { node: row, same: true, isStatic: true };
  }
  row.classList.add('is-split');
  dd.append(splitGrid(records, (cell, record) => {
    const value = valueNode(record[field], emptyText);
    value.classList.add('is-wrapping');
    cell.append(value);
  }));
  return { node: row, same: false, isStatic: true };
}

function detailRow(label, summaryValue, isSame, count, panelLabel, panelContent) {
  const details = el('details', 'term-detail');
  details.setAttribute('name', 'card-terms');
  const summary = el('summary');
  summary.append(el('span', 'term-label', label));
  if (summaryValue) summary.append(summaryValue);
  if (isSame) summary.append(badge(count));
  summary.append(chevron());
  const panel = el('div', 'detail-panel');
  panel.tabIndex = 0;
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-label', panelLabel);
  panel.append(panelContent);
  details.append(summary, panel);
  return details;
}

function bulletList(items) {
  const ul = el('ul', 'detail-list');
  items.forEach((item) => ul.append(el('li', '', item)));
  return ul;
}

function cellCaption(record) {
  const caption = el('p', 'split-caption', cardName(record));
  caption.setAttribute('aria-hidden', 'true');
  return caption;
}

const LONG_VALUE = 24;

// Short values stay a static row; a long value moves into an exclusive disclosure
// so the inline widget stays within its height budget.
function termRow(label, records, field, emptyText) {
  const long = records.some((record) => {
    const text = normalize(record[field]);
    return typeof text === 'string' && text.length > LONG_VALUE;
  });
  if (!long) return staticRow(label, records, field, emptyText);
  const same = sameValue(records, field);
  let content;
  if (same) {
    content = el('p', '', normalize(records[0][field]));
  } else {
    content = splitGrid(records, (cell, record) => {
      cell.append(cellCaption(record));
      const text = normalize(record[field]);
      cell.append(text === null ? el('p', 'is-empty', emptyText) : el('p', '', text));
    });
  }
  const summaryValue = same ? null : el('span', 'term-value is-empty', 'Differs');
  const node = detailRow(label, summaryValue, same, records.length, label, content);
  return { node, same, isStatic: false };
}

function feeRow(records) {
  const feeSame = sameValue(records, 'annual_fee');
  const conditionsSame = sameValue(records, 'fee_conditions');
  const sameCount = (feeSame ? 1 : 0) + (conditionsSame ? 1 : 0);
  const anyConditions = records.some((record) => !isEmpty(record.fee_conditions));
  if (!anyConditions) {
    return { ...termRow('Annual fee', records, 'annual_fee', 'Not published'), sameCount };
  }
  const summaryValue = feeSame
    ? valueNode(records[0].annual_fee, 'Not published')
    : el('span', 'term-value is-empty', 'Differs');
  let content;
  if (feeSame && conditionsSame) {
    content = el('p', '', normalize(records[0].fee_conditions));
  } else {
    content = splitGrid(records, (cell, record) => {
      cell.append(cellCaption(record));
      if (!feeSame) cell.append(valueNode(record.annual_fee, 'Not published'));
      const conditions = normalize(record.fee_conditions);
      cell.append(conditions === null
        ? el('p', 'is-empty', 'No conditions published')
        : el('p', '', conditions));
    });
  }
  const node = detailRow('Annual fee', summaryValue, feeSame, records.length, 'Fee conditions', content);
  return {
    node, sameCount, isStatic: false,
  };
}

function listRow(label, records, field) {
  const same = sameValue(records, field);
  const anyItems = records.some((record) => listItems(record[field]).length > 0);
  if (!anyItems) {
    return staticRow(label, records, field, 'None published');
  }
  let summaryValue;
  let content;
  if (same) {
    const items = listItems(records[0][field]);
    summaryValue = el('span', 'term-value summary-count', `${items.length} listed`);
    content = bulletList(items);
  } else {
    summaryValue = el('span', 'term-value is-empty', 'Differs');
    content = splitGrid(records, (cell, record) => {
      cell.append(cellCaption(record));
      const items = listItems(record[field]);
      cell.append(items.length ? bulletList(items) : el('p', 'is-empty', 'None published'));
    });
  }
  return {
    node: detailRow(label, summaryValue, same, records.length, label, content),
    same,
    isStatic: false,
  };
}

function renderEmpty(root) {
  const title = el('h1', 'compare-title', 'Compare SecurBank cards');
  const line = el('p', 'compare-empty', 'Choose two SecurBank cards in the chat to compare them side by side.');
  root.append(title, line);
}

function render(block, result, bridge) {
  const records = Array.isArray(result?.records)
    ? result.records.filter((record) => record && typeof record === 'object')
    : [];
  const root = el('div', 'card-compare');
  root.setAttribute('role', 'region');
  if (records.length < 2) {
    root.setAttribute('aria-label', 'Card comparison');
    renderEmpty(root);
    block.replaceChildren(root);
    return;
  }
  if (records.length > 2) root.classList.add('is-multi');
  root.setAttribute('aria-label', `Comparison of ${records.map(cardName).join(' and ')}`);

  const rows = [
    termRow('Headline offer', records, 'headline_offer', 'None published'),
    termRow('Purchase rate', records, 'purchase_rate', 'Not published'),
    termRow('Minimum credit limit', records, 'minimum_credit_limit', 'Not published'),
    feeRow(records),
    listRow('Benefits', records, 'benefits'),
    listRow('Things to consider', records, 'considerations'),
  ];
  if (rows.some(({ node }) => node.classList.contains('is-split'))) root.classList.add('has-split');
  const sameCount = rows.reduce((sum, row) => {
    if (row.sameCount !== undefined) return sum + row.sameCount;
    return sum + (row.same ? 1 : 0);
  }, 0);
  const allSame = sameCount === TERM_COUNT;

  const title = el('h1', 'compare-title');
  title.append(verdictIcon(allSame));
  const titleText = el('span');
  if (allSame) {
    titleText.append('Same on ', el('span', 'summary-count', `all ${TERM_COUNT}`), ' published terms');
  } else {
    titleText.append('Differs on ', el('span', 'summary-count', `${TERM_COUNT - sameCount} of ${TERM_COUNT}`), ' published terms');
  }
  title.append(titleText);

  const heads = el('ul', 'card-heads');
  heads.setAttribute('aria-label', 'Cards compared');
  records.forEach((record) => heads.append(renderHead(record, bridge)));

  const terms = el('section', 'terms');
  terms.setAttribute('aria-label', 'Published terms');
  let list = null;
  rows.forEach(({ node, isStatic }) => {
    if (!isStatic) {
      list = null;
      terms.append(node);
      return;
    }
    if (!list) {
      list = el('dl', 'term-list');
      terms.append(list);
    }
    list.append(node);
  });

  const actions = el('div', 'compare-actions');
  const apply = el('button', 'button-primary', 'Apply for a SecurBank card');
  apply.type = 'button';
  const status = el('span', 'compare-status');
  status.setAttribute('role', 'status');
  apply.addEventListener('click', async () => {
    if (!bridge?.isConnected) return;
    apply.disabled = true;
    status.textContent = '';
    try {
      const sent = await bridge.sendMessage(APPLY_PROMPT);
      if (sent?.isError === true) status.textContent = 'Message not sent. Try again.';
    } catch (e) {
      status.textContent = 'Message not sent. Try again.';
    } finally {
      apply.disabled = false;
    }
  });
  actions.append(apply, status);

  root.append(title, heads, terms, actions);
  block.replaceChildren(root);
}

export default async function decorate(block, bridge) {
  const connected = Boolean(bridge?.isConnected);
  const live = connected && bridge.hostContext?.preview !== true;
  if (connected) {
    const applyTheme = (context) => {
      const theme = context?.theme;
      if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
    };
    applyTheme(bridge.hostContext);
    bridge.onContextChange?.((context) => applyTheme(context ?? bridge.hostContext));
  }
  let result = PREVIEW_RESULT;
  if (live) {
    const toolResult = await bridge.toolResult;
    result = toolResult?.structuredContent ?? { arguments: {}, records: [] };
  }
  render(block, result, bridge);
  if (connected) bridge.autoResize(block);
}
