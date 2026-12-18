const PREVIEW_RESULT = {
  arguments: {
    credit_card_ids: 'apex-card, frequent-flyer-credit-card',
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
      credit_card_id: 'apex-card',
      category: 'business',
      annual_fee: '$97',
      annual_fee_conditions: '$97 annual fee if you spend less than $40,000 a year on eligible purchases; no ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
      purchase_rate: '21.99% p.a.',
      headline_offer: null,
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
      intended_use: 'Earn premium rewards tailored for the driven professional on the move.',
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
      credit_card_id: 'frequent-flyer-credit-card',
      category: 'travel',
      annual_fee: '$97',
      annual_fee_conditions: '$97 annual fee if you spend less than $40,000 a year on eligible purchases; no ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
      purchase_rate: '21.99% p.a.',
      headline_offer: null,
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
      intended_use: 'Offering rewards on travel spends, airline miles, and exclusive travel perks for content creators on the go.',
    },
  ],
};

const APPLY_PROMPT = 'I would like to apply for a SecurBank credit card.';
const EMPTY_LINE = 'Choose two SecurBank cards to compare, then ask again in the chat.';
const ERROR_LINE = 'These cards could not be loaded. Ask again in the chat.';
const SEND_FAILED = 'The request could not be sent. Ask in the chat instead.';
const UNAVAILABLE = 'Not published';
// A shared figure longer than this prints on its own line in the figures box.
const LONG_FIGURE = 24;

// Attribute rows, in display order. Figures print once when shared.
const TEXT_ROWS = [
  { field: 'intended_use', label: 'Intended use' },
  { field: 'description', label: 'Description', onlyWhenDistinctFrom: 'intended_use' },
];
const FIGURE_ROWS = [
  { field: 'annual_fee', label: 'Annual fee' },
  { field: 'purchase_rate', label: 'Purchase rate' },
  { field: 'headline_offer', label: 'Headline offer', highlight: true },
];
const TAB_ROWS = [
  { field: 'annual_fee_conditions', label: 'Fee terms', panelLabel: 'Fee terms' },
  { field: 'features', label: 'Features', panelLabel: 'Features' },
  { field: 'benefits', label: 'Benefits', panelLabel: 'Benefits' },
  { field: 'considerations', label: 'To consider', panelLabel: 'Things to consider' },
];

let uid = 0;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function isEmpty(value) {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim() === '';
  if (Array.isArray(value)) return value.filter((item) => !isEmpty(item)).length === 0;
  return false;
}

function listOf(value) {
  if (isEmpty(value)) return [];
  if (Array.isArray(value)) return value.filter((item) => !isEmpty(item)).map(String);
  return [String(value)];
}

function sameValue(a, b) {
  if (isEmpty(a) && isEmpty(b)) return true;
  if (isEmpty(a) || isEmpty(b)) return false;
  const left = listOf(a);
  const right = listOf(b);
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  return left.length === right.length && left.every((item, i) => item === right[i]);
}

function allSame(records, field) {
  return records.every((record) => sameValue(record[field], records[0][field]));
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

function renderValue(value) {
  const items = listOf(value);
  if (items.length === 0) return el('p', 'unavailable', UNAVAILABLE);
  if (!Array.isArray(value)) return el('p', null, items[0]);
  const ul = el('ul');
  items.forEach((item) => ul.append(el('li', null, item)));
  return ul;
}

function renderHead(record, ctx) {
  const li = el('li', 'card-head');
  const art = el('div', 'card-art');
  const src = safeUrl(record.image_url, ['https:']);
  if (src) {
    const img = el('img');
    img.alt = isEmpty(record.name) ? '' : String(record.name);
    img.width = 750;
    img.height = 422;
    img.loading = 'eager';
    img.addEventListener('error', () => img.remove());
    img.src = src;
    art.append(img);
  }
  li.append(art);

  const name = el('h2', 'card-name', isEmpty(record.name) ? '\u00a0' : record.name);
  if (isEmpty(record.name)) name.classList.add('slot-empty');
  li.append(name);

  const meta = el('div', 'card-meta');
  const badge = el('span', 'badge', isEmpty(record.category) ? '\u00a0' : record.category);
  if (isEmpty(record.category)) badge.classList.add('slot-empty');
  meta.append(badge);
  const href = safeUrl(record.source_url, ['https:']);
  if (href) {
    const link = el('a', 'page-link', 'View card page');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.addEventListener('click', (event) => {
      if (ctx.bridge?.isConnected) {
        event.preventDefault();
        ctx.bridge.openLink(href);
      }
    });
    meta.append(link);
  }
  li.append(meta);
  return li;
}

function renderDiffRow(records, row) {
  const wrap = el('div', 'row row-diff');
  wrap.append(el('p', 'row-label', row.label));
  const pair = el('div', 'pair');
  records.forEach((record) => {
    const value = record[row.field];
    const cell = el('p', 'cell');
    if (!isEmpty(record.name)) cell.setAttribute('aria-label', String(record.name));
    if (isEmpty(value)) {
      cell.classList.add('unavailable');
      cell.textContent = UNAVAILABLE;
    } else if (row.highlight) {
      cell.append(el('span', 'offer-highlight', value));
    } else {
      cell.textContent = String(value);
    }
    pair.append(cell);
  });
  wrap.append(pair);
  return wrap;
}

function isLongFigure(records, row) {
  return !isEmpty(records[0][row.field]) && String(records[0][row.field]).length > LONG_FIGURE;
}

function renderFigures(records, rows) {
  const dl = el('dl', 'figures');
  const ordered = [
    ...rows.filter((row) => !isLongFigure(records, row)),
    ...rows.filter((row) => isLongFigure(records, row)),
  ];
  ordered.forEach((row) => {
    const figure = el('div', isLongFigure(records, row) ? 'figure figure-wide' : 'figure');
    figure.append(el('dt', null, row.label));
    const value = records[0][row.field];
    const dd = el('dd', null, isEmpty(value) ? UNAVAILABLE : value);
    if (isEmpty(value)) dd.classList.add('unavailable');
    else if (isLongFigure(records, row)) dd.classList.add('figure-long');
    figure.append(dd);
    dl.append(figure);
  });
  return dl;
}

function renderTabs(records, tabs) {
  uid += 1;
  const base = `card-compare-${uid}`;
  const wrap = el('div', 'shared-detail');
  const labelId = `${base}-tabs-label`;
  wrap.append(Object.assign(el('p', 'visually-hidden', 'Shared terms to show'), { id: labelId }));
  const list = el('div', 'detail-tabs');
  list.setAttribute('role', 'tablist');
  list.setAttribute('aria-labelledby', labelId);
  wrap.append(list);

  const buttons = [];
  const panels = [];
  const select = (index, focus) => {
    buttons.forEach((button, i) => {
      const on = i === index;
      button.setAttribute('aria-selected', on ? 'true' : 'false');
      button.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
    });
    if (focus) buttons[index].focus();
  };

  tabs.forEach((tab, index) => {
    const button = el('button', 'detail-tab', tab.label);
    button.type = 'button';
    button.id = `${base}-tab-${index}`;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', `${base}-panel-${index}`);
    button.addEventListener('click', () => select(index, false));
    button.addEventListener('keydown', (event) => {
      const last = tabs.length - 1;
      let next = null;
      if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1;
      else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = last;
      if (next !== null) {
        event.preventDefault();
        select(next, true);
      }
    });
    list.append(button);
    buttons.push(button);

    const shared = allSame(records, tab.field);
    const panel = el('div', 'panel');
    panel.id = `${base}-panel-${index}`;
    panel.tabIndex = 0;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', button.id);
    panel.setAttribute('aria-label', `${tab.panelLabel}, ${shared ? 'same on both cards' : 'by card'}`);
    if (shared) {
      panel.append(renderValue(records[0][tab.field]));
    } else {
      const pair = el('div', 'pair');
      records.forEach((record) => {
        const column = el('div', 'panel-column');
        if (!isEmpty(record.name)) column.append(el('p', 'panel-note', record.name));
        column.append(renderValue(record[tab.field]));
        pair.append(column);
      });
      panel.append(pair);
    }
    wrap.append(panel);
    panels.push(panel);
  });
  select(0, false);
  return wrap;
}

function renderGroup(className, label) {
  uid += 1;
  const id = `card-compare-group-${uid}`;
  const section = el('section', `group ${className}`);
  section.setAttribute('aria-labelledby', id);
  section.append(Object.assign(el('h3', 'group-label', label), { id }));
  return section;
}

function renderLine(block, text) {
  const root = el('div', 'card-compare');
  root.setAttribute('aria-label', 'SecurBank card comparison');
  root.append(el('p', 'empty-state', text));
  block.classList.remove('is-wide', 'is-dense');
  block.replaceChildren(root);
}

function renderSkeleton(block) {
  const root = el('div', 'card-compare');
  root.setAttribute('aria-busy', 'true');
  root.setAttribute('aria-label', 'SecurBank card comparison');
  const heads = el('div', 'card-heads pair');
  for (let i = 0; i < 2; i += 1) {
    const head = el('div', 'card-head');
    head.append(el('div', 'card-art'), el('div', 'skeleton-line'));
    heads.append(head);
  }
  root.append(heads);
  block.replaceChildren(root);
}

function renderResult(block, data, ctx) {
  const records = Array.isArray(data?.records)
    ? data.records.filter((record) => record && typeof record === 'object')
    : [];
  if (records.length < 2) {
    renderLine(block, EMPTY_LINE);
    return;
  }

  const count = records.length;
  block.classList.toggle('is-wide', count > 2);

  const root = el('div', 'card-compare');
  root.setAttribute('aria-label', 'SecurBank card comparison');

  const heads = el('ul', 'card-heads pair');
  heads.setAttribute('aria-label', 'Cards compared');
  records.forEach((record) => heads.append(renderHead(record, ctx)));
  root.append(heads);

  const textRows = TEXT_ROWS.filter((row) => {
    if (records.every((record) => isEmpty(record[row.field]))) return false;
    if (row.onlyWhenDistinctFrom) {
      const other = row.onlyWhenDistinctFrom;
      return records.some((record) => !sameValue(record[row.field], record[other]));
    }
    return true;
  });
  const diffRows = [
    ...textRows.filter((row) => !allSame(records, row.field)),
    ...FIGURE_ROWS.filter((row) => !allSame(records, row.field)),
  ];
  const sharedText = textRows.filter((row) => allSame(records, row.field));
  const sharedFigures = FIGURE_ROWS.filter((row) => allSame(records, row.field));
  const tabs = TAB_ROWS.filter((tab) => records.some((record) => !isEmpty(record[tab.field])));
  const sharedTabs = tabs.filter((tab) => allSame(records, tab.field));

  // More comparison rows than one: bound the rows and the panel on narrow widths.
  const longShared = sharedFigures.filter((row) => isLongFigure(records, row));
  const dense = diffRows.length + sharedText.length + longShared.length > 1;
  block.classList.toggle('is-dense', dense);

  let diffGroup = null;
  if (diffRows.length) {
    diffGroup = renderGroup('group-diff', 'Where they differ');
    const rows = el('div', 'diff-rows');
    if (dense) {
      rows.tabIndex = 0;
      rows.setAttribute('role', 'region');
      rows.setAttribute('aria-label', 'Where they differ');
    }
    diffRows.forEach((row) => rows.append(renderDiffRow(records, row)));
    diffGroup.append(rows);
    root.append(diffGroup);
  }

  let sameGroup = null;
  if (sharedText.length || sharedFigures.length || sharedTabs.length) {
    sameGroup = renderGroup('group-same', 'Same on both cards');
    sharedText.forEach((row) => {
      const wrap = el('div', 'row');
      wrap.append(el('p', 'row-label', row.label), el('p', 'cell', records[0][row.field]));
      sameGroup.append(wrap);
    });
    if (sharedFigures.length) sameGroup.append(renderFigures(records, sharedFigures));
    root.append(sameGroup);
  }

  if (tabs.length) {
    const host = sameGroup || diffGroup || root;
    host.append(renderTabs(records, tabs));
  }

  const actions = el('div', 'actions');
  const status = el('p', 'action-status');
  status.setAttribute('role', 'status');
  status.hidden = true;
  const apply = el('button', 'button-primary', 'Apply for a SecurBank card');
  apply.type = 'button';
  apply.addEventListener('click', async () => {
    if (!ctx.bridge?.isConnected) return;
    status.hidden = true;
    try {
      const result = await ctx.bridge.sendMessage(APPLY_PROMPT);
      if (result?.isError === true) throw new Error('delivery failed');
    } catch (e) {
      status.textContent = SEND_FAILED;
      status.hidden = false;
    }
  });
  actions.append(status, apply);
  root.append(actions);

  block.replaceChildren(root);
}

export default async function decorate(block, bridge) {
  const ctx = { bridge };
  const connected = bridge?.isConnected === true;
  const live = connected && bridge.hostContext?.preview !== true;

  if (connected) {
    const applyTheme = (theme) => {
      if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
    };
    applyTheme(bridge.hostContext?.theme);
    bridge.onContextChange?.((context) => applyTheme(context?.theme ?? bridge.hostContext?.theme));
  }

  if (!live) {
    renderResult(block, PREVIEW_RESULT, ctx);
  } else {
    renderSkeleton(block);
    try {
      const result = await bridge.toolResult;
      if (result?.isError === true && !Array.isArray(result?.structuredContent?.records)) {
        renderLine(block, ERROR_LINE);
      } else {
        renderResult(block, result?.structuredContent, ctx);
      }
    } catch (e) {
      renderLine(block, ERROR_LINE);
    }
  }

  if (connected) bridge.autoResize(block);
}
